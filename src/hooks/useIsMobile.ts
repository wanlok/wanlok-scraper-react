import { useLayoutEffect, useRef, useState } from "react";

const breakpoint = 800;

export const useIsMobile = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const measure = () => setIsMobile(element.clientWidth < breakpoint);

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isMobile };
};
