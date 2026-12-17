import { useLayoutEffect, useRef } from "react";

// Computers and landscape tablets; phones keep the normal scrolling layout.
export const SCREEN_QUERY = "(min-width: 1024px) and (min-height: 540px)";

const LARGE_QUERY = "(min-width: 2200px) and (min-height: 1100px)";
const MIN_ZOOM = 0.6;

/* One full screen of content. If it is taller than the window, it is scaled
   down just enough to fit, so it looks right at the browser's 100% zoom. */
const Screen = ({ children, minZoom = MIN_ZOOM }) => {
  const screenRef = useRef(null);
  const fitRef = useRef(null);

  useLayoutEffect(() => {
    const screen = screenRef.current;
    const content = fitRef.current;
    const query = window.matchMedia(SCREEN_QUERY);
    let frame;

    const fit = () => {
      content.style.zoom = "";
      if (!query.matches) return;

      // Very large monitors are scaled up so the text does not look tiny.
      const maxZoom = window.matchMedia(LARGE_QUERY).matches ? 1.3 : 1;
      content.style.zoom = maxZoom;

      const { paddingTop, paddingBottom } = getComputedStyle(screen);
      const room = window.innerHeight - parseFloat(paddingTop) - parseFloat(paddingBottom);
      const fits = () => content.getBoundingClientRect().height <= room;
      if (fits()) return;

      // Zooming out also widens the layout, so search for the largest zoom that fits.
      let low = minZoom;
      let high = maxZoom;
      for (let i = 0; i < 7; i++) {
        const mid = (low + high) / 2;
        content.style.zoom = mid;
        if (fits()) low = mid;
        else high = mid;
      }
      content.style.zoom = low;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };

    fit();
    const observer = new ResizeObserver(schedule);
    observer.observe(content);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [minZoom]);

  return (
    <div ref={screenRef} className="screen">
      <div ref={fitRef}>{children}</div>
    </div>
  );
};

export default Screen;
