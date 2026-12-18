import { defineComponent, type PropType } from "vue";
import { motion } from "motion-v";
import { cn } from "../../lib/utils";

type From = "left" | "right" | "top" | "bottom";

export interface HighlightedTextProps {
  className?: string;
  from?: From;
  delay?: number;
  inView?: boolean;
  once?: boolean;
}

const fromVariants = {
  left: { hidden: { x: "-100%" }, visible: { x: "0%" } },
  right: { hidden: { x: "100%" }, visible: { x: "0%" } },
  top: { hidden: { y: "-100%" }, visible: { y: "0%" } },
  bottom: { hidden: { y: "100%" }, visible: { y: "0%" } },
};

export const HighlightedText = defineComponent({
  name: "HighlightedText",
  props: {
    className: { type: String, default: undefined },
    from: { type: String as PropType<From>, default: "bottom" },
    delay: { type: Number, default: 0 },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const variants = fromVariants[props.from];
      return (
        <motion.span
          class={cn(
            "relative inline-flex overflow-hidden align-baseline",
            props.className,
            attrs.class as string,
          )}
          initial="hidden"
          whileInView={props.inView ? "visible" : undefined}
          animate={props.inView ? undefined : "visible"}
          inViewOptions={{ once: props.once }}
        >
          <motion.span
            class="absolute inset-0 -left-[0.15em] -right-[0.18em] bg-black dark:bg-white z-0"
            variants={variants}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
              delay: props.delay,
            }}
          />
          <span class="relative z-10 mix-blend-difference text-white pl-[0.15em] pr-[0.18em]">
            {slots.default?.()}
          </span>
        </motion.span>
      );
    };
  },
});

export default HighlightedText;
