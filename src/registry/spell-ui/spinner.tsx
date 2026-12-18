import {
  defineComponent,
  h,
  useId,
  type PropType,
  type VNode,
} from "vue";
import { cn } from "../../lib/utils";

type SizeVariant = "sm" | "default" | "md" | "lg";
type SpeedVariant = "slow" | "normal" | "fast";

const sizeClasses: Record<SizeVariant, string> = {
  sm: "h-4 w-4",
  default: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const speedClasses: Record<SpeedVariant, string> = {
  slow: "animate-[spin_2s_linear_infinite]",
  normal: "animate-spin",
  fast: "animate-[spin_0.5s_linear_infinite]",
};

export interface SpinnerProps {
  size?: SizeVariant;
  speed?: SpeedVariant;
  className?: string;
}

export const Spinner = defineComponent({
  name: "Spinner",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<SizeVariant>, default: "md" },
    speed: { type: String as PropType<SpeedVariant>, default: "normal" },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs, expose }) {
    const id = useId();
    let wrapper: HTMLElement | null = null;
    let svg: SVGElement | null = null;
    expose({
      get el() {
        return svg ?? wrapper;
      },
    });

    return () => {
      const { class: attrClass, ...rest } = attrs;
      const svgAttrs: Record<string, unknown> = {
        ...rest,
        "data-slot-icon": "",
        "aria-hidden": true,
        "aria-label": "Loading",
        role: "presentation",
        class: "h-full w-full",
        viewBox: "0 0 24 24",
        ref: (el: unknown) => {
          svg = el as SVGElement | null;
        },
      };
      if (typeof svgAttrs.class === "string") {
        // Keep the className on the svg.
      }
      const svgNode: VNode = h("svg", svgAttrs, [
        h("defs", [
          h(
            "linearGradient",
            {
              id: `gradient-1-${id}`,
              x1: "50%",
              x2: "50%",
              y1: "5.271%",
              y2: "91.793%",
            },
            [
              h("stop", { offset: "0%", "stop-color": "currentColor" }),
              h("stop", {
                offset: "100%",
                "stop-color": "currentColor",
                "stop-opacity": 0.55,
              }),
            ],
          ),
          h(
            "linearGradient",
            {
              id: `gradient-2-${id}`,
              x1: "50%",
              x2: "50%",
              y1: "15.24%",
              y2: "87.15%",
            },
            [
              h("stop", {
                offset: "0%",
                "stop-color": "currentColor",
                "stop-opacity": 0,
              }),
              h("stop", {
                offset: "100%",
                "stop-color": "currentColor",
                "stop-opacity": 0.55,
              }),
            ],
          ),
        ]),
        h("g", { fill: "none" }, [
          h("path", {
            d: "M8.749.021a1.5 1.5 0 0 1 .497 2.958A7.5 7.5 0 0 0 3 10.375a7.5 7.5 0 0 0 7.5 7.5v3c-5.799 0-10.5-4.7-10.5-10.5C0 5.23 3.726.865 8.749.021",
            fill: `url(#gradient-1-${id})`,
            transform: "translate(1.5 1.625)",
          }),
          h("path", {
            d: "M15.392 2.673a1.5 1.5 0 0 1 2.119-.115A10.48 10.48 0 0 1 21 10.375c0 5.8-4.701 10.5-10.5 10.5v-3a7.5 7.5 0 0 0 5.007-13.084a1.5 1.5 0 0 1-.115-2.118",
            fill: `url(#gradient-2-${id})`,
            transform: "translate(1.5 1.625)",
          }),
        ]),
      ]);

      return h(
        "span",
        {
          "data-spinner": "",
          ref: (el: unknown) => {
            wrapper = el as HTMLElement | null;
          },
          class: cn(
            "inline-block",
            speedClasses[props.speed],
            sizeClasses[props.size],
            props.className,
            attrClass as string,
          ),
        },
        [svgNode],
      );
    };
  },
});
