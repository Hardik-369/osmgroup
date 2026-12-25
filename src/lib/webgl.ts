/**
 * Shared WebGL capability detection and frame-pacing helpers.
 * Uses the renderer string only for rendering-cost decisions (pixel ratio,
 * antialiasing, shadow maps, and software-GL fenceSync pacing).
 */

const SOFTWARE_GL_PATTERN = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

export function detectSoftwareGl(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '');
    return SOFTWARE_GL_PATTERN.test(rendererStr);
  } catch {
    return false;
  }
}

export function createFramePacer(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  isSoftwareGl: boolean,
) {
  let cancelled = false;
  let rafId = 0;
  let timerId = 0;

  const isWebGL2 =
    typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;

  const cancel = () => {
    cancelled = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (timerId) {
      window.clearTimeout(timerId);
      timerId = 0;
    }
  };

  const schedule = (callback: (time: number) => void) => {
    if (cancelled) return;

    if (!isSoftwareGl) {
      rafId = window.requestAnimationFrame((t) => {
        if (!cancelled) callback(t);
      });
      return;
    }

    // On software GL (e.g. SwiftShader), pace next frame after GPU command drain
    // using WebGL2 fenceSync so the main thread stays responsive.
    if (isWebGL2 && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (cancelled) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        if (!sync) {
          timerId = window.setTimeout(() => callback(performance.now()), 80);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
          gl.deleteSync(sync);
          timerId = window.setTimeout(() => {
            if (!cancelled) callback(performance.now());
          }, 80);
        } else {
          timerId = window.setTimeout(poll, 16);
        }
      };
      timerId = window.setTimeout(poll, 16);
      return;
    }

    timerId = window.setTimeout(() => {
      if (!cancelled) callback(performance.now());
    }, 90);
  };

  return { schedule, cancel };
}
