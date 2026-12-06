"use client";

import { useEffect, useState } from "react";
import { useScrollToTop } from "./useWindowEvents";

const SHOW_AFTER_PX = 100;

/**
 * Back-to-top visibility.
 * Only React state is the boolean, so a re-render happens when the 100px
 * threshold is crossed, not on every scroll event. The listener is passive
 * and never reads layout (no scrollHeight/clientHeight).
 */
export function useBackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollToTop = useScrollToTop();

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return { isVisible, scrollToTop };
}
