import { computed, defineComponent, type PropType } from "vue";
import QRCodeLib from "qrcode";
import { cn } from "../../lib/utils";

export interface QRCodeProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
  className?: string;
}

function isInFinderPattern(row: number, col: number, size: number): boolean {
  return (
    (row < 7 && col < 7) ||
    (row < 7 && col >= size - 7) ||
    (row >= size - 7 && col < 7)
  );
}

export const QRCode = defineComponent({
  name: "QRCode",
  inheritAttrs: false,
  props: {
    value: { type: String, required: true },
    size: { type: Number, default: 268 },
    fgColor: { type: String, default: "var(--foreground)" },
    bgColor: { type: String, default: "var(--background)" },
    errorCorrectionLevel: {
      type: String as PropType<"L" | "M" | "Q" | "H">,
      default: "M",
    },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    const qrData = computed(() => {
      try {
        return QRCodeLib.create(props.value, {
          errorCorrectionLevel: props.errorCorrectionLevel,
        });
      } catch {
        return null;
      }
    });

    return () => {
      const data = qrData.value;
      if (!data) return null;
      const { class: attrClass, ...rest } = attrs;
      const moduleCount = data.modules.size;
      const moduleSize = props.size / moduleCount;
      const totalSize = props.size;
      const circleRadius = moduleSize * (1 / 3);

      const finderPositions: [number, number][] = [
        [0, 0],
        [0, moduleCount - 7],
        [moduleCount - 7, 0],
      ];

      const finderSize = 7 * moduleSize;
      const innerPadding = moduleSize;
      const innerWhiteSize = 5 * moduleSize;
      const innerBlackSize = 3 * moduleSize;

      const circles: { cx: number; cy: number }[] = [];
      for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
          if (
            data.modules.get(row, col) &&
            !isInFinderPattern(row, col, moduleCount)
          ) {
            circles.push({
              cx: (col + 0.5) * moduleSize,
              cy: (row + 0.5) * moduleSize,
            });
          }
        }
      }

      return (
        <svg
          {...rest}
          width={totalSize}
          height={totalSize}
          viewBox={`0 0 ${totalSize} ${totalSize}`}
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`QR code for ${props.value}`}
          class={cn("block", props.className, attrClass as string)}
        >
          <rect
            width={totalSize}
            height={totalSize}
            fill={props.bgColor}
            rx="12"
            ry="12"
          />
          {finderPositions.map(([r, c]) => {
            const x = c * moduleSize;
            const y = r * moduleSize;
            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={x}
                  y={y}
                  width={finderSize}
                  height={finderSize}
                  fill={props.fgColor}
                  rx="12"
                  ry="12"
                />
                <rect
                  x={x + innerPadding}
                  y={y + innerPadding}
                  width={innerWhiteSize}
                  height={innerWhiteSize}
                  fill={props.bgColor}
                  rx="8"
                  ry="8"
                />
                <rect
                  x={x + innerPadding * 2}
                  y={y + innerPadding * 2}
                  width={innerBlackSize}
                  height={innerBlackSize}
                  fill={props.fgColor}
                  rx="3"
                  ry="3"
                />
              </g>
            );
          })}
          {circles.map(({ cx, cy }, i) => (
            <circle key={i} cx={cx} cy={cy} r={circleRadius} fill={props.fgColor} />
          ))}
        </svg>
      );
    };
  },
});
