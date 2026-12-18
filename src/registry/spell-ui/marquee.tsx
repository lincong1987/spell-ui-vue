import { defineComponent, ref, type PropType } from "vue";
import { cn } from "../../lib/utils";
import { slotItems } from "../../lib/slots";

export interface MarqueeProps {
  duration?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right" | "up" | "down";
  fade?: boolean;
  fadeAmount?: number;
  className?: string;
}

export const Marquee = defineComponent({
  name: "Marquee",
  inheritAttrs: false,
  props: {
    duration: { type: Number, default: 20 },
    pauseOnHover: { type: Boolean, default: false },
    direction: { type: String as PropType<MarqueeProps["direction"]>, default: "left" },
    fade: { type: Boolean, default: true },
    fadeAmount: { type: Number, default: 10 },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const containerRef = ref<HTMLDivElement | null>(null);
    const isPaused = ref(false);

    return () => {
      const { class: attrClass, ...rest } = attrs;
      const items = slotItems(slots);
      const isVertical = props.direction === "up" || props.direction === "down";
      const animation = isVertical
        ? `${props.direction === "up" ? "scroll-y" : "scroll-y-reverse"} ${props.duration}s linear infinite`
        : `${props.direction === "left" ? "scroll" : "scroll-reverse"} ${props.duration}s linear infinite`;
      const maskImage = isVertical
        ? `linear-gradient(to bottom, transparent 0%, black ${props.fadeAmount}%, black ${100 - props.fadeAmount}%, transparent 100%)`
        : `linear-gradient(to right, transparent 0%, black ${props.fadeAmount}%, black ${100 - props.fadeAmount}%, transparent 100%)`;
      const css = `
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes scroll-y {
          from { transform: translateY(0); }
          to { transform: translateY(-50%); }
        }
        @keyframes scroll-y-reverse {
          from { transform: translateY(-50%); }
          to { transform: translateY(0); }
        }
        .marquee-scroller {
          display: flex;
          animation: ${animation};
        }
        .marquee-scroller.paused {
          animation-play-state: paused;
        }
      `;
      return (
        <>
          <style>{css}</style>
          <div
            {...rest}
            ref={containerRef}
            class={cn(
              "flex w-full overflow-hidden",
              isVertical && "flex-col",
              props.className,
              attrClass as string,
            )}
            style={{
              ...(props.fade
                ? { maskImage, WebkitMaskImage: maskImage }
                : {}),
            }}
            onMouseenter={() => {
              if (props.pauseOnHover) isPaused.value = true;
            }}
            onMouseleave={() => {
              if (props.pauseOnHover) isPaused.value = false;
            }}
          >
            <div
              class={cn(
                "marquee-scroller flex shrink-0",
                isVertical && "flex-col",
                isPaused.value && "paused",
              )}
            >
              {items.map((item, index) => (
                <div
                  key={`first-${index}`}
                  class={cn("flex shrink-0", isVertical && "w-full")}
                >
                  {item}
                </div>
              ))}
              {items.map((item, index) => (
                <div
                  key={`second-${index}`}
                  class={cn("flex shrink-0", isVertical && "w-full")}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </>
      );
    };
  },
});
