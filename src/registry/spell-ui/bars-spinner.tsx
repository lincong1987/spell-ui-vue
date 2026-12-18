import { defineComponent, type CSSProperties } from "vue";
import { cn } from "../../lib/utils";

export interface BarsSpinnerProps {
  size?: number;
  color?: string;
  className?: string;
}

const css = `
  .wrapper {
    height: var(--spinner-size, 20px);
    width: var(--spinner-size, 20px);
  }

  .spinner {
    position: relative;
    top: 50%;
    left: 50%;
    height: var(--spinner-size, 20px);
    width: var(--spinner-size, 20px);
  }

  .bar {
    animation: spin 1.2s linear infinite;
    background: var(--spinner-color);
    border-radius: 6px;
    height: 8%;
    left: -10%;
    position: absolute;
    top: -3.9%;
    width: 24%;
  }

  .bar:nth-child(1) {
    animation-delay: -1.2s;
    transform: rotate(0.0001deg) translate(146%);
  }

  .bar:nth-child(2) {
    animation-delay: -1.1s;
    transform: rotate(30deg) translate(146%);
  }

  .bar:nth-child(3) {
    animation-delay: -1s;
    transform: rotate(60deg) translate(146%);
  }

  .bar:nth-child(4) {
    animation-delay: -0.9s;
    transform: rotate(90deg) translate(146%);
  }

  .bar:nth-child(5) {
    animation-delay: -0.8s;
    transform: rotate(120deg) translate(146%);
  }

  .bar:nth-child(6) {
    animation-delay: -0.7s;
    transform: rotate(150deg) translate(146%);
  }

  .bar:nth-child(7) {
    animation-delay: -0.6s;
    transform: rotate(180deg) translate(146%);
  }

  .bar:nth-child(8) {
    animation-delay: -0.5s;
    transform: rotate(210deg) translate(146%);
  }

  .bar:nth-child(9) {
    animation-delay: -0.4s;
    transform: rotate(240deg) translate(146%);
  }

  .bar:nth-child(10) {
    animation-delay: -0.3s;
    transform: rotate(270deg) translate(146%);
  }

  .bar:nth-child(11) {
    animation-delay: -0.2s;
    transform: rotate(300deg) translate(146%);
  }

  .bar:nth-child(12) {
    animation-delay: -0.1s;
    transform: rotate(330deg) translate(146%);
  }

  @keyframes spin {
    0% {
      opacity: 1;
    }
    100% {
      opacity: 0.15;
    }
  }
`;

export const BarsSpinner = defineComponent({
  name: "BarsSpinner",
  inheritAttrs: false,
  props: {
    size: { type: Number, default: 20 },
    color: { type: String, default: "currentColor" },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    const bars = Array.from({ length: 12 }, (_, i) => i);
    return () => {
      const { class: attrClass, style: attrStyle, ...rest } = attrs;
      const style: CSSProperties & Record<string, string> = {
        "--spinner-size": `${props.size}px`,
        "--spinner-color": props.color,
      };
      return (
        <div
          {...rest}
          class={cn("wrapper", props.className, attrClass as string)}
          style={[style, attrStyle as CSSProperties | string | undefined]}
        >
          <div class="spinner">
            {bars.map((i) => (
              <div class="bar" key={`spinner-bar-${i}`} />
            ))}
          </div>
          <style>{css}</style>
        </div>
      );
    };
  },
});

export type { BarsSpinnerProps as BarsSpinnerPropsType };
