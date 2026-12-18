import {
  defineComponent,
  ref,
  type CSSProperties,
  type PropType,
} from "vue";
import { cn } from "../../lib/utils";

export interface TiltCardProps {
  /** Maximum tilt angle in degrees */
  tiltLimit?: number;
  /** Scale factor on hover */
  scale?: number;
  /** Perspective distance in pixels */
  perspective?: number;
  /** Tilt direction: "gravitate" follows cursor, "evade" tilts away */
  effect?: "gravitate" | "evade";
  /** Show a spotlight that follows the cursor on hover */
  spotlight?: boolean;
  /** Additional class name */
  className?: string;
  /** Additional inline styles */
  style?: CSSProperties | string;
}

export const TiltCard = defineComponent({
  name: "TiltCard",
  inheritAttrs: false,
  props: {
    tiltLimit: { type: Number, default: 15 },
    scale: { type: Number, default: 1.05 },
    perspective: { type: Number, default: 1200 },
    effect: { type: String as PropType<"gravitate" | "evade">, default: "evade" },
    spotlight: { type: Boolean, default: true },
    className: { type: String, default: undefined },
    style: { type: [String, Object] as PropType<CSSProperties | string>, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const cardRef = ref<HTMLDivElement | null>(null);
    const transform = ref(
      `perspective(${props.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    );
    const spotlightPos = ref({ x: 50, y: 50 });
    const isHovered = ref(false);

    const dir = () => (props.effect === "evade" ? -1 : 1);

    const handlePointerMove = (e: PointerEvent) => {
      const el = cardRef.value;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const xRot = (py - 0.5) * (props.tiltLimit * 2) * dir();
      const yRot = (px - 0.5) * -(props.tiltLimit * 2) * dir();
      transform.value = `perspective(${props.perspective}px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(${props.scale}, ${props.scale}, ${props.scale})`;
      if (props.spotlight) {
        spotlightPos.value = { x: px * 100, y: py * 100 };
      }
    };

    const handlePointerEnter = () => {
      isHovered.value = true;
    };

    const handlePointerLeave = () => {
      transform.value = `perspective(${props.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      isHovered.value = false;
    };

    return () => {
      const { class: attrClass, style: attrStyle, ...rest } = attrs;
      const mergedStyle: CSSProperties = {
        transform: transform.value,
        transition: "transform 0.2s ease-out",
        transformStyle: "preserve-3d",
        ...(typeof props.style === "object" && props.style ? props.style : {}),
      };
      return (
        <div
          {...rest}
          ref={cardRef}
          onPointerenter={handlePointerEnter}
          onPointermove={handlePointerMove}
          onPointerleave={handlePointerLeave}
          class={cn(
            "will-change-transform relative overflow-hidden",
            props.className,
            attrClass as string,
          )}
          style={[mergedStyle, attrStyle as CSSProperties | string | undefined]}
        >
          {slots.default?.()}
          {props.spotlight && (
            <div
              class="pointer-events-none absolute inset-0 z-10 overflow-hidden"
              style={{ opacity: isHovered.value ? 1 : 0, transition: "opacity 0.3s" }}
            >
              <div
                class="absolute w-[200%] h-[200%] rounded-full opacity-100 dark:opacity-50"
                style={{
                  left: `${spotlightPos.value.x}%`,
                  top: `${spotlightPos.value.y}%`,
                  transform: "translate(-50%, -50%)",
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 40%)",
                }}
              />
            </div>
          )}
        </div>
      );
    };
  },
});
