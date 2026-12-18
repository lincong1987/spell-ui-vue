import {
  defineComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  type CSSProperties,
  type VNode,
} from "vue";
import { cn } from "../../lib/utils";
import { slotItems } from "../../lib/slots";

export interface LogosCarouselProps {
  stagger?: number;
  count?: number;
  className?: string;
  duration?: number;
  interval?: number;
  initialDelay?: number;
}

const css = `
  @keyframes logos-enter {
    0% {
      transform: translateY(40px);
      filter: blur(4px);
      opacity: 0;
    }
    100% {
      transform: translateY(0);
      filter: blur(0px);
      opacity: 1;
    }
  }

  @keyframes logos-exit {
    0% {
      transform: translateY(0);
      filter: blur(0px);
      opacity: 1;
    }
    100% {
      transform: translateY(-40px);
      filter: blur(4px);
      opacity: 0;
    }
  }
`;

function logoNode(
  children: VNode | VNode[] | string,
  options: {
    animate: boolean;
    index: number;
    state: "enter" | "exit";
    stagger: number;
    duration: number;
  },
) {
  const { animate, index, state, stagger, duration } = options;
  const delay = index * stagger;
  const animationStyles: CSSProperties = {
    animationDelay: `${delay}s`,
    animationDuration: `${duration}ms`,
    animationFillMode: "both",
  };
  if (!animate) {
    return (
      <div
        class={state === "enter" ? "opacity-0" : "opacity-100"}
        style={animationStyles}
      >
        {children}
      </div>
    );
  }
  return (
    <div
      style={{
        ...animationStyles,
        animationName: state === "enter" ? "logos-enter" : "logos-exit",
        animationTimingFunction: "ease",
      }}
    >
      {children}
    </div>
  );
}

export const LogosCarousel = defineComponent({
  name: "LogosCarousel",
  props: {
    stagger: { type: Number, default: 0.14 },
    count: { type: Number, default: undefined },
    className: { type: String, default: undefined },
    duration: { type: Number, default: 600 },
    interval: { type: Number, default: 2500 },
    initialDelay: { type: Number, default: 500 },
  },
  setup(props, { slots }) {
    const items = slotItems(slots);
    const logosPerGroup = props.count || items.length;
    const groups: VNode[][] = [];
    for (let i = 0; i < items.length; i += logosPerGroup) {
      groups.push(items.slice(i, i + logosPerGroup));
    }
    const groupsLength = groups.length;

    const index = ref(0);
    const animate = ref(false);
    const nextIndex = ref(groupsLength > 1 ? 1 : 0);

    let initialTimer: ReturnType<typeof setTimeout> | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    onMounted(() => {
      initialTimer = setTimeout(() => {
        animate.value = true;
        initialTimer = null;
        if (groupsLength > 1) {
          intervalId = setInterval(() => {
            const newIndex = (index.value + 1) % groupsLength;
            index.value = newIndex;
            nextIndex.value = (newIndex + 1) % groupsLength;
          }, props.interval);
        }
      }, props.initialDelay);
    });

    onBeforeUnmount(() => {
      if (initialTimer) clearTimeout(initialTimer);
      if (intervalId) clearInterval(intervalId);
    });

    return () => {
      if (groupsLength === 0) return null;
      return (
        <>
          <style>{css}</style>
          <div class="max-w-[720px] grid place-items-center w-full">
            {groups.map((group, groupIndex) => {
              const isCurrent = groupIndex === index.value;
              const isNext = groupIndex === nextIndex.value && animate.value;
              const isVisible = isCurrent || isNext;
              return (
                <div
                  key={groupIndex}
                  class={cn(
                    "flex w-full justify-center gap-10",
                    props.className,
                  )}
                  style={{
                    gridArea: "1 / 1",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                >
                  {group.map((logo, logoIndex) =>
                    logoNode(logo, {
                      state: isCurrent ? "exit" : "enter",
                      animate: animate.value && isVisible,
                      index: logoIndex,
                      stagger: props.stagger,
                      duration: props.duration,
                    }),
                  )}
                </div>
              );
            })}
          </div>
        </>
      );
    };
  },
});

export default LogosCarousel;
