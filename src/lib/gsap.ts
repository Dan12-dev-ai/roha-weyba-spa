import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once for the whole app (safe to call multiple times).
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
