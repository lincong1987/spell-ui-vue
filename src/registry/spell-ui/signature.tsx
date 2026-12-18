import {
  defineComponent,
  onBeforeUnmount,
  ref,
  useId,
  watch,
  type PropType,
} from "vue";
import { motion } from "motion-v";
import opentype from "opentype.js";

const parseFont = opentype.parse;
const SIGNATURE_FONT_URL = new URL(
  "./assets/LastoriaBoldRegular.otf",
  import.meta.url,
).href;

type SignatureGlyph = {
  advanceWidth?: number;
  getPath: (
    x: number,
    y: number,
    fontSize: number,
  ) => {
    toPathData: (decimalPlaces?: number) => string;
  };
};

type SignatureFont = {
  unitsPerEm: number;
  charToGlyph: (char: string) => SignatureGlyph;
};

const SVG_HEIGHT = 100;
const PATH_DELAY_STEP = 0.2;
const OPACITY_DELAY_OFFSET = 0.01;
const fontCache = new Map<string, SignatureFont>();

function getFontCacheKey(path: string): string {
  try {
    return new URL(path, window.location.origin).href;
  } catch {
    return path;
  }
}

function getPathTransition(index: number, duration: number, delay: number) {
  const pathDelay = delay + index * PATH_DELAY_STEP;
  return {
    pathLength: {
      delay: pathDelay,
      duration,
      ease: "easeInOut" as const,
    },
    opacity: {
      delay: pathDelay + OPACITY_DELAY_OFFSET,
      duration: 0.01,
    },
  };
}

async function loadFontFromPaths(fontPaths: string[]): Promise<SignatureFont> {
  for (const path of fontPaths) {
    try {
      const cacheKey = getFontCacheKey(path);
      const cachedFont = fontCache.get(cacheKey);
      if (cachedFont) return cachedFont;
      const response = await fetch(path);
      if (!response.ok) continue;
      const fontBuffer = await response.arrayBuffer();
      const font = parseFont(fontBuffer) as unknown as SignatureFont;
      fontCache.set(cacheKey, font);
      return font;
    } catch {
      // Try next path
    }
  }
  throw new Error(
    `Font could not be loaded from the provided path${fontPaths.length === 1 ? "" : "s"}: ${fontPaths.join(", ")}`,
  );
}

async function buildSignaturePaths({
  text,
  fontSize,
  baseline,
  horizontalPadding,
}: {
  text: string;
  fontSize: number;
  baseline: number;
  horizontalPadding: number;
}): Promise<{ paths: string[]; width: number }> {
  const font = await loadFontFromPaths([SIGNATURE_FONT_URL]);
  let x = horizontalPadding;
  const nextPaths: string[] = [];
  for (const char of text) {
    const glyph = font.charToGlyph(char);
    const path = glyph.getPath(x, baseline, fontSize);
    nextPaths.push(path.toPathData(3));
    const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
    x += advanceWidth * (fontSize / font.unitsPerEm);
  }
  return { paths: nextPaths, width: x + horizontalPadding };
}

const PATH_VARIANTS = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

export interface SignatureProps {
  text?: string;
  color?: string;
  fontSize?: number;
  duration?: number;
  delay?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
}

export const Signature = defineComponent({
  name: "Signature",
  props: {
    text: { type: String, default: "Signature" },
    color: { type: String, default: "#000" },
    fontSize: { type: Number, default: 14 },
    duration: { type: Number, default: 1.5 },
    delay: { type: Number, default: 0 },
    className: { type: String, default: undefined },
    inView: { type: Boolean, default: false },
    once: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    const paths = ref<string[]>([]);
    const width = ref(300);
    const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;
    let generation = 0;

    const horizontalPadding = () => props.fontSize * 0.1;
    const topMargin = () =>
      Math.max(5, (SVG_HEIGHT - props.fontSize) / 2);
    const baseline = () =>
      Math.min(SVG_HEIGHT - 5, topMargin() + props.fontSize);

    watch(
      () => [props.text, props.fontSize],
      async () => {
        const gen = ++generation;
        try {
          const result = await buildSignaturePaths({
            text: props.text,
            fontSize: props.fontSize,
            baseline: baseline(),
            horizontalPadding: horizontalPadding(),
          });
          if (gen !== generation) return;
          paths.value = result.paths;
          width.value = result.width;
        } catch {
          if (gen !== generation) return;
          paths.value = [];
          width.value = props.text.length * props.fontSize * 0.6;
        }
      },
      { immediate: true },
    );

    onBeforeUnmount(() => {
      generation += 1;
    });

    const renderMotionPaths = (options: {
      paths: string[];
      stroke: string;
      strokeWidth: number;
      strokeLinecap: "round" | "butt";
      strokeLinejoin: "round";
    }) =>
      options.paths.map((d, index) => (
        <motion.path
          key={index}
          d={d}
          stroke={options.stroke}
          stroke-width={options.strokeWidth}
          fill="none"
          variants={PATH_VARIANTS}
          transition={getPathTransition(index, props.duration, props.delay)}
          vector-effect="non-scaling-stroke"
          stroke-linecap={options.strokeLinecap}
          stroke-linejoin={options.strokeLinejoin}
        />
      ));

    return () => (
      <motion.svg
        key={paths.value.length}
        width={width.value}
        height={SVG_HEIGHT}
        viewBox={`0 0 ${width.value} ${SVG_HEIGHT}`}
        fill="none"
        class={[props.className, attrs.class as string].filter(Boolean).join(" ") || undefined}
        initial="hidden"
        whileInView={props.inView ? "visible" : undefined}
        animate={props.inView ? undefined : "visible"}
        inViewOptions={{ once: props.once }}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            {renderMotionPaths({
              paths: paths.value,
              stroke: "white",
              strokeWidth: props.fontSize * 0.22,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            })}
          </mask>
        </defs>
        {renderMotionPaths({
          paths: paths.value,
          stroke: props.color,
          strokeWidth: 2,
          strokeLinecap: "butt",
          strokeLinejoin: "round",
        })}
        <g mask={`url(#${maskId})`}>
          {paths.value.map((d, index) => (
            <path key={index} d={d} fill={props.color} />
          ))}
        </g>
      </motion.svg>
    );
  },
});
