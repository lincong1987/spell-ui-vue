import { defineComponent, ref, type PropType } from "vue";
import { motion } from "motion-v";
import { cn } from "../../lib/utils";

type SpringTransition = {
  type: "spring";
  duration: number;
  bounce: number;
};

const springTransition: SpringTransition = {
  type: "spring",
  duration: 0.4,
  bounce: 0.2,
};

export interface AnimatedCheckboxProps {
  title?: string;
  defaultChecked?: boolean;
  className?: string;
  onCheckedChange?: (checked: boolean) => void;
}

export const AnimatedCheckbox = defineComponent({
  name: "AnimatedCheckbox",
  props: {
    title: { type: String, default: "Implement Checkbox" },
    defaultChecked: { type: Boolean, default: false },
    className: { type: String, default: undefined },
    onCheckedChange: {
      type: Function as PropType<(checked: boolean) => void>,
      default: undefined,
    },
  },
  setup(props, { attrs }) {
    const checked = ref(props.defaultChecked);

    const handleClick = () => {
      const next = !checked.value;
      checked.value = next;
      props.onCheckedChange?.(next);
    };

    return () => (
      <div
        class={cn(
          "flex items-center gap-3 cursor-pointer select-none",
          props.className,
          attrs.class as string,
        )}
        onClick={handleClick}
      >
        <div
          class={cn(
            "size-4.5 rounded-[6px] flex items-center justify-center border-[1.5px] transition-colors duration-200",
            checked.value
              ? "bg-foreground border-transparent"
              : "bg-transparent border-muted-foreground/40 hover:border-muted-foreground/60",
          )}
        >
          <svg viewBox="0 0 20 20" class="size-full text-background">
            <motion.path
              d="M 0 4.5 L 3.182 8 L 10 0"
              fill="transparent"
              stroke="currentColor"
              stroke-width={1.5}
              stroke-linecap="round"
              stroke-linejoin="round"
              transform="translate(5 6)"
              initial={{
                pathLength: props.defaultChecked ? 1 : 0,
                opacity: props.defaultChecked ? 1 : 0,
              }}
              animate={{
                pathLength: checked.value ? 1 : 0,
                opacity: checked.value ? 1 : 0,
              }}
              transition={{
                pathLength: { ease: "easeOut", duration: 0.3 },
                opacity: { duration: 0 },
              }}
            />
          </svg>
        </div>
        <div class="relative">
          <span
            class={cn(
              "text-base font-medium transition-colors duration-200",
              checked.value ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {props.title}
          </span>
          <motion.div
            class="absolute left-0 top-1/2 h-[1.5px] bg-muted-foreground -translate-y-1/2"
            initial={{
              width: props.defaultChecked ? "100%" : 0,
              opacity: props.defaultChecked ? 1 : 0,
            }}
            animate={{
              width: checked.value ? "100%" : 0,
              opacity: checked.value ? 1 : 0,
            }}
            transition={springTransition}
          />
        </div>
      </div>
    );
  },
});
