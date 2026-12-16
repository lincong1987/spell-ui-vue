import { defineComponent, h, type CSSProperties, type PropType } from "vue";
import { siSpotify, siX } from "simple-icons";

interface BrandIconProps {
  className?: string;
  size?: number | string;
  style?: CSSProperties | string;
}

function iconComponent(name: string, icon: { path: string; title: string }) {
  return defineComponent({
    name,
    props: {
      className: { type: String, default: undefined },
      size: { type: [Number, String], default: 24 },
      style: { type: [String, Object] as PropType<CSSProperties | string>, default: undefined },
    },
    setup(props) {
      return () =>
        h(
          "svg",
          {
            role: "img",
            viewBox: "0 0 24 24",
            width: props.size,
            height: props.size,
            fill: "currentColor",
            class: props.className,
            style: props.style,
            "aria-label": icon.title,
          },
          [h("path", { d: icon.path })],
        );
    },
  });
}

export const SiSpotify = iconComponent("SiSpotify", siSpotify);
export const SiX = iconComponent("SiX", siX);
