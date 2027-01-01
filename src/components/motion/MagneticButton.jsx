import { forwardRef, useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const MAX_PULL_PX = 6;
const SPRING_CONFIG = { stiffness: 280, damping: 22, mass: 0.4 };

const VARIANT_STYLES = {
  primary: {
    surface:
      "bg-[#f07c2e] text-[#101318] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4] focus-visible:text-[#f2ede4]",
    wipe: "bg-[#101318]",
    focus: "focus-visible:outline-[#f07c2e]",
  },
  dark: {
    surface:
      "bg-[#101318] text-[#f2ede4] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318] focus-visible:text-[#101318]",
    wipe: "bg-[#f07c2e]",
    focus: "focus-visible:outline-[#f07c2e]",
  },
  orange: {
    surface:
      "bg-[#f07c2e] text-[#101318] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318] focus-visible:text-[#101318]",
    wipe: "bg-[#f2ede4]",
    focus: "focus-visible:outline-[#f2ede4]",
  },
  outline: {
    surface:
      "border border-current bg-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318] focus-visible:border-[#f07c2e] focus-visible:text-[#101318]",
    wipe: "bg-[#f07c2e]",
    focus: "focus-visible:outline-[#f07c2e]",
  },
};

const MagneticButton = forwardRef(function MagneticButton(
  {
    as = "a",
    href,
    onClick,
    variant = "primary",
    className = "",
    children,
    slotLabel,
    type,
    disabled = false,
    onPointerMove,
    onPointerLeave,
    onBlur,
    ...rest
  },
  forwardedRef
) {
  const localRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);

  const setRef = useCallback(
    (node) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  const resetPosition = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const handlePointerMove = useCallback(
    (event) => {
      onPointerMove?.(event);
      if (
        shouldReduceMotion ||
        disabled ||
        event.pointerType === "touch" ||
        !localRef.current
      ) {
        return;
      }

      const rect = localRef.current.getBoundingClientRect();
      const restCenterX = rect.left + rect.width / 2 - springX.get();
      const restCenterY = rect.top + rect.height / 2 - springY.get();
      const halfWidth = rect.width / 2 || 1;
      const halfHeight = rect.height / 2 || 1;

      const offsetX = ((event.clientX - restCenterX) / halfWidth) * MAX_PULL_PX;
      const offsetY = ((event.clientY - restCenterY) / halfHeight) * MAX_PULL_PX;

      rawX.set(Math.max(-MAX_PULL_PX, Math.min(MAX_PULL_PX, offsetX)));
      rawY.set(Math.max(-MAX_PULL_PX, Math.min(MAX_PULL_PX, offsetY)));
    },
    [disabled, onPointerMove, rawX, rawY, shouldReduceMotion, springX, springY]
  );

  const handlePointerLeave = useCallback(
    (event) => {
      onPointerLeave?.(event);
      resetPosition();
    },
    [onPointerLeave, resetPosition]
  );

  const handleBlur = useCallback(
    (event) => {
      onBlur?.(event);
      resetPosition();
    },
    [onBlur, resetPosition]
  );

  const isButton = as === "button";
  const Component = isButton ? motion.button : motion.a;
  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.primary;

  const isDisabled = isButton && disabled;

  const classes = [
    "group relative isolate inline-flex cursor-pointer select-none items-center justify-center overflow-hidden rounded-full px-6 py-3",
    "font-body text-sm font-medium leading-none tracking-[0.01em] whitespace-nowrap no-underline",
    "transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    styles.focus,
    styles.surface,
    isDisabled ? "cursor-not-allowed opacity-50" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const wipeClasses = [
    "pointer-events-none absolute -inset-px z-0 translate-y-full",
    "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    isDisabled
      ? ""
      : "[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 group-focus-visible:translate-y-0",
    styles.wipe,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component
      ref={setRef}
      {...(isButton ? { type: type ?? "button", disabled } : { href })}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileTap={shouldReduceMotion || isDisabled ? undefined : { scale: 0.97 }}
      className={classes}
      {...rest}
    >
      <span aria-hidden="true" className={wipeClasses} />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {slotLabel ? (
          <>
            <span className="sr-only">{slotLabel}</span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-[1.25em] flex-col overflow-hidden leading-[1.25em]"
            >
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                {slotLabel}
              </span>
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                {slotLabel}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-4 w-4 shrink-0 overflow-hidden"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[115%] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[115%] group-focus-visible:-translate-y-[115%] group-focus-visible:translate-x-[115%]" />
              <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-[115%] translate-y-[115%] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0" />
            </span>
          </>
        ) : (
          children
        )}
      </span>
    </Component>
  );
});

export default MagneticButton;
