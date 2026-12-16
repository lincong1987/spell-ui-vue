import {
  computed,
  defineComponent,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type InjectionKey,
  type PropType,
  type Ref,
} from "vue";
import useEmblaCarousel from "embla-carousel-vue";
import type {
  EmblaCarouselType,
  EmblaOptionsType,
  EmblaPluginType,
} from "embla-carousel";
import { ArrowLeft, ArrowRight } from "@lucide/vue";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type CarouselApi = EmblaCarouselType;

interface CarouselContextValue {
  carouselRef: Ref<HTMLElement | undefined>;
  api: Ref<EmblaCarouselType | undefined>;
  orientation: "horizontal" | "vertical";
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: Ref<boolean>;
  canScrollNext: Ref<boolean>;
}

const CarouselKey: InjectionKey<CarouselContextValue> = Symbol("Carousel");

function useCarousel(): CarouselContextValue {
  const context = inject(CarouselKey, null);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

export const Carousel = defineComponent({
  name: "Carousel",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<"horizontal" | "vertical">,
      default: "horizontal",
    },
    opts: { type: Object as PropType<EmblaOptionsType>, default: undefined },
    plugins: {
      type: Array as PropType<EmblaPluginType[]>,
      default: undefined,
    },
    setApi: {
      type: Function as PropType<(api: CarouselApi) => void>,
      default: undefined,
    },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const rootRef = ref<HTMLElement | null>(null);
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...(props.opts ?? {}),
        axis: props.orientation === "horizontal" ? "x" : "y",
      },
      props.plugins,
    );

    const canScrollPrev = ref(false);
    const canScrollNext = ref(false);

    const onSelect = (emblaApi?: CarouselApi) => {
      if (!emblaApi) return;
      canScrollPrev.value = emblaApi.canScrollPrev();
      canScrollNext.value = emblaApi.canScrollNext();
    };

    const scrollPrev = () => {
      api.value?.scrollPrev();
    };
    const scrollNext = () => {
      api.value?.scrollNext();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    };

    onMounted(() => {
      rootRef.value?.addEventListener("keydown", handleKeyDown, true);
    });

    watch(
      api,
      (emblaApi) => {
        if (!emblaApi) return;
        props.setApi?.(emblaApi);
        onSelect(emblaApi);
        emblaApi.on("reInit", onSelect);
        emblaApi.on("select", onSelect);
      },
      { immediate: true },
    );

    onBeforeUnmount(() => {
      rootRef.value?.removeEventListener("keydown", handleKeyDown, true);
      api.value?.off("select", onSelect);
    });

    provide(CarouselKey, {
      carouselRef,
      api,
      orientation: props.orientation,
      scrollPrev,
      scrollNext,
      canScrollPrev,
      canScrollNext,
    });

    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <div
          {...rest}
          ref={rootRef}
          class={cn("relative", props.className, attrClass as string)}
          role="region"
          aria-roledescription="carousel"
          data-slot="carousel"
        >
          {slots.default?.()}
        </div>
      );
    };
  },
});

export const CarouselContent = defineComponent({
  name: "CarouselContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { carouselRef, orientation } = useCarousel();
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <div ref={carouselRef} class="overflow-hidden" data-slot="carousel-content">
          <div
            {...rest}
            class={cn(
              "flex",
              orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
              attrClass as string,
            )}
          >
            {slots.default?.()}
          </div>
        </div>
      );
    };
  },
});

export const CarouselItem = defineComponent({
  name: "CarouselItem",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { orientation } = useCarousel();
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <div
          {...rest}
          role="group"
          aria-roledescription="slide"
          data-slot="carousel-item"
          class={cn(
            "min-w-0 shrink-0 grow-0 basis-full",
            orientation === "horizontal" ? "pl-4" : "pt-4",
            attrClass as string,
          )}
        >
          {slots.default?.()}
        </div>
      );
    };
  },
});

export const CarouselPrevious = defineComponent({
  name: "CarouselPrevious",
  inheritAttrs: false,
  props: {
    className: { type: String, default: undefined },
    variant: {
      type: String as PropType<"outline" | "default" | "destructive" | "secondary" | "ghost" | "link">,
      default: "outline",
    },
    size: { type: String as PropType<"icon" | "default" | "sm" | "lg" | "xs">, default: "icon" },
  },
  setup(props, { attrs }) {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <Button
          {...rest}
          data-slot="carousel-previous"
          variant={props.variant}
          size={props.size}
          class={cn(
            "absolute size-8 rounded-full",
            orientation === "horizontal"
              ? "top-1/2 -left-12 -translate-y-1/2"
              : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
            props.className,
            attrClass as string,
          )}
          disabled={!canScrollPrev.value}
          onClick={scrollPrev}
        >
          <ArrowLeft />
          <span class="sr-only">Previous slide</span>
        </Button>
      );
    };
  },
});

export const CarouselNext = defineComponent({
  name: "CarouselNext",
  inheritAttrs: false,
  props: {
    className: { type: String, default: undefined },
    variant: {
      type: String as PropType<"outline" | "default" | "destructive" | "secondary" | "ghost" | "link">,
      default: "outline",
    },
    size: { type: String as PropType<"icon" | "default" | "sm" | "lg" | "xs">, default: "icon" },
  },
  setup(props, { attrs }) {
    const { orientation, scrollNext, canScrollNext } = useCarousel();
    return () => {
      const { class: attrClass, ...rest } = attrs;
      return (
        <Button
          {...rest}
          data-slot="carousel-next"
          variant={props.variant}
          size={props.size}
          class={cn(
            "absolute size-8 rounded-full",
            orientation === "horizontal"
              ? "top-1/2 -right-12 -translate-y-1/2"
              : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
            props.className,
            attrClass as string,
          )}
          disabled={!canScrollNext.value}
          onClick={scrollNext}
        >
          <ArrowRight />
          <span class="sr-only">Next slide</span>
        </Button>
      );
    };
  },
});
