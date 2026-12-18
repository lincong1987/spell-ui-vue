import {
  defineComponent,
  onBeforeUnmount,
  ref,
  type PropType,
} from "vue";
import { CheckIcon, CopyIcon } from "@lucide/vue";
import { cn } from "../../lib/utils";

type SizeVariant = "sm" | "default" | "lg";

export interface CopyButtonProps {
  value?: string;
  size?: SizeVariant;
  className?: string;
}

const sizeMap: Record<SizeVariant, { button: string; icon: number }> = {
  sm: { button: "h-8 w-8", icon: 14 },
  default: { button: "h-9 w-9", icon: 16 },
  lg: { button: "h-12 w-12", icon: 20 },
};

const CopyButton = defineComponent({
  name: "CopyButton",
  props: {
    value: { type: String, default: undefined },
    size: { type: String as PropType<SizeVariant>, default: "default" },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    const copied = ref(false);
    let timer: ReturnType<typeof setTimeout> | null = null;

    onBeforeUnmount(() => {
      if (timer) clearTimeout(timer);
    });

    const handleCopy = (event: MouseEvent) => {
      if (props.value) {
        navigator.clipboard?.writeText(props.value).catch(() => {});
      }
      copied.value = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        copied.value = false;
      }, 1500);
      const userClick = attrs.onClick as ((e: MouseEvent) => void) | undefined;
      userClick?.(event);
    };

    return () => {
      const { class: attrClass, onClick: _onClick, ...rest } = attrs;
      const { button: buttonSize, icon: iconSize } = sizeMap[props.size];
      return (
        <button
          {...rest}
          type="button"
          onClick={handleCopy}
          aria-label={copied.value ? "Copied" : "Copy to clipboard"}
          disabled={copied.value}
          class={cn(
            "relative cursor-pointer active:scale-[0.97] transition-all ease-out duration-200 inline-flex items-center justify-center rounded-md text-neutral-900 disabled:pointer-events-none disabled:opacity-100 dark:text-neutral-50",
            buttonSize,
            props.className,
            attrClass as string,
          )}
        >
          <div
            class={cn(
              "transition-all duration-200",
              copied.value
                ? "scale-100 opacity-100 blur-none"
                : "scale-70 opacity-0 blur-[2px]",
            )}
          >
            <CheckIcon size={iconSize} strokeWidth={2} aria-hidden="true" />
          </div>
          <div
            class={cn(
              "absolute transition-all duration-200",
              copied.value
                ? "scale-0 opacity-0 blur-[2px]"
                : "scale-100 opacity-100 blur-none",
            )}
          >
            <CopyIcon size={iconSize} strokeWidth={2} aria-hidden="true" />
          </div>
        </button>
      );
    };
  },
});

export { CopyButton };
