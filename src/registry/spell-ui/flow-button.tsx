import {
  defineComponent,
  onMounted,
  onUpdated,
  ref,
  type PropType,
} from "vue";
import { Primitive } from "reka-ui";
import { cn } from "../../lib/utils";

type SizeVariant = "sm" | "default" | "lg";

export interface FlowButtonProps {
  size?: SizeVariant;
  borderColor?: string;
  className?: string;
  asChild?: boolean;
}

const sizeMap: Record<SizeVariant, string> = {
  sm: "h-8 rounded-full gap-1.5 px-3 text-sm",
  default: "h-9 px-4 py-2 text-sm rounded-full",
  lg: "h-10 rounded-full px-6 text-sm",
};

const borderRadiusMap: Record<SizeVariant, number> = {
  sm: 16,
  default: 18,
  lg: 20,
};

function createRoundedRectPath(w: number, h: number, r: number) {
  return `M${r},0.5 H${w - r} A${r},${r} 0 0 1 ${w - 0.5},${r} V${
    h - r
  } A${r},${r} 0 0 1 ${w - r},${h - 0.5} H${r} A${r},${r} 0 0 1 0.5,${
    h - r
  } V${r} A${r},${r} 0 0 1 ${r},0.5 Z`;
}

const FlowButton = defineComponent({
  name: "FlowButton",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<SizeVariant>, default: "default" },
    borderColor: { type: String, default: "var(--rotating-border-color)" },
    className: { type: String, default: undefined },
    asChild: { type: Boolean, default: false },
  },
  setup(props, { attrs, slots, expose }) {
    const buttonRef = ref<HTMLElement | null>(null);
    const dimensions = ref({ width: 0, height: 0 });
    let compRef: unknown = null;

    const resolveElement = (): HTMLElement | null => {
      if (!compRef) return null;
      const inst = compRef as { $el?: HTMLElement };
      return (inst.$el ?? (compRef as HTMLElement)) || null;
    };

    const measure = () => {
      const el = resolveElement();
      if (!el) return;
      const { offsetWidth, offsetHeight } = el;
      if (
        dimensions.value.width !== offsetWidth ||
        dimensions.value.height !== offsetHeight
      ) {
        dimensions.value = { width: offsetWidth, height: offsetHeight };
      }
    };

    onMounted(measure);
    onUpdated(measure);

    expose({
      get el() {
        return resolveElement();
      },
    });

    return () => {
      const { class: attrClass, ...rest } = attrs;
      const radius = borderRadiusMap[props.size];
      const buttonSize = sizeMap[props.size];
      return (
        <>
          <style>{`
            @keyframes dash-flow {
              to {
                stroke-dashoffset: -10;
              }
            }
          `}</style>
          <div class="relative inline-block group pointer-events-none">
            <div
              class="absolute inset-[2px] group-hover:inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all ease-out duration-200 z-10"
              style={{ borderRadius: `${radius}px` }}
            >
              <svg
                width={dimensions.value.width}
                height={dimensions.value.height}
                viewBox={`0 0 ${dimensions.value.width} ${dimensions.value.height}`}
                aria-hidden="true"
                preserveAspectRatio="none"
                class="absolute top-0 left-0 w-full h-full pointer-events-none"
              >
                <path
                  d={createRoundedRectPath(
                    dimensions.value.width,
                    dimensions.value.height,
                    radius,
                  )}
                  fill="none"
                  stroke={props.borderColor}
                  stroke-width="1"
                  stroke-dasharray="6,4"
                  stroke-dashoffset="0"
                  class="group-hover:animate-[dash-flow_1s_linear_infinite]"
                />
              </svg>
            </div>
            <Primitive
              ref={(el: unknown) => {
                compRef = el;
              }}
              {...rest}
              asChild={props.asChild}
              as="button"
              class={cn(
                "relative z-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 pointer-events-auto cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap font-[550] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-neutral-100 dark:bg-muted/50 text-primary dark:hover:bg-transparent hover:bg-transparent",
                buttonSize,
                props.className,
                attrClass as string,
              )}
            >
              {slots.default?.()}
            </Primitive>
          </div>
        </>
      );
    };
  },
});

export { FlowButton };
