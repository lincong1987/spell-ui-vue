import {
  computed,
  defineComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  type CSSProperties,
  type PropType,
} from "vue";
import { cn } from "../../lib/utils";

const VIEWBOX_W = 640;
const VIEWBOX_H = 220;
const PAD_X = 0;
const PAD_Y_TOP = 24;
const PAD_Y_BOTTOM = 12;
const LINE_WIDTH = 2;
const CORNER_RADIUS = 2.5;
const TRANSITION = "200ms cubic-bezier(0.16, 1, 0.3, 1)";
const TOOLTIP_SHADOW = [
  "0 0 0 1px rgba(0, 0, 0, 0.04)",
  "0 1px 2px rgba(0, 0, 0, 0.04)",
  "0 4px 16px -4px rgba(0, 0, 0, 0.12)",
  "0 12px 32px -8px rgba(0, 0, 0, 0.08)",
].join(", ");
const DOT_SHADOW = "0 0 0 2px #FFF, 0 0 8px 2px rgba(0, 0, 0, 0.12)";

function buildRoundedPath(
  pts: Array<{ x: number; y: number }>,
  radius: number,
): string {
  if (pts.length === 0) return "";
  const f = (n: number) => n.toFixed(3);
  if (pts.length === 1) return `M${f(pts[0].x)} ${f(pts[0].y)}`;

  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];
    const inDx = curr.x - prev.x;
    const inDy = curr.y - prev.y;
    const inLen = Math.hypot(inDx, inDy) || 1;
    const outDx = next.x - curr.x;
    const outDy = next.y - curr.y;
    const outLen = Math.hypot(outDx, outDy) || 1;
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const bx = curr.x - (inDx / inLen) * r;
    const by = curr.y - (inDy / inLen) * r;
    const ax = curr.x + (outDx / outLen) * r;
    const ay = curr.y + (outDy / outLen) * r;
    d += ` L${f(bx)} ${f(by)} Q${f(curr.x)} ${f(curr.y)} ${f(ax)} ${f(ay)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${f(last.x)} ${f(last.y)}`;
  return d;
}

export interface ChartProps {
  data: number[];
  labels?: string[];
  name?: string;
  color?: string;
  width?: number;
  formatValue?: (value: number, index: number) => unknown;
  defaultIndex?: number;
  showXAxis?: boolean;
  reveal?: boolean;
  showFill?: boolean;
  showDot?: boolean;
  animated?: boolean;
  tickCount?: number;
  className?: string;
}

export const Chart = defineComponent({
  name: "Chart",
  props: {
    data: { type: Array as PropType<number[]>, required: true },
    labels: { type: Array as PropType<string[]>, default: undefined },
    name: { type: String, default: undefined },
    color: { type: String, default: "#0090FD" },
    width: { type: Number, default: 640 },
    formatValue: {
      type: Function as PropType<(value: number, index: number) => unknown>,
      default: (v: number) => v.toLocaleString(),
    },
    defaultIndex: { type: Number, default: undefined },
    showXAxis: { type: Boolean, default: true },
    tickCount: { type: Number, default: 6 },
    reveal: { type: Boolean, default: false },
    showFill: { type: Boolean, default: true },
    showDot: { type: Boolean, default: true },
    animated: { type: Boolean, default: true },
    className: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    const reactId = useId();
    const grayFillId = `${reactId}-gf`;
    const clipId = `${reactId}-clip`;

    const root = ref<HTMLDivElement | null>(null);
    const activeIndex = ref(
      props.defaultIndex ?? Math.max(0, props.data.length - 1),
    );
    const containerWidth = ref(props.width);
    let observer: ResizeObserver | null = null;

    onMounted(() => {
      if (!root.value) return;
      observer = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect.width;
        if (w) containerWidth.value = w;
      });
      observer.observe(root.value);
    });
    onBeforeUnmount(() => {
      observer?.disconnect();
      observer = null;
    });

    const points = computed(() => {
      const data = props.data;
      const n = data.length;
      if (n === 0) return [];
      const minV = Math.min(...data);
      const maxV = Math.max(...data);
      const range = maxV - minV || 1;
      const innerW = VIEWBOX_W - 2 * PAD_X;
      const innerH = VIEWBOX_H - PAD_Y_TOP - PAD_Y_BOTTOM;
      return data.map((value, i) => ({
        value,
        index: i,
        x: PAD_X + (n === 1 ? innerW / 2 : (i / (n - 1)) * innerW),
        y: PAD_Y_TOP + (1 - (value - minV) / range) * innerH,
      }));
    });

    const paths = computed(() => {
      const pts = points.value;
      if (pts.length === 0) return { strokePath: "", fillPath: "" };
      const stroke = buildRoundedPath(pts, CORNER_RADIUS);
      const last = pts[pts.length - 1];
      const first = pts[0];
      const baseY = VIEWBOX_H - PAD_Y_BOTTOM;
      const fill = `${stroke} L${last.x.toFixed(3)} ${baseY} L${first.x.toFixed(3)} ${baseY} Z`;
      return { strokePath: stroke, fillPath: fill };
    });

    const active = computed(
      () =>
        points.value[Math.min(activeIndex.value, points.value.length - 1)] ??
        points.value[0],
    );
    const activeXPct = computed(() =>
      active.value ? active.value.x / VIEWBOX_W : 0,
    );
    const activeYPct = computed(() =>
      active.value ? active.value.y / VIEWBOX_H : 0,
    );

    function onMove(e: MouseEvent) {
      if (!root.value || points.value.length === 0) return;
      const rect = root.value.getBoundingClientRect();
      const rel = (e.clientX - rect.left) / rect.width;
      const innerLeft = PAD_X / VIEWBOX_W;
      const innerRight = (VIEWBOX_W - PAD_X) / VIEWBOX_W;
      const t = (rel - innerLeft) / (innerRight - innerLeft);
      const idx = Math.round(t * (points.value.length - 1));
      activeIndex.value = Math.max(
        0,
        Math.min(points.value.length - 1, idx),
      );
    }

    const axisVisible = computed(
      () => props.showXAxis && !!props.labels && props.labels.length > 0,
    );
    const tickIndices = computed(() => {
      if (!axisVisible.value) return [];
      const n = points.value.length;
      const maxFit = Math.max(2, Math.floor(containerWidth.value / 80));
      const count = Math.min(props.tickCount, maxFit, n);
      if (count <= 1) return [0];
      return Array.from({ length: count }, (_, i) =>
        Math.round((i * (n - 1)) / (count - 1)),
      );
    });

    return () => {
      const pts = points.value;
      const current = active.value;
      if (pts.length === 0 || !current) return null;
      const transition = props.animated ? TRANSITION : "0ms";
      const { strokePath, fillPath } = paths.value;
      const cursorPx = activeXPct.value * containerWidth.value;
      const containerHeight =
        (containerWidth.value * VIEWBOX_H) / VIEWBOX_W;
      const cursorYpx = activeYPct.value * containerHeight;
      const tooltipOnLeft = activeXPct.value > 0.5;

      return (
        <div
          style={
            {
              maxWidth: props.width,
              "--spell-color": props.color,
            } as CSSProperties
          }
          class={cn(
            "w-full select-none",
            "[--spell-line:#c7c7c7] [--spell-badge:#e8e8e8]",
            "dark:[--spell-line:#4f4f4f] dark:[--spell-badge:#2d2d2d]",
            props.className,
            attrs.class as string,
          )}
        >
          <div
            ref={root}
            onMousemove={onMove}
            class="relative w-full aspect-[640/220] touch-none"
          >
            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
              fill="none"
              preserveAspectRatio="xMidYMid meet"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient
                  id={grayFillId}
                  x1={VIEWBOX_W / 2}
                  y1={PAD_Y_TOP}
                  x2={VIEWBOX_W / 2}
                  y2={VIEWBOX_H}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="var(--spell-badge)" />
                  <stop
                    offset="1"
                    stop-color="var(--spell-badge)"
                    stop-opacity={0}
                  />
                </linearGradient>
                <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                  <rect
                    x={0}
                    y={0}
                    width={VIEWBOX_W}
                    height={VIEWBOX_H}
                    style={{
                      transform: `scaleX(${activeXPct.value})`,
                      transformOrigin: "left center",
                      transition: `transform ${transition}`,
                    }}
                  />
                </clipPath>
              </defs>

              {props.showFill && <path d={fillPath} fill={`url(#${grayFillId})`} />}

              {props.reveal ? (
                <>
                  <path
                    d={strokePath}
                    stroke="var(--spell-line)"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <g clip-path={`url(#${clipId})`}>
                    <path
                      d={strokePath}
                      stroke="var(--spell-color)"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                </>
              ) : (
                <path
                  d={strokePath}
                  stroke="var(--spell-color)"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              )}
            </svg>

            <div
              class="absolute pointer-events-none rounded-full bg-[var(--spell-line)] left-0"
              style={{
                width: LINE_WIDTH,
                top: `${(PAD_Y_TOP / VIEWBOX_H) * 100}%`,
                height: `${((VIEWBOX_H - PAD_Y_TOP - PAD_Y_BOTTOM / 2) / VIEWBOX_H) * 100}%`,
                transform: `translate3d(${cursorPx - LINE_WIDTH / 2}px, 0, 0)`,
                transition: `transform ${transition}`,
                willChange: "transform",
              }}
            />

            {props.showDot && (
              <div
                class="absolute pointer-events-none w-3 h-3 rounded-full bg-[var(--spell-color)] z-10 left-0 top-0"
                style={{
                  transform: `translate3d(${cursorPx - 6}px, ${cursorYpx - 6}px, 0)`,
                  boxShadow: DOT_SHADOW,
                  transition: `transform ${transition}`,
                  willChange: "transform",
                }}
              />
            )}

            <div
              class="absolute pointer-events-none z-20 grid min-w-32 items-start gap-1.5 rounded-lg bg-background px-2.5 py-1.5 text-xs left-0 top-0"
              style={{
                transform: tooltipOnLeft
                  ? `translate3d(calc(${cursorPx}px - 100% - 12px), calc(${cursorYpx}px - 50%), 0)`
                  : `translate3d(${cursorPx + 12}px, calc(${cursorYpx}px - 50%), 0)`,
                transition: `transform ${transition}`,
                willChange: "transform",
                boxShadow: TOOLTIP_SHADOW,
              }}
            >
              {props.labels?.[current.index] && (
                <div class="font-medium text-foreground">
                  {props.labels[current.index]}
                </div>
              )}
              <div class="flex w-full items-center gap-2">
                <div
                  class="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{ background: props.color }}
                />
                <div class="flex flex-1 items-center justify-between gap-3 leading-none">
                  {props.name && (
                    <span class="text-muted-foreground whitespace-nowrap">
                      {props.name}
                    </span>
                  )}
                  <span class="font-mono font-medium text-foreground tabular-nums ml-auto">
                    {props.formatValue(current.value, current.index) as never}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {axisVisible.value && (
            <div class="relative h-5 mt-2">
              {tickIndices.value.map((i) => {
                const pt = pts[i];
                const xPct = pt.x / VIEWBOX_W;
                return (
                  <div
                    key={i}
                    class="absolute top-0 -translate-x-1/2 text-[11px] leading-none text-muted-foreground tabular-nums whitespace-nowrap"
                    style={{ left: `${xPct * 100}%` }}
                  >
                    {props.labels![i]}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    };
  },
});
