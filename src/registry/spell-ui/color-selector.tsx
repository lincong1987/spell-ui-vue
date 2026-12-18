import { defineComponent, ref, type PropType } from "vue";
import { cn } from "../../lib/utils";

export interface ColorSelectorProps {
  colors: string[];
  size?: "default" | "sm" | "lg";
  defaultValue: string;
  name?: string;
  onColorSelect?: (color: string) => void;
  className?: string;
}

const colorMap = {
  default: "var(--foreground)",
  red: "var(--color-red-500)",
  green: "var(--color-green-500)",
  blue: "var(--color-blue-500)",
  yellow: "var(--color-yellow-500)",
  purple: "var(--color-purple-500)",
  pink: "var(--color-pink-500)",
  indigo: "var(--color-indigo-500)",
  orange: "var(--color-orange-500)",
  teal: "var(--color-teal-500)",
  cyan: "var(--color-cyan-500)",
  lime: "var(--color-lime-500)",
  emerald: "var(--color-emerald-500)",
  violet: "var(--color-violet-500)",
  fuchsia: "var(--color-fuchsia-500)",
  rose: "var(--color-rose-500)",
  sky: "var(--color-sky-500)",
  amber: "var(--color-amber-500)",
} as const;

function sizeClass(size: "default" | "sm" | "lg"): string {
  switch (size) {
    case "sm":
      return "size-4";
    case "default":
      return "size-5";
    case "lg":
      return "size-6";
    default:
      return "size-5";
  }
}

function colorValue(color: string): string {
  return colorMap[color as keyof typeof colorMap] || color;
}

export const ColorSelector = defineComponent({
  name: "ColorSelector",
  props: {
    colors: { type: Array as PropType<string[]>, required: true },
    size: { type: String as PropType<"default" | "sm" | "lg">, default: "default" },
    defaultValue: { type: String, required: true },
    name: { type: String, default: undefined },
    onColorSelect: {
      type: Function as PropType<(color: string) => void>,
      default: undefined,
    },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    const selectedColor = ref(props.defaultValue);

    const handleColorSelect = (color: string) => {
      selectedColor.value = color;
      props.onColorSelect?.(color);
    };

    return () => (
      <div class={cn("flex gap-2", props.className, attrs.class as string)}>
        {props.name ? (
          <input type="hidden" name={props.name} value={selectedColor.value} />
        ) : null}
        {props.colors.map((color) => {
          const value = colorValue(color);
          const selected = selectedColor.value === color;
          return (
            <div
              key={color}
              class={`${sizeClass(props.size)} rounded-full cursor-pointer transition-transform duration-200 active:scale-90 ${
                selected ? "ring-2 ring-offset-2 ring-gray-400" : ""
              }`}
              style={{
                backgroundColor: value,
                ...(selected
                  ? {
                      boxShadow: `inset 0 0 0 2px var(--background), 0 0 0 2px ${value}`,
                    }
                  : {}),
              }}
              onClick={() => handleColorSelect(color)}
              onKeydown={(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleColorSelect(color);
                }
              }}
              tabindex={0}
              role="button"
              aria-label={`Select ${color} color`}
              aria-pressed={selected}
            />
          );
        })}
      </div>
    );
  },
});
