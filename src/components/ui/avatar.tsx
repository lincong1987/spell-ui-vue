import { defineComponent } from "vue";
import {
  AvatarFallback as RekaAvatarFallback,
  AvatarImage as RekaAvatarImage,
  AvatarRoot as RekaAvatarRoot,
} from "reka-ui";
import { cn } from "@/lib/utils";

export const Avatar = defineComponent({
  name: "Avatar",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: attrClass, ...rest } = attrs;
    return () => (
      <RekaAvatarRoot
        {...rest}
        data-slot="avatar"
        class={cn(
          "relative flex size-8 shrink-0 overflow-hidden rounded-full",
          attrClass as string,
        )}
      >
        {slots.default?.()}
      </RekaAvatarRoot>
    );
  },
});

export const AvatarImage = defineComponent({
  name: "AvatarImage",
  inheritAttrs: false,
  props: {
    src: { type: String, required: true },
    alt: { type: String, default: undefined },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <RekaAvatarImage
          {...rest}
          src={props.src}
          data-slot="avatar-image"
          class={cn("aspect-square size-full", props.className, attrClass as string)}
        />
      );
    };
  },
});

export const AvatarFallback = defineComponent({
  name: "AvatarFallback",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: attrClass, ...rest } = attrs;
    return () => (
      <RekaAvatarFallback
        {...rest}
        data-slot="avatar-fallback"
        class={cn(
          "bg-muted flex size-full items-center justify-center rounded-full",
          attrClass as string,
        )}
      >
        {slots.default?.()}
      </RekaAvatarFallback>
    );
  },
});
