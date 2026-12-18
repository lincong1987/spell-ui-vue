import {
  defineComponent,
  onBeforeUnmount,
  ref,
  watch,
  type PropType,
} from "vue";
import { cn } from "../../lib/utils";
import { SiSpotify } from "../../components/brand-icons";

export interface SpotifyTrack {
  title: string;
  artist: string;
  image: string;
  link: string;
  audio?: string;
}

export interface SpotifyQuery {
  url: string;
  trackId: string | null;
}

export type SpotifyFetcher = (query: SpotifyQuery) => Promise<SpotifyTrack>;

export interface SpotifyCardProps {
  url: string;
  className?: string;
  apiBase?: string;
  fetcher?: SpotifyFetcher;
  resolveImage?: (src: string) => string;
}

function SpotifyCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      class={cn(
        "relative flex max-h-[100px] h-full w-full items-stretch justify-center overflow-hidden rounded-2xl border border-border bg-muted/50 p-3",
        className,
      )}
    >
      <div class="aspect-square w-full max-w-[75px] animate-pulse self-center rounded-lg bg-muted" />
      <div class="z-10 flex w-full flex-col justify-end">
        <div class="flex flex-col items-end gap-1 pl-6">
          <div class="h-4 w-24 animate-pulse rounded bg-muted" />
          <div class="h-4 w-16 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

function SpotifyCardError({ className }: { className?: string }) {
  return (
    <div
      class={cn(
        "flex h-[100px] w-full items-center justify-center rounded-2xl border border-border bg-muted/50 p-6 text-muted-foreground",
        className,
      )}
    >
      <p class="text-sm">Failed to load Spotify data</p>
    </div>
  );
}

function trackIdOf(url: string): string | null {
  const match = url.match(
    /spotify\.com\/(?:intl-[a-z]{2}\/)?track\/([A-Za-z0-9]+)/,
  );
  return match ? match[1] : null;
}

function endpointFor(apiBase: string, url: string): string {
  const root = apiBase.replace(/\/+$/, "");
  const id = trackIdOf(url);
  if (id) return `${root}/${id}.json`;
  return `${root}?url=${encodeURIComponent(url)}`;
}

async function fetchTrack(endpoint: string): Promise<SpotifyTrack> {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error("Failed to fetch");
  return (await response.json()) as SpotifyTrack;
}

export const SpotifyCard = defineComponent({
  name: "SpotifyCard",
  inheritAttrs: false,
  props: {
    url: { type: String, required: true },
    className: { type: String, default: undefined },
    apiBase: { type: String, default: "/api/spotify" },
    fetcher: {
      type: Function as PropType<SpotifyFetcher>,
      default: undefined,
    },
    resolveImage: {
      type: Function as PropType<(src: string) => string>,
      default: undefined,
    },
  },
  setup(props, { attrs }) {
    const data = ref<SpotifyTrack | null>(null);
    const isLoading = ref(true);
    const error = ref(false);
    const isPlaying = ref(false);
    let audio: HTMLAudioElement | null = null;
    let requestToken = 0;

    watch(
      () => [props.url, props.apiBase, props.fetcher] as const,
      async ([url]) => {
        const token = ++requestToken;
        try {
          isLoading.value = true;
          error.value = false;
          const spotifyData = props.fetcher
            ? await props.fetcher({ url, trackId: trackIdOf(url) })
            : await fetchTrack(endpointFor(props.apiBase, url));
          if (token !== requestToken) return;
          data.value = spotifyData;
        } catch {
          if (token !== requestToken) return;
          error.value = true;
        } finally {
          if (token === requestToken) isLoading.value = false;
        }
      },
      { immediate: true },
    );

    onBeforeUnmount(() => {
      requestToken += 1;
      if (audio) audio.pause();
      audio = null;
    });

    const handlePlayPause = () => {
      if (!data.value?.audio) return;
      if (!audio) {
        audio = new Audio(data.value.audio);
        audio.volume = 0.3;
        audio.addEventListener("ended", () => {
          isPlaying.value = false;
        });
      }
      if (isPlaying.value) {
        audio.pause();
        isPlaying.value = false;
      } else {
        void audio.play();
        isPlaying.value = true;
      }
    };

    const renderFilters = () => (
      <defs>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <filter
            key={i}
            id={`filter${i}_f_6138_16576`}
            width={
              [108, 100, 96, 92, 80, 74, 100, 100, 68, 68][i]
            }
            height={
              [108, 100, 96, 92, 80, 74, 68, 68, 100, 100][i]
            }
            x={[1, 5, 7, 9, 15, 18, -30, 39, 20.5, 20.5][i]}
            y={[1, 5, 7, 9, 15, 18, 22, 22, 40.5, -28.5][i]}
            color-interpolation-filters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              result="effect1_foregroundBlur_6138_16576"
              stdDeviation={i < 6 ? 1 : 8}
            />
          </filter>
        ))}
      </defs>
    );

    return () => {
      const { class: attrClass } = attrs;
      const mergedClass = cn(attrs.class as string, attrClass as string);
      if (isLoading.value) {
        return (
          <SpotifyCardSkeleton
            className={cn(props.className, mergedClass)}
          />
        );
      }
      if (error.value || !data.value) {
        return (
          <SpotifyCardError className={cn(props.className, mergedClass)} />
        );
      }
      const d = data.value;
      const cover = props.resolveImage ? props.resolveImage(d.image) : d.image;
      return (
        <div
          class={cn(
            "relative flex max-h-[100px] h-full w-full items-stretch justify-center overflow-hidden rounded-2xl border border-border p-3",
            props.className,
            mergedClass,
          )}
        >
          <div class="pointer-events-none absolute left-1/2 top-1/2 z-0 block aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2">
            <div class="pointer-events-none flex h-full select-none opacity-100">
              <img
                src={cover}
                alt=""
                class="absolute brightness-150 left-0 top-0 block h-full w-full blur-[50px]"
              />
              <div class="absolute left-0 top-0 h-full w-full bg-[linear-gradient(180deg,_rgba(0,_0,_0,_0)_0,_rgba(0,_0,_0,_.8))]" />
            </div>
          </div>
          <button
            onClick={d.audio ? handlePlayPause : undefined}
            class={cn(
              "group relative z-[1] w-full max-w-[75px] self-center",
              d.audio && "cursor-pointer",
            )}
          >
            <img
              src={cover}
              alt={d.title}
              class={cn(
                "pointer-events-none relative z-[1] min-h-[75px] min-w-[75px] w-full select-none rounded-lg object-cover shadow-md transition-transform duration-300 ease-out",
                d.audio && "group-hover:-translate-x-0.5",
                isPlaying.value && "-translate-x-0.5",
              )}
            />
            {d.audio && (
              <div
                class={cn(
                  "absolute left-1/2 top-1/2 -z-[1] size-[80%] -translate-y-1/2 transition-all duration-300",
                  isPlaying.value
                    ? "translate-x-[-10%]"
                    : "translate-x-[-50%] group-hover:translate-x-[-10%]",
                )}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 110 110"
                  class="size-full animate-spin"
                  style={{
                    animationDuration: "3s",
                    animationPlayState: isPlaying.value
                      ? "running"
                      : "paused",
                  }}
                >
                  <circle cx="55" cy="55" r="55" fill="#000" />
                  <mask
                    id="mask0_6138_16576"
                    width="110"
                    height="110"
                    x="0"
                    y="0"
                    maskUnits="userSpaceOnUse"
                    style={{ maskType: "alpha" }}
                  >
                    <circle cx="55" cy="55" r="55" fill="#000" />
                  </mask>
                  <g mask="url(#mask0_6138_16576)">
                    <g filter="url(#filter0_f_6138_16576)">
                      <circle cx="55" cy="55" r="51.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter1_f_6138_16576)">
                      <circle cx="55" cy="55" r="47.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter2_f_6138_16576)">
                      <circle cx="55" cy="55" r="45.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter3_f_6138_16576)">
                      <circle cx="55" cy="55" r="43.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter4_f_6138_16576)">
                      <circle cx="55" cy="55" r="37.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter5_f_6138_16576)">
                      <circle cx="55" cy="55" r="34.5" stroke="#fff" stroke-opacity="0.21" />
                    </g>
                    <g filter="url(#filter6_f_6138_16576)" opacity="0.4">
                      <path fill="#fff" d="M-14 38l68 19.579L-14 74V38z" />
                    </g>
                    <g filter="url(#filter7_f_6138_16576)" opacity="0.4">
                      <path fill="#fff" d="M123 38L55 57.579 123 74V38z" />
                    </g>
                    <g filter="url(#filter8_f_6138_16576)" opacity="0.4">
                      <path fill="#fff" d="M36.5 124.5l19.579-68 16.421 68h-36z" />
                    </g>
                    <g filter="url(#filter9_f_6138_16576)" opacity="0.4">
                      <path fill="#fff" d="M36.5-12.5l19.579 68 16.421-68h-36z" />
                    </g>
                  </g>
                  {renderFilters()}
                </svg>
              </div>
            )}
          </button>
          <div class="z-10 flex w-full min-w-0 flex-col justify-between">
            <div class="flex self-end">
              <a
                href={d.link}
                target="_blank"
                rel="noopener noreferrer"
                class="cursor-pointer"
              >
                <SiSpotify size={18} className="text-[#BAAEBA]" />
              </a>
            </div>
            <div class="pl-6 text-end">
              <h2 class="truncate text-sm font-semibold tracking-[-.006em] text-[#D6D1D4]">
                {d.title}
              </h2>
              <h2 class="truncate text-sm font-medium tracking-[-.006em] text-[#BAAEBA]">
                {d.artist}
              </h2>
            </div>
          </div>
        </div>
      );
    };
  },
});
