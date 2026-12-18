import {
  defineComponent,
  type CSSProperties,
  type PropType,
} from "vue";
import { AnimatePresence, motion } from "motion-v";
import { slotText } from "../../lib/slots";

export interface BlurRevealProps {
  className?: string;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
  as?: string;
  style?: CSSProperties | string;
  inView?: boolean;
  once?: boolean;
  letterSpacing?: string | number;
}

export const BlurReveal = defineComponent({
  name: "BlurReveal",
  props: {
    className: { type: String, default: undefined },
    delay: { type: Number, default: 0 },
    speedReveal: { type: Number, default: 1.5 },
    speedSegment: { type: Number, default: 0.5 },
    trigger: { type: Boolean, default: true },
    onAnimationComplete: { type: Function as PropType<() => void>, default: undefined },
    onAnimationStart: { type: Function as PropType<() => void>, default: undefined },
    as: { type: String, default: "p" },
    style: { type: [String, Object] as PropType<CSSProperties | string>, default: undefined },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
    letterSpacing: { type: [String, Number], default: undefined },
  },
  setup(props, { slots }) {
    return () => {
      const children = slotText(slots).replace(/\s+/g, " ").trim();
      const stagger = 0.03 / props.speedReveal;
      const baseDuration = 0.3 / props.speedSegment;
      const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: stagger,
            delayChildren: props.delay,
          },
        },
        exit: {
          transition: {
            staggerChildren: stagger,
            staggerDirection: -1,
          },
        },
      };
      const itemVariants = {
        hidden: { opacity: 0, filter: "blur(12px)", y: 10 },
        visible: {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          transition: { duration: baseDuration },
        },
        exit: { opacity: 0, filter: "blur(12px)", y: 10 },
      };
      const MotionTag: any =
        (motion as unknown as Record<string, unknown>)[props.as] ?? motion.p;

      return (
        <AnimatePresence mode="popLayout">
          {props.trigger && (
            <MotionTag
              initial="hidden"
              whileInView={props.inView ? "visible" : undefined}
              animate={props.inView ? undefined : "visible"}
              exit="exit"
              variants={containerVariants}
              inViewOptions={{ once: props.once }}
              class={props.className}
              onAnimationComplete={props.onAnimationComplete}
              onAnimationStart={props.onAnimationStart}
              style={props.style}
            >
              <span class="sr-only">{children}</span>
              {children &&
                children.split(" ").map((word, wordIndex, wordsArray) => (
                  <span
                    key={`word-${wordIndex}`}
                    class="inline-block whitespace-nowrap"
                    aria-hidden="true"
                  >
                    {word.split("").map((char, charIndex) => (
                      <motion.span
                        key={`char-${wordIndex}-${charIndex}`}
                        variants={itemVariants}
                        class="inline-block"
                        style={
                          props.letterSpacing
                            ? { marginRight: props.letterSpacing }
                            : undefined
                        }
                      >
                        {char}
                      </motion.span>
                    ))}
                    {wordIndex < wordsArray.length - 1 && (
                      <motion.span
                        key={`space-${wordIndex}`}
                        variants={itemVariants}
                        class="inline-block"
                      >
                        &nbsp;
                      </motion.span>
                    )}
                  </span>
                ))}
              </MotionTag>
          )}
        </AnimatePresence>
      );
    };
  },
});
