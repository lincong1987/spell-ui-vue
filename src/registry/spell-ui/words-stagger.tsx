import { defineComponent, type PropType } from "vue";
import { motion, type Transition } from "motion-v";
import { cn } from "../../lib/utils";
import { slotText } from "../../lib/slots";

export interface WordsStaggerProps {
  className?: string;
  delay?: number;
  stagger?: number;
  speed?: number;
  autoStart?: boolean;
  onStart?: () => void;
  onComplete?: () => void;
  inView?: boolean;
  once?: boolean;
}

export const WordsStagger = defineComponent({
  name: "WordsStagger",
  props: {
    className: { type: String, default: undefined },
    delay: { type: Number, default: 0 },
    stagger: { type: Number, default: 0.1 },
    speed: { type: Number, default: 0.5 },
    autoStart: { type: Boolean, default: true },
    onStart: { type: Function as PropType<() => void>, default: undefined },
    onComplete: { type: Function as PropType<() => void>, default: undefined },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const text = slotText(slots).replace(/\s+/g, " ").trim();
      const words = text.split(" ").filter((word) => word.length > 0);
      const transition: Transition = {
        type: "tween",
        ease: "easeOut",
        duration: props.speed,
      };
      const containerVariants = {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: props.stagger,
            delayChildren: props.delay,
          },
        },
      };
      const wordVariants = {
        hidden: { opacity: 0, y: 10, filter: "blur(10px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition,
        },
      };
      return (
        <motion.div
          class={cn("flex flex-wrap", props.className, attrs.class as string)}
          variants={containerVariants}
          initial="hidden"
          whileInView={props.inView ? "visible" : undefined}
          animate={
            props.inView ? undefined : props.autoStart ? "visible" : "hidden"
          }
          inViewOptions={{ once: props.once }}
          onAnimationStart={props.onStart}
          onAnimationComplete={props.onComplete}
        >
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              class="inline-block"
              variants={wordVariants}
            >
              {word}
              {index < words.length - 1 && (
                <span class="inline-block">&nbsp;</span>
              )}
            </motion.span>
          ))}
        </motion.div>
      );
    };
  },
});
