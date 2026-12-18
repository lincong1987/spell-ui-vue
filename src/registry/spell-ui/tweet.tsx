import {
  computed,
  defineComponent,
  onBeforeUnmount,
  ref,
  type PropType,
} from "vue";
import { Check, Link2 } from "@lucide/vue";
import { cn } from "../../lib/utils";
import { SiX } from "../../components/brand-icons";
import {
  enrichTweet,
  useTweet,
  type EnrichedTweet,
} from "../../lib/tweet";

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 22"
      class={className}
      fill="currentColor"
      aria-label="Verified account"
      role="img"
    >
      <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
    </svg>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(dateString: string, lang: "en" | "zh"): string {
  const date = new Date(dateString);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const month = date.getMonth();
  const day = date.getDate();
  const year = date.getFullYear();
  if (lang === "zh") {
    return `${year}年${month + 1}月${day}日 ${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}`;
  }
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm} · ${monthNames[month]} ${day}, ${year}`;
}

const TweetSkeleton = ({ className }: { className?: string }) => (
  <div
    class={cn(
      "block w-full max-w-[590px] rounded-xl p-4 dark:border dark:border-muted not-dark:shadow-[0_0_0_1px_rgba(0,0,0,.08),_0px_2px_2px_rgba(0,0,0,.04)]",
      className,
    )}
  >
    <div class="flex items-center gap-2">
      <div class="size-[38px] shrink-0 animate-pulse rounded-full bg-muted" />
      <div class="flex flex-col gap-1">
        <div class="h-4 w-24 animate-pulse rounded bg-muted" />
        <div class="h-3 w-16 animate-pulse rounded bg-muted" />
      </div>
    </div>
    <div class="mt-4 space-y-2">
      <div class="h-4 w-full animate-pulse rounded bg-muted" />
      <div class="h-4 w-3/4 animate-pulse rounded bg-muted" />
    </div>
  </div>
);

const TweetNotFound = ({ className }: { className?: string }) => (
  <div
    class={cn(
      "flex w-full max-w-[590px] flex-col items-center justify-center gap-2 rounded-xl p-6 text-muted-foreground dark:border dark:border-muted not-dark:shadow-[0_0_0_1px_rgba(0,0,0,.08),_0px_2px_2px_rgba(0,0,0,.04)]",
      className,
    )}
  >
    <p class="text-sm">Tweet not found</p>
  </div>
);

function tweetHeader(tweet: EnrichedTweet) {
  return (
    <div class="flex items-start justify-between">
      <div class="flex items-center gap-2">
        <img
          src={tweet.user.profile_image_url_https}
          alt={tweet.user.name}
          loading="lazy"
          width={38}
          height={38}
          class="rounded-full"
        />
        <div class="flex flex-col">
          <span class="flex items-center gap-1 text-[15px] font-semibold text-primary">
            {tweet.user.name}
            {(tweet.user.verified || tweet.user.is_blue_verified) && (
              <VerifiedBadge className="size-4 text-[#1C9BF1]" />
            )}
          </span>
          <span class="-mt-0.5 text-[13px] text-muted-foreground">
            @{tweet.user.screen_name}
          </span>
        </div>
      </div>
      <a href={tweet.url} target="_blank" rel="noopener noreferrer">
        <SiX className="size-5" />
      </a>
    </div>
  );
}

function tweetBody(tweet: EnrichedTweet) {
  return (
    <p class="mt-3 leading-6 text-primary">
      {tweet.entities.map((entity, idx) => {
        switch (entity.type) {
          case "url":
          case "symbol":
          case "hashtag":
          case "mention":
            return (
              <a
                key={idx}
                href={entity.href}
                target="_blank"
                rel="noopener noreferrer"
                class="text-[#1C9BF1] hover:underline"
              >
                {entity.text}
              </a>
            );
          case "text":
            return (
              <span key={idx} innerHTML={entity.text} />
            );
          default:
            return null;
        }
      })}
    </p>
  );
}

function tweetMedia(tweet: EnrichedTweet) {
  if (!tweet.video && !tweet.photos) return null;

  const videoSource = (() => {
    if (!tweet.video?.variants) return null;
    const getResolution = (url: string): number => {
      const match = url.match(/\/(\d+)x(\d+)\//);
      if (match) return parseInt(match[1]) * parseInt(match[2]);
      return 0;
    };
    const mp4Variants = tweet.video.variants
      .filter((v) => v.type === "video/mp4")
      .sort((a, b) => getResolution(b.src) - getResolution(a.src));
    if (mp4Variants.length > 0) {
      return { src: mp4Variants[0].src, type: "video/mp4" };
    }
    const firstVariant = tweet.video.variants[0];
    return firstVariant
      ? { src: firstVariant.src, type: firstVariant.type }
      : null;
  })();

  return (
    <div class="mt-4">
      {tweet.video && videoSource && (
        <video
          poster={tweet.video.poster}
          autoplay
          loop
          muted
          playsinline
          class="w-full rounded-lg"
        >
          <source src={videoSource.src} type={videoSource.type} />
        </video>
      )}
      {tweet.photos && (
        <div
          class={cn(
            "grid gap-1",
            tweet.photos.length === 1 && "grid-cols-1",
            tweet.photos.length === 2 && "grid-cols-2",
            tweet.photos.length >= 3 && "grid-cols-2",
          )}
        >
          {tweet.photos.map((photo, idx) => (
            <img
              key={photo.url}
              src={photo.url}
              alt={`Photo ${idx + 1}`}
              loading="lazy"
              class={cn(
                "w-full rounded-lg object-cover",
                tweet.photos &&
                  tweet.photos.length === 3 &&
                  idx === 0 &&
                  "row-span-2",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const TweetFooter = defineComponent({
  name: "TweetFooter",
  props: {
    tweet: { type: Object as PropType<EnrichedTweet>, required: true },
    showDate: { type: Boolean, default: true },
    showLikeButton: { type: Boolean, default: true },
    showCopyLink: { type: Boolean, default: true },
    lang: { type: String as PropType<"en" | "zh">, default: "en" },
  },
  setup(props) {
    const isCopied = ref(false);
    let timer: ReturnType<typeof setTimeout> | null = null;
    onBeforeUnmount(() => {
      if (timer) clearTimeout(timer);
    });
    const handleCopyLink = () => {
      navigator.clipboard?.writeText(props.tweet.url).catch(() => {});
      isCopied.value = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        isCopied.value = false;
      }, 1500);
    };
    const showActions = () =>
      props.showLikeButton || props.showCopyLink;
    return () => {
      if (!props.showDate && !showActions()) return null;
      return (
        <>
          {props.showDate && (
            <div class="mt-4">
              <time
                class="text-sm text-muted-foreground"
                datetime={props.tweet.created_at}
              >
                {formatDate(props.tweet.created_at, props.lang)}
              </time>
            </div>
          )}
          {showActions() && (
            <div class="mt-2.5 flex gap-4 border-t border-muted pt-3.5">
              {props.showLikeButton && (
                <a
                  href={`https://x.com/intent/like?tweet_id=${props.tweet.id_str}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-1.5 text-muted-foreground"
                >
                  <svg
                    class="text-pink-600"
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                  >
                    <g fill="currentColor">
                      <path
                        d="M12.164,2c-1.195,.015-2.324,.49-3.164,1.306-.84-.815-1.972-1.291-3.178-1.306-2.53,.015-4.582,2.084-4.572,4.609,0,5.253,5.306,8.429,6.932,9.278,.256,.133,.537,.2,.818,.2s.562-.067,.817-.2c1.626-.848,6.933-4.024,6.933-9.275,.009-2.528-2.042-4.597-4.586-4.612Z"
                        fill="currentColor"
                      />
                    </g>
                  </svg>
                  <span class="text-sm text-medium transition-colors hover:text-pink-600">
                    {formatNumber(props.tweet.favorite_count)}
                  </span>
                </a>
              )}
              {props.showCopyLink && (
                <button
                  onClick={handleCopyLink}
                  class="flex cursor-pointer items-center gap-1.5 text-muted-foreground"
                >
                  {isCopied.value ? (
                    <Check class="size-4 text-emerald-500" />
                  ) : (
                    <Link2 class="size-4" />
                  )}
                  <span class="text-sm text-medium">Copy link</span>
                </button>
              )}
            </div>
          )}
        </>
      );
    };
  },
});

export interface TweetProps {
  id: string;
  className?: string;
  showDate?: boolean;
  showLikeButton?: boolean;
  showCopyLink?: boolean;
  lang?: "en" | "zh";
}

export const Tweet = defineComponent({
  name: "Tweet",
  props: {
    id: { type: String, required: true },
    className: { type: String, default: undefined },
    showDate: { type: Boolean, default: true },
    showLikeButton: { type: Boolean, default: true },
    showCopyLink: { type: Boolean, default: true },
    lang: { type: String as PropType<"en" | "zh">, default: "en" },
  },
  setup(props, { attrs }) {
    const id = computed(() => props.id);
    const { data, isLoading, error } = useTweet(id);
    return () => {
      const className = cn(props.className, attrs.class as string);
      if (isLoading.value) {
        return <TweetSkeleton className={className} />;
      }
      if (error.value || !data.value) {
        return <TweetNotFound className={className} />;
      }
      let enriched: EnrichedTweet;
      try {
        enriched = enrichTweet(data.value);
      } catch {
        return <TweetNotFound className={className} />;
      }
      return (
        <div
          class={cn(
            "w-full max-w-[590px] rounded-xl p-4 dark:border dark:border-muted not-dark:shadow-[0_0_0_1px_rgba(0,0,0,.08),_0px_2px_2px_rgba(0,0,0,.04)]",
            className,
          )}
        >
          {tweetHeader(enriched)}
          {tweetBody(enriched)}
          {tweetMedia(enriched)}
          <TweetFooter
            tweet={enriched}
            showDate={props.showDate}
            showLikeButton={props.showLikeButton}
            showCopyLink={props.showCopyLink}
            lang={props.lang}
          />
        </div>
      );
    };
  },
});
