import { defineComponent, h, type PropType } from "vue";
import { cva, type VariantProps } from "class-variance-authority";
import { Primitive } from "reka-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

export interface ButtonProps {
  className?: string;
  variant?: ButtonVariant | null;
  size?: ButtonSize | null;
  asChild?: boolean;
  disabled?: boolean;
  onClick?: (event: MouseEvent) => void;
}

export const Button = defineComponent({
  name: "Button",
  inheritAttrs: false,
  props: {
    className: { type: String, default: undefined },
    variant: {
      type: String as PropType<ButtonVariant | null>,
      default: undefined,
    },
    size: { type: String as PropType<ButtonSize | null>, default: undefined },
    asChild: { type: Boolean, default: false },
    disabled: { type: Boolean, default: undefined },
    onClick: {
      type: Function as unknown as PropType<(event: MouseEvent) => void>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return h(
        Primitive,
        {
          ...rest,
          asChild: props.asChild,
          as: "button",
          disabled: props.disabled,
          onClick: props.onClick,
          "data-slot": "button",
          "data-variant": props.variant ?? "default",
          "data-size": props.size ?? "default",
          class: cn(
            buttonVariants({ variant: props.variant, size: props.size }),
            props.className,
            attrClass as string,
          ),
        },
        slots.default?.(),
      );
    };
  },
});

export { buttonVariants };
