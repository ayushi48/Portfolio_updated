import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 300, damping: 32 };
const SWIPE_DISTANCE = 40;

/* Image slider that fills its parent, so it fits a card at any screen size. */
export default function Carousel({ items = [], autoplay = false, autoplayDelay = 3000, fit = "cover", alt = "" }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), autoplayDelay);
    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, paused, count]);

  const handleDragEnd = (_, { offset }) => {
    if (offset.x < -SWIPE_DISTANCE) setIndex((i) => (i + 1) % count);
    else if (offset.x > SWIPE_DISTANCE) setIndex((i) => (i - 1 + count) % count);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className={`absolute inset-0 flex ${count > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
        drag={count > 1 ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        animate={{ x: -index * width }}
        transition={SPRING}
      >
        {items.map((item, i) => (
          <div key={item.id ?? i} className="h-full shrink-0" style={{ width }}>
            <img
              src={item.img}
              alt={alt ? `${alt}, image ${i + 1}` : ""}
              loading="lazy"
              draggable={false}
              className={`h-full w-full select-none ${fit === "contain" ? "object-contain" : "object-cover object-top"}`}
            />
          </div>
        ))}
      </motion.div>

      {count > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/50 px-2 py-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-200 ${i === index ? "w-5 bg-yellow-200" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
