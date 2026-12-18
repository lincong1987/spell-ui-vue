import { defineComponent, ref, type PropType } from "vue";
import { cn } from "../../lib/utils";
import { EyeIcon, EyeOffIcon } from "@lucide/vue";

type RingColor =
  | "muted"
  | "primary"
  | "secondary"
  | "destructive"
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "purple"
  | "pink"
  | "orange"
  | "cyan"
  | "indigo"
  | "violet"
  | "rose"
  | "amber"
  | "lime"
  | "emerald"
  | "sky"
  | "slate"
  | "fuchsia";

export interface LabelInputProps {
  label?: string;
  ringColor?: RingColor;
  containerClassName?: string;
  className?: string;
  type?: string;
  placeholder?: string;
}

const ringColorMap: Record<RingColor, string> = {
  muted: "focus:ring-muted",
  primary: "focus:ring-primary",
  secondary: "focus:ring-secondary",
  destructive: "focus:ring-destructive",
  red: "focus:ring-red-600",
  blue: "focus:ring-blue-600",
  green: "focus:ring-green-600",
  yellow: "focus:ring-yellow-600",
  purple: "focus:ring-purple-600",
  pink: "focus:ring-pink-600",
  orange: "focus:ring-orange-600",
  cyan: "focus:ring-cyan-600",
  indigo: "focus:ring-indigo-600",
  violet: "focus:ring-violet-600",
  rose: "focus:ring-rose-600",
  amber: "focus:ring-amber-600",
  lime: "focus:ring-lime-600",
  emerald: "focus:ring-emerald-600",
  sky: "focus:ring-sky-600",
  slate: "focus:ring-slate-600",
  fuchsia: "focus:ring-fuchsia-600",
};

export const LabelInput = defineComponent({
  name: "LabelInput",
  inheritAttrs: false,
  props: {
    label: { type: String, default: "" },
    ringColor: { type: String as PropType<RingColor>, default: "muted" },
    containerClassName: { type: String, default: undefined },
    className: { type: String, default: undefined },
    type: { type: String, default: "text" },
    placeholder: { type: String, default: "" },
  },
  setup(props, { attrs }) {
    const isVisible = ref(false);
    const isPasswordType = () => props.type === "password";

    return () => {
      const { class: attrClass, ...rest } = attrs;
      const inputType = isPasswordType()
        ? isVisible.value
          ? "text"
          : "password"
        : props.type;
      return (
        <div
          class={cn(
            "group relative w-full",
            props.className,
            props.containerClassName,
            attrClass as string,
          )}
        >
          <input
            {...rest}
            class={cn(
              "block outline-none peer text-primary w-full px-3.5 h-10 text-sm rounded-lg border focus:ring-2 dark:bg-neutral-950 dark:border-neutral-700/75 autofill:shadow-[inset_0_0_0px_1000px_var(--color-background)]",
              isPasswordType() && "pr-9",
              ringColorMap[props.ringColor],
            )}
            placeholder={props.placeholder}
            type={inputType}
          />
          <label class="absolute block inset-y-0 px-2 bg-white dark:bg-neutral-950 text-sm left-[7px] h-fit text-nowrap my-auto -translate-y-[19px] peer-focus:-translate-y-[19px] text-muted-foreground pointer-events-none transition-transform will duration-200 scale-[.8] origin-top-left peer-placeholder-shown:scale-100 peer-focus:scale-[.8] peer-placeholder-shown:translate-y-0">
            {props.label}
          </label>
          {isPasswordType() && (
            <button
              class="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => (isVisible.value = !isVisible.value)}
              aria-label={isVisible.value ? "Hide password" : "Show password"}
              aria-pressed={isVisible.value}
            >
              {isVisible.value ? (
                <EyeOffIcon size={16} aria-hidden="true" />
              ) : (
                <EyeIcon size={16} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      );
    };
  },
});

export default LabelInput;
