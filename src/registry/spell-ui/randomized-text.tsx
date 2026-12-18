import { defineComponent, type PropType } from "vue";
import { motion } from "motion-v";
import { slotText } from "../../lib/slots";

type SplitType = "words" | "chars";

export interface RandomizedTextProps {
  className?: string;
  split?: SplitType;
  delay?: number;
  inView?: boolean;
  once?: boolean;
}

function expoOut(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export const RandomizedText = defineComponent({
  name: "RandomizedText",
  props: {
    className: { type: String, default: "" },
    split: { type: String as PropType<SplitType>, default: "words" },
    delay: { type: Number, default: 0.2 },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots }) {
    const children = slotText(slots).replace(/\s+/g, " ").trim();
    const elements =
      props.split === "chars"
        ? children.split("").map((char, i) => ({
            content: char === " " ? "\u00A0" : char,
            key: `char-${i}`,
          }))
        : children.split(" ").map((word, i) => ({
            content: word,
            key: `word-${i}`,
          }));
    const randomizedDelays = elements.map(
      () => props.delay + Math.random() * 0.2 + Math.random() * 0.03,
    );
    const variants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    };

    return () => (
      <motion.span
        class={props.className || undefined}
        aria-label={children}
        style={{ display: "inline-block", wordBreak: "break-word" }}
        initial="hidden"
        whileInView={props.inView ? "visible" : undefined}
        animate={props.inView ? undefined : "visible"}
        inViewOptions={{ once: props.once }}
      >
        {elements.map((element, i) => (
          <motion.span
            key={element.key}
            variants={variants}
            transition={{
              duration: 1.2,
              delay: randomizedDelays[i],
              ease: expoOut,
            }}
            style={{ display: props.split === "words" ? "inline-block" : "inline" }}
            class={props.split === "words" ? "mr-[0.25em]" : ""}
          >
            {element.content}
          </motion.span>
        ))}
      </motion.span>
    );
  },
});
