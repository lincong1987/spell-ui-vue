import {
  computed,
  defineComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
  type PropType,
} from "vue";
import { cn } from "../../lib/utils";

type Align = "left" | "center" | "right";

const defaultColors = ["#8d6869", "#5a8ea6", "#b9c96e", "#c7c571", "#cb706f", "#7e5e5f"];

export interface GradientWaveTextProps {
  align?: Align;
  className?: string;
  speed?: number;
  paused?: boolean;
  delay?: number;
  repeat?: boolean;
  inView?: boolean;
  once?: boolean;
  radial?: boolean;
  bottomOffset?: number;
  bandGap?: number;
  bandCount?: number;
  customColors?: string[];
  ariaLabel?: string;
}

export const GradientWaveText = defineComponent({
  name: "GradientWaveText",
  props: {
    align: { type: String as PropType<Align>, default: "center" },
    className: { type: String, default: undefined },
    speed: { type: Number, default: 1 },
    paused: { type: Boolean, default: false },
    delay: { type: Number, default: 0 },
    repeat: { type: Boolean, default: false },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
    radial: { type: Boolean, default: true },
    bottomOffset: { type: Number, default: 20 },
    bandGap: { type: Number, default: 4 },
    bandCount: { type: Number, default: 8 },
    customColors: { type: Array as PropType<string[]>, default: undefined },
    ariaLabel: { type: String, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const elRef = ref<HTMLDivElement | null>(null);
    let rafId = 0;
    let t = 0;
    let cyclesDone = 0;
    let finished = false;
    let started = false;
    let startAt = 0;
    let hasPlayed = false;
    let observer: IntersectionObserver | null = null;
    let mounted = false;
    const isInView = ref(!props.inView);
    const cycles = computed(() => (props.repeat ? 0 : 1));

    onMounted(() => {
      mounted = true;
      if (elRef.value) elRef.value.style.setProperty("--gi", "-25");
      if (props.inView && elRef.value) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (props.once && hasPlayed) return;
                isInView.value = true;
                hasPlayed = true;
              } else if (!props.once) {
                isInView.value = false;
              }
            });
          },
          { threshold: 0.1 },
        );
        observer.observe(elRef.value);
      }
    });

    watch(
      () => [props.inView, props.once] as const,
      ([inView, once]) => {
        observer?.disconnect();
        observer = null;
        if (!inView) {
          isInView.value = true;
          return;
        }
        if (!mounted || !elRef.value) return;
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (once && hasPlayed) return;
                isInView.value = true;
                hasPlayed = true;
              } else if (!once) {
                isInView.value = false;
              }
            });
          },
          { threshold: 0.1 },
        );
        observer.observe(elRef.value);
      },
    );

    const resolvedColors = computed(() =>
      props.customColors?.length ? props.customColors : defaultColors,
    );
    const stops = computed(() => {
      const arr: string[] = [];
      const baseColor = "var(--gradient-wave-base, rgb(29,29,31))";
      arr.push(`${baseColor} calc((var(--gi) + 0) * 1%)`);
      for (
        let i = 0;
        i < props.bandCount && i < resolvedColors.value.length * 2;
        i++
      ) {
        const color = resolvedColors.value[i % resolvedColors.value.length];
        const offset = (i + 2) * props.bandGap;
        arr.push(`${color} calc((var(--gi) + ${offset}) * 1%)`);
      }
      const endOffset = (props.bandCount + 2) * props.bandGap;
      arr.push(`${baseColor} calc((var(--gi) + ${endOffset}) * 1%)`);
      return arr.join(", ");
    });
    const gradient = computed(() =>
      props.radial
        ? `radial-gradient(circle at 50% bottom, ${stops.value})`
        : `linear-gradient(0deg, ${stops.value})`,
    );

    const resetPosition = () => {
      const node = elRef.value;
      if (!node) return;
      t = -25;
      cyclesDone = 0;
      finished = false;
      started = false;
      startAt = performance.now() + Math.max(0, (props.delay ?? 0) * 1000);
      node.style.setProperty("--gi", "-25");
    };

    watch(
      () => [isInView.value, props.delay] as const,
      () => {
        if (!isInView.value) return;
        resetPosition();
      },
    );

    watch(
      () =>
        [props.speed, props.paused, cycles.value, isInView.value, mounted] as const,
      ([speed, paused, cyc, inView], _, onCleanup) => {
        if (!mounted || !inView) return;
        const node = elRef.value;
        if (!node) return;
        const RANGE = 200;
        let last = performance.now();
        const tick = (now: number) => {
          if (finished) return;
          if (!started) {
            if (now >= startAt) {
              started = true;
              last = now;
            } else {
              rafId = requestAnimationFrame(tick);
              return;
            }
          }
          const dt = Math.min(64, now - last);
          last = now;
          if (!paused) {
            const increment = (dt * speed) / 16.6667;
            let next = t + increment;
            if (cyc === 0) {
              if (next >= RANGE) next = next % RANGE;
              t = next;
              node.style.setProperty("--gi", String(next));
            } else {
              while (next >= RANGE && cyclesDone < cyc) {
                next -= RANGE;
                cyclesDone += 1;
              }
              if (cyclesDone >= cyc) {
                t = RANGE;
                node.style.setProperty("--gi", String(RANGE));
                finished = true;
                return;
              } else {
                t = next;
                node.style.setProperty("--gi", String(next));
              }
            }
          }
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        onCleanup(() => cancelAnimationFrame(rafId));
      },
      { immediate: true, flush: "post" },
    );

    onBeforeUnmount(() => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      observer = null;
    });

    const justifyContent = computed(() =>
      props.align === "left"
        ? "flex-start"
        : props.align === "right"
          ? "flex-end"
          : "center",
    );

    return () => (
      <div
        {...attrs}
        ref={elRef}
        class={cn(
          "flex w-full h-full items-center [--gradient-wave-base:rgb(29,29,31)] dark:[--gradient-wave-base:rgb(255,255,255)]",
          props.className,
          attrs.class as string,
        )}
        style={{ justifyContent: justifyContent.value, "--gi": -25 } as CSSProperties}
        aria-label={props.ariaLabel || undefined}
        role={props.ariaLabel ? "img" : undefined}
      >
        <span
          style={{
            textAlign: props.align,
            backgroundImage: gradient.value,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            display: "inline-block",
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
            WebkitBackfaceVisibility: "hidden",
            backfaceVisibility: "hidden",
            transform: "translateZ(0)",
            paddingBottom: `${props.bottomOffset}%`,
            marginBottom: `-${props.bottomOffset}%`,
            paddingInline: 2,
          }}
        >
          {slots.default?.()}
        </span>
      </div>
    );
  },
});

export default GradientWaveText;
