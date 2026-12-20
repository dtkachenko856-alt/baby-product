import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import { uses } from "./data";

type Position = { step: number; photo: number };

export function ProductWorkflow() {
  const [position, setPosition] = useState<Position>({ step: 0, photo: 0 });
  const scrollPosition = useRef<Position>({ step: 0, photo: 0 });
  const active = position.step;
  const currentUse = uses[active];
  const photo = currentUse.images[position.photo];
  const reducedMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const steps = useRef<(HTMLElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function activationLine() {
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const stageHeight = stage.current?.offsetHeight ?? 0;
    return mobile
      ? Math.min(window.innerHeight - 90, 90 + stageHeight + 24)
      : window.innerHeight * 0.46;
  }

  useEffect(() => {
    let frame = 0;
    function synchronize() {
      frame = 0;
      const line = activationLine();
      let next = 0;
      steps.current.forEach((step, index) => {
        if (step && step.getBoundingClientRect().top <= line + 2) next = index;
      });
      const rect = steps.current[next]?.getBoundingClientRect();
      const count = uses[next].images.length;
      const progress = rect
        ? Math.max(0, (line - rect.top) / Math.max(1, rect.height))
        : 0;
      const nextPhoto = Math.min(count - 1, Math.floor(progress * count));
      const previous = scrollPosition.current;
      if (previous.step !== next || previous.photo !== nextPhoto) {
        scrollPosition.current = { step: next, photo: nextPhoto };
        setPosition(scrollPosition.current);
      }
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(synchronize);
    }
    synchronize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  function goToStep(index: number) {
    const target = steps.current[index];
    if (!target) return;
    window.scrollTo({
      top: Math.max(
        0,
        window.scrollY + target.getBoundingClientRect().top - activationLine(),
      ),
      behavior: reducedMotion ? "instant" : "smooth",
    });
    if (index === active) setPosition({ step: index, photo: 0 });
  }

  function changePhoto(direction: number) {
    const next = position.photo + direction;
    if (next >= 0 && next < currentUse.images.length) {
      setPosition({ step: active, photo: next });
    } else if (next < 0 && active > 0) {
      goToStep(active - 1);
    } else if (next >= currentUse.images.length && active < uses.length - 1) {
      goToStep(active + 1);
    }
  }

  return (
    <div className="workflow">
      <div className="workflow-stage" ref={stage}>
        <div
          className="workflow-visual"
          onTouchStart={(event) => {
            touchStart.current = {
              x: event.touches[0].clientX,
              y: event.touches[0].clientY,
            };
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
              changePhoto(dx < 0 ? 1 : -1);
          }}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={photo.src}
              src={photo.src}
              alt={photo.caption}
              className={
                "workflow-image" +
                (photo.contain ? " workflow-image-contain" : "")
              }
              decoding="async"
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
            />
          </AnimatePresence>
          <div className="workflow-caption">
            <span>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(uses.length).padStart(2, "0")}
            </span>
            <strong>{currentUse.title}</strong>
            <span className="workflow-image-count">
              {position.photo + 1}/{currentUse.images.length}
            </span>
          </div>
        </div>
        <div
          className="workflow-photo-strip"
          aria-label={"Photos of " + currentUse.title.toLowerCase()}
        >
          {currentUse.images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-pressed={position.photo === index}
              aria-label={"View " + image.caption}
              className={
                "workflow-thumbnail" +
                (position.photo === index ? " is-selected" : "")
              }
              onClick={() => setPosition({ step: active, photo: index })}
            >
              <img src={image.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
          <p className="workflow-photo-description">{photo.caption}</p>
        </div>
        <div className="workflow-progress" aria-label="Explore Winglet uses">
          {uses.map((use, index) => (
            <button
              key={use.title}
              type="button"
              aria-current={active === index ? "step" : undefined}
              className={index < active ? "reached" : ""}
              onClick={() => goToStep(index)}
            >
              <span className="workflow-dot" aria-hidden="true" />
              {use.title}
            </button>
          ))}
        </div>
      </div>
      <div className="workflow-steps">
        {uses.map((use, index) => (
          <article
            key={use.title}
            ref={(element) => {
              steps.current[index] = element;
            }}
            className={"workflow-step" + (active === index ? " is-active" : "")}
            aria-labelledby={"workflow-step-" + index}
          >
            <div className="workflow-step-body">
              <p className="eyebrow">
                0{index + 1} / {use.title}
              </p>
              <h3 id={"workflow-step-" + index}>{use.heading}</h3>
              <p>{use.text}</p>
              <p className="feature">
                <Heart size={19} />
                {use.detail}
              </p>
              {index < uses.length - 1 ? (
                <button
                  type="button"
                  className="btn secondary-action workflow-continue"
                  onClick={() => goToStep(index + 1)}
                >
                  Next: {uses[index + 1].title} <ChevronDown size={16} />
                </button>
              ) : (
                <a
                  href="/products/winglet/"
                  className="btn primary workflow-continue"
                >
                  Discover The Winglet
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
