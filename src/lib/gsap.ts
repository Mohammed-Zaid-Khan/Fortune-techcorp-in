import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { duration, ease } from "@/lib/motion";

/**
 * Register GSAP plugins exactly once. Import gsap, ScrollTrigger,
 * SplitText and useGSAP from here - never from "gsap" directly - so
 * registration and defaults are guaranteed.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: ease.out, duration: duration.textReveal });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
