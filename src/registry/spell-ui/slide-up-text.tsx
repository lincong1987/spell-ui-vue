import {
  computed,
  defineComponent,
  ref,
  watch,
  type PropType,
} from "vue";
import { motion, type Transition } from "motion-v";
import { cn } from "../../lib/utils";
import { slotText } from "../../lib/slots";

interface WordObject {
  characters: string[];
  needsSpace: boolean;
}

export interface SlideUpTextProps {
  split?: "words" | "characters" | "lines";
  delay?: number;
  stagger?: number;
  from?: "first" | "last" | "center";
  transition?: Record<string, unknown>;
  className?: string;
  wordClass?: string;
  charClass?: string;
  autoStart?: boolean;
  onStart?: () => void;
  onComplete?: () => void;
  inView?: boolean;
  once?: boolean;
}

function splitIntoCharacters(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

export const SlideUpText = defineComponent({
  name: "SlideUpText",
  inheritAttrs: false,
  props: {
    split: {
      type: String as PropType<SlideUpTextProps["split"]>,
      default: "words",
    },
    delay: { type: Number, default: 0 },
    stagger: { type: Number, default: 0.1 },
    from: {
      type: String as PropType<SlideUpTextProps["from"]>,
      default: "first",
    },
    transition: {
      type: Object as PropType<Record<string, unknown>>,
      default: () => ({
        type: "tween",
        ease: [0.625, 0.05, 0, 1],
        duration: 0.5,
      }),
    },
    className: { type: String, default: undefined },
    wordClass: { type: String, default: undefined },
    charClass: { type: String, default: undefined },
    autoStart: { type: Boolean, default: true },
    onStart: { type: Function as PropType<() => void>, default: undefined },
    onComplete: { type: Function as PropType<() => void>, default: undefined },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots, expose }) {
    const isAnimating = ref(false);

    const elements = computed(() => {
      const text = slotText(slots).replace(/\r\n/g, "\n").trim();
      const words = text.split(" ");
      if (props.split === "characters") {
        return words.map((word, i) => ({
          characters: splitIntoCharacters(word),
          needsSpace: i !== words.length - 1,
        })) as WordObject[];
      }
      if (props.split === "words") {
        return words.map((word, i) => ({
          characters: [word],
          needsSpace: i !== words.length - 1,
        })) as WordObject[];
      }
      // lines: split on newlines, preserving each line as one unit
      const lines = text.includes("\n") ? text.split("\n") : [text];
      return lines.map((line, i) => ({
        characters: [line],
        needsSpace: i !== lines.length - 1,
      })) as WordObject[];
    });

    const getStaggerDelay = (index: number) => {
      const els = elements.value;
      const total =
        props.split === "characters"
          ? els.reduce(
              (acc, word) =>
                acc + word.characters.length + (word.needsSpace ? 1 : 0),
              0,
            )
          : els.length;
      if (props.from === "first") return index * props.stagger;
      if (props.from === "last") return (total - 1 - index) * props.stagger;
      if (props.from === "center") {
        const center = Math.floor(total / 2);
        return Math.abs(center - index) * props.stagger;
      }
      return index * props.stagger;
    };

    const startAnimation = () => {
      isAnimating.value = true;
      props.onStart?.();
    };

    expose({
      startAnimation,
      reset: () => {
        isAnimating.value = false;
      },
    });

    watch(
      () => [props.autoStart, props.inView],
      () => {
        if (props.autoStart && !props.inView) {
          startAnimation();
        }
      },
      { immediate: true },
    );

    return () => {
      const { class: attrClass, style: attrStyle, ...rest } = attrs;
      const text = slotText(slots).replace(/\r\n/g, "\n").trim();
      const trans = props.transition ?? {};
      const variants = {
        hidden: { y: "100%" },
        visible: (i: number) => ({
          y: 0,
          transition: {
            ...trans,
            delay:
              props.delay +
              ((trans.delay as number) || 0) +
              getStaggerDelay(i),
          } as Transition,
        }),
      };
      const words = elements.value;
      return (
        <motion.span
          {...(rest as Record<string, unknown>)}
          style={attrStyle as never}
          class={cn(
            props.className,
            attrClass as string,
            "flex flex-wrap whitespace-pre-wrap",
            props.split === "lines" && "flex-col",
          )}
          initial="hidden"
          whileInView={props.inView ? "visible" : undefined}
          animate={
            props.inView
              ? undefined
              : isAnimating.value
                ? "visible"
                : "hidden"
          }
          inViewOptions={{ once: props.once }}
          onAnimationStart={() => {
            if (props.inView) {
              isAnimating.value = true;
              props.onStart?.();
            }
          }}
        >
          <span class="sr-only">{text}</span>
          {words.map((wordObj, wordIndex, array) => {
            const previousCharsCount = array
              .slice(0, wordIndex)
              .reduce((sum, word) => sum + word.characters.length, 0);
            return (
              <span
                key={wordIndex}
                aria-hidden="true"
                class={cn("inline-flex overflow-hidden", props.wordClass)}
              >
                {wordObj.characters.map((char, charIndex) => (
                  <span
                    class={cn(
                      props.charClass,
                      "whitespace-pre-wrap relative overflow-hidden",
                    )}
                    key={charIndex}
                  >
                    <motion.span
                      custom={previousCharsCount + charIndex}
                      initial="hidden"
                      animate={isAnimating.value ? "visible" : "hidden"}
                      variants={variants}
                      onAnimationComplete={
                        wordIndex === array.length - 1 &&
                        charIndex === wordObj.characters.length - 1
                          ? props.onComplete
                          : undefined
                      }
                      class="inline-block"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
                {wordObj.needsSpace && (
                  <span class="relative overflow-hidden">
                    <motion.span
                      custom={
                        previousCharsCount + wordObj.characters.length
                      }
                      initial="hidden"
                      animate={isAnimating.value ? "visible" : "hidden"}
                      variants={variants}
                      class="inline-block"
                    >
                      {" "}
                    </motion.span>
                  </span>
                )}
              </span>
            );
          })}
        </motion.span>
      );
    };
  },
});

export default SlideUpText;
