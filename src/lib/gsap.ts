import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const GSAP_EASE = 'power3.out';
export const GSAP_EDITORIAL_EASE = 'expo.out';

export { gsap, ScrollTrigger };
