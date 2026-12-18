import {
  computed,
  defineComponent,
  onBeforeUnmount,
  ref,
  watch,
} from "vue";
import { useInView } from "motion-v";
import { slotText } from "../../lib/slots";

export interface SpecialTextProps {
  speed?: number;
  delay?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
}

const RANDOM_CHARS = "_!X$0-+*#";

function getRandomChar(prevChar?: string): string {
  let char: string;
  do {
    char = RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
  } while (char === prevChar);
  return char;
}

export const SpecialText = defineComponent({
  name: "SpecialText",
  props: {
    speed: { type: Number, default: 20 },
    delay: { type: Number, default: 0 },
    className: { type: String, default: "" },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots }) {
    const containerRef = ref<HTMLSpanElement | null>(null);
    const isInView = useInView(containerRef, {
      once: props.once,
      margin: "-100px",
    });
    const text = computed(() => slotText(slots).trim());
    const shouldAnimate = computed(() => (props.inView ? isInView.value : true));
    const hasStarted = ref(!props.inView && props.delay <= 0);
    const displayText = ref(" ".repeat(text.value.length));
    const currentPhase = ref<"phase1" | "phase2">("phase1");
    const animationStep = ref(0);

    let intervalId: ReturnType<typeof setInterval> | null = null;
    let startTimeoutId: number | null = null;

    function clearStartTimeout() {
      if (startTimeoutId === null) return;
      window.clearTimeout(startTimeoutId);
      startTimeoutId = null;
    }

    function clearIntervalId() {
      if (intervalId === null) return;
      clearInterval(intervalId);
      intervalId = null;
    }

    function startAnimation() {
      hasStarted.value = true;
      displayText.value = " ".repeat(text.value.length);
      currentPhase.value = "phase1";
      animationStep.value = 0;
      startInterval();
    }

    function runPhase1() {
      const value = text.value;
      const maxSteps = value.length * 2;
      const currentLength = Math.min(animationStep.value + 1, value.length);
      const chars: string[] = [];
      for (let i = 0; i < currentLength; i++) {
        const prevChar = i > 0 ? chars[i - 1] : undefined;
        chars.push(getRandomChar(prevChar));
      }
      for (let i = currentLength; i < value.length; i++) {
        chars.push("\u00A0");
      }
      displayText.value = chars.join("");
      if (animationStep.value < maxSteps - 1) {
        animationStep.value += 1;
      } else {
        currentPhase.value = "phase2";
        animationStep.value = 0;
      }
    }

    function runPhase2() {
      const value = text.value;
      const revealedCount = Math.floor(animationStep.value / 2);
      const chars: string[] = [];
      for (let i = 0; i < revealedCount && i < value.length; i++) {
        chars.push(value[i]);
      }
      if (revealedCount < value.length) {
        if (animationStep.value % 2 === 0) chars.push("_");
        else chars.push(getRandomChar());
      }
      for (let i = chars.length; i < value.length; i++) {
        chars.push(getRandomChar());
      }
      displayText.value = chars.join("");
      if (animationStep.value < value.length * 2 - 1) {
        animationStep.value += 1;
      } else {
        displayText.value = value;
        clearIntervalId();
      }
    }

    function tick() {
      if (currentPhase.value === "phase1") runPhase1();
      else runPhase2();
    }

    function startInterval() {
      clearIntervalId();
      if (text.value.length === 0) {
        displayText.value = "";
        return;
      }
      intervalId = setInterval(tick, props.speed);
    }

    watch(
      () => [shouldAnimate.value, hasStarted.value, props.delay, text.value] as const,
      ([should, started, delay, value], previous) => {
        clearStartTimeout();
        if (!started && should) {
          if (delay <= 0) {
            startAnimation();
          } else {
            startTimeoutId = window.setTimeout(() => {
              startTimeoutId = null;
              startAnimation();
            }, delay * 1000);
          }
        }
        const textChanged = previous && previous[3] !== value;
        if (started && textChanged) {
          startAnimation();
        }
        if (started && should) {
          startInterval();
        }
      },
      { immediate: true },
    );

    watch(
      () => [hasStarted.value, props.speed, text.value] as const,
      ([started]) => {
        if (!started) {
          clearIntervalId();
          displayText.value = " ".repeat(text.value.length);
        } else if (shouldAnimate.value) {
          startInterval();
        }
      },
    );

    onBeforeUnmount(() => {
      clearStartTimeout();
      clearIntervalId();
    });

    return () => (
      <span
        ref={containerRef}
        class={`h-4.5 leading-5 inline-flex font-mono font-medium ${props.className}${attrs.class ? ` ${String(attrs.class)}` : ""}`}
      >
        {displayText.value}
      </span>
    );
  },
});
