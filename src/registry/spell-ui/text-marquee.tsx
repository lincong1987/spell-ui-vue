import { defineComponent, type CSSProperties, type PropType } from "vue";
import { cn } from "../../lib/utils";
import { slotItems } from "../../lib/slots";

export interface TextMarqueeProps {
  speed?: number;
  className?: string;
  height?: number;
}

export const TextMarquee = defineComponent({
  name: "TextMarquee",
  props: {
    speed: { type: Number, default: 1 },
    className: { type: String, default: undefined },
    height: { type: Number, default: 200 },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const items = slotItems(slots);
      const count = items.length;
      const prefix = slots.prefix?.();
      const css = `
        @keyframes slide-vertical {
          to {
            translate: 0 var(--destination);
          }
        }
      `;
      return (
        <>
          <style>{css}</style>
          <div class={cn("flex relative", props.className, attrs.class as string)}>
            <div class="flex relative overflow-hidden flex-row gap-1 items-center w-min h-min">
              {prefix && prefix.length ? (
                <div class="whitespace-pre size-auto relative">{prefix}</div>
              ) : null}
              <div
                class="opacity-100 mask-[linear-gradient(rgba(0,0,0,0)_0%,rgb(0,0,0)_43.6902%,rgba(0,0,0,0)_100%)] relative w-auto overflow-hidden"
                style={{ height: `${props.height}px` }}
              >
                <div
                  class="relative h-full"
                  style={
                    {
                      "--count": count,
                      "--speed": props.speed,
                    } as CSSProperties
                  }
                >
                  {items.map((child, index) => (
                    <div
                      key={index}
                      class="h-[40px] flex items-center"
                      style={
                        {
                          "--index": index,
                          "--origin": "calc((var(--count) - var(--index)) * 100%)",
                          "--destination": "calc((var(--index) + 1) * -100%)",
                          "--duration": `calc(var(--speed) * ${count}s)`,
                          "--delay":
                            "calc((var(--duration) / var(--count)) * var(--index) - var(--duration))",
                          translate: "0 var(--origin)",
                          animation:
                            "slide-vertical var(--duration) var(--delay) infinite linear",
                        } as CSSProperties
                      }
                    >
                      {child}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      );
    };
  },
});
