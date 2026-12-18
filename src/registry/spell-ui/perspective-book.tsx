import { defineComponent, type PropType } from "vue";
import { cn } from "../../lib/utils";
import { BOOK_TEXTURE } from "./perspective-book-texture";

const sizeMap = {
  sm: { width: "150px", spineTranslation: "122px" },
  default: { width: "196px", spineTranslation: "168px" },
  lg: { width: "300px", spineTranslation: "272px" },
};

export interface PerspectiveBookProps {
  size?: "sm" | "default" | "lg";
  className?: string;
  textured?: boolean;
}

export const PerspectiveBook = defineComponent({
  name: "PerspectiveBook",
  props: {
    size: { type: String as PropType<"sm" | "default" | "lg">, default: "default" },
    className: { type: String, default: "" },
    textured: { type: Boolean, default: false },
  },
  setup(props, { attrs, slots }) {
    const defaultColorClasses =
      'bg-neutral-100 dark:bg-[#1f1f1f] dark:before:content-[""] dark:before:bg-gradient-to-b dark:before:from-[#ffffff1a] dark:before:to-transparent dark:before:absolute dark:before:inset-0 dark:before:rounded-[inherit] text-primary';

    return () => (
      <div
        class={cn("z-10 group [perspective:900px] w-min h-min", attrs.class as string)}
      >
        <div
          style={{
            width: sizeMap[props.size].width,
            borderRadius: "6px 4px 4px 6px",
          }}
          class="transition-transform duration-300 ease-out relative [transform-style:preserve-3d] [transform:rotateY(0deg)] group-hover:[transform:rotateY(-20deg)] group-hover:scale-[1.066] group-hover:-translate-x-1 aspect-[49/60]"
        >
          {/* Front Side */}
          <div
            class={cn(
              "absolute inset-y-0 overflow-hidden size-full left-0 flex flex-col p-[12%] after:content-[''] after:absolute after:inset-0 after:shadow-[0_1.8px_3.6px_#0000000d,_0_10.8px_21.6px_#00000014,_inset_0_-.9px_#0000001a,_inset_0_1.8px_1.8px_#ffffff1a,_inset_3.6px_0_3.6px_#0000001a] after:pointer-events-none after:rounded-[inherit] after:border-[#00000014] after:border after:border-solid",
              props.className || defaultColorClasses,
            )}
            style={{
              transform: "translateZ(25px)",
              borderRadius: "6px 4px 4px 6px",
            }}
          >
            <div
              class="absolute left-0 top-0 h-full opacity-40"
              style={{
                minWidth: "8.2%",
                background:
                  "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0) 12%, hsla(0, 0%, 100%, .25) 29.25%, hsla(0, 0%, 100%, 0) 50.5%, hsla(0, 0%, 100%, 0) 75.25%, hsla(0, 0%, 100%, .25) 91%, hsla(0, 0%, 100%, 0)), linear-gradient(90deg, rgba(0, 0, 0, .03), rgba(0, 0, 0, .1) 12%, transparent 30%, rgba(0, 0, 0, .02) 50%, rgba(0, 0, 0, .2) 73.5%, rgba(0, 0, 0, .5) 75.25%, rgba(0, 0, 0, .15) 85.25%, transparent)",
              }}
            />
            <div class="pl-1 h-full">{slots.default?.()}</div>
            {props.textured && (
              <div
                class="absolute inset-0 mix-blend-hard-light rotate-180 opacity-50 brightness-110 bg-no-repeat bg-cover pointer-events-none"
                style={{
                  borderRadius: "6px 4px 4px 6px",
                  backgroundImage: `url(${BOOK_TEXTURE})`,
                }}
              />
            )}
          </div>

          {/* Spine */}
          <div
            class="absolute left-0 bg-[linear-gradient(90deg,#eaeaea_0%,#0000_80%),linear-gradient(#fff,#fafafa)]"
            style={{
              top: "3px",
              bottom: "3px",
              width: "48px",
              transform: `translateX(${sizeMap[props.size].spineTranslation}) rotateY(90deg)`,
            }}
          />

          {/* Back Side */}
          <div
            class={cn(
              "absolute inset-y-0 overflow-hidden size-full left-0 flex flex-col justify-end p-[12%]",
              props.className || defaultColorClasses,
            )}
            style={{
              transform: "translateZ(-25px)",
              borderRadius: "6px 4px 4px 6px",
            }}
          />
        </div>
      </div>
    );
  },
});

export const BookHeader = defineComponent({
  name: "BookHeader",
  props: { className: { type: String, default: "" } },
  setup(props, { slots }) {
    return () => (
      <div class={`flex gap-2 flex-wrap ${props.className}`}>{slots.default?.()}</div>
    );
  },
});

export const BookTitle = defineComponent({
  name: "BookTitle",
  props: { className: { type: String, default: "" } },
  setup(props, { slots }) {
    return () => (
      <h1 class={`font-bold select-none mt-3 mb-1 text-balance ${props.className}`}>
        {slots.default?.()}
      </h1>
    );
  },
});

export const BookDescription = defineComponent({
  name: "BookDescription",
  props: { className: { type: String, default: "" } },
  setup(props, { slots }) {
    return () => (
      <p class={`opacity-80 select-none text-xs/relaxed ${props.className}`}>
        {slots.default?.()}
      </p>
    );
  },
});

export default PerspectiveBook;
