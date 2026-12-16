import { ref, watch, type Ref } from "vue";

/**
 * Tweet enrichment adapted from react-tweet's `enrichTweet` (MIT).
 * Keeps the entity layout the Tweet component consumes.
 */

export interface TweetEntity {
  type: "text" | "hashtag" | "mention" | "url" | "symbol" | "media";
  text: string;
  href?: string;
  indices: [number, number];
  screen_name?: string;
  expanded_url?: string;
  display_url?: string;
}

export interface TweetPhoto {
  url: string;
}

export interface TweetVideo {
  poster?: string;
  variants?: { src: string; type: string }[];
}

export interface RawTweet {
  id_str: string;
  text: string;
  created_at: string;
  favorite_count: number;
  conversation_count?: number;
  display_text_range: [number, number];
  user: {
    name: string;
    screen_name: string;
    profile_image_url_https: string;
    verified?: boolean;
    is_blue_verified?: boolean;
  };
  entities?: {
    hashtags?: Array<{ text: string; indices: [number, number] }>;
    urls?: Array<{
      indices: [number, number];
      expanded_url?: string;
      display_url?: string;
    }>;
    user_mentions?: Array<{
      indices: [number, number];
      screen_name: string;
    }>;
    symbols?: Array<{ text: string; indices: [number, number] }>;
    media?: Array<{
      indices: [number, number];
      expanded_url?: string;
      display_url?: string;
    }>;
  };
  photos?: TweetPhoto[];
  video?: TweetVideo;
  quoted_tweet?: RawTweet;
  in_reply_to_screen_name?: string;
}

export interface EnrichedTweet extends Omit<RawTweet, "entities" | "quoted_tweet"> {
  url: string;
  like_url: string;
  reply_url: string;
  in_reply_to_url?: string;
  entities: TweetEntity[];
  user: RawTweet["user"] & { url: string; follow_url: string };
  quoted_tweet?: Omit<RawTweet, "entities"> & { entities?: TweetEntity[] };
}

const getTweetUrl = (tweet: { user: { screen_name: string }; id_str: string }) =>
  `https://x.com/${tweet.user.screen_name}/status/${tweet.id_str}`;
const getUserUrl = (usernameOrTweet: string | { user: { screen_name: string } }) =>
  `https://x.com/${typeof usernameOrTweet === "string" ? usernameOrTweet : usernameOrTweet.user.screen_name}`;
const getLikeUrl = (tweet: { id_str: string }) =>
  `https://x.com/intent/like?tweet_id=${tweet.id_str}`;
const getReplyUrl = (tweet: { id_str: string }) =>
  `https://x.com/intent/tweet?in_reply_to=${tweet.id_str}`;
const getFollowUrl = (tweet: { user: { screen_name: string } }) =>
  `https://x.com/intent/follow?screen_name=${tweet.user.screen_name}`;
const getHashtagUrl = (hashtag: { text: string }) =>
  `https://x.com/hashtag/${hashtag.text}`;
const getSymbolUrl = (symbol: { text: string }) =>
  `https://x.com/search?q=%24${symbol.text}`;
const getInReplyToUrl = (tweet: {
  in_reply_to_screen_name?: string;
  in_reply_to_status_id_str?: string;
}) =>
  `https://x.com/${tweet.in_reply_to_screen_name}/status/${tweet.in_reply_to_status_id_str}`;

function addEntities(
  result: TweetEntity[],
  type: TweetEntity["type"],
  entities: Array<Record<string, unknown>>,
) {
  for (const entity of entities) {
    const entityIndices = entity.indices as [number, number];
    for (const [i, item] of result.entries()) {
      if (
        item.indices[0] > entityIndices[0] ||
        item.indices[1] < entityIndices[1]
      ) {
        continue;
      }
      const items: TweetEntity[] = [
        { ...(entity as object), type, indices: entityIndices, text: "" } as TweetEntity,
      ];
      if (item.indices[0] < entityIndices[0]) {
        items.unshift({
          indices: [item.indices[0], entityIndices[0]],
          type: "text",
          text: "",
        });
      }
      if (item.indices[1] > entityIndices[1]) {
        items.push({
          indices: [entityIndices[1], item.indices[1]],
          type: "text",
          text: "",
        });
      }
      result.splice(i, 1, ...items);
      break;
    }
  }
}

function getEntities(tweet: RawTweet): TweetEntity[] {
  const textMap = Array.from(tweet.text);
  const range: [number, number] = [
    tweet.display_text_range[0],
    tweet.display_text_range[1],
  ];
  const entities = tweet.entities ?? {};
  const result: TweetEntity[] = [{ indices: range, type: "text", text: "" }];
  addEntities(result, "hashtag", (entities.hashtags ?? []) as unknown as Array<Record<string, unknown>>);
  addEntities(result, "mention", (entities.user_mentions ?? []) as unknown as Array<Record<string, unknown>>);
  addEntities(result, "url", (entities.urls ?? []) as unknown as Array<Record<string, unknown>>);
  addEntities(result, "symbol", (entities.symbols ?? []) as unknown as Array<Record<string, unknown>>);
  if (entities.media) {
    addEntities(result, "media", entities.media as unknown as Array<Record<string, unknown>>);
  }

  // fixRange: media at the end of a tweet shortens the displayed text range.
  const media = entities.media;
  if (media && media[0] && media[0].indices[0] < range[1]) {
    range[1] = media[0].indices[0];
    const last = result[result.length - 1];
    if (last && last.indices[1] > range[1]) last.indices[1] = range[1];
  } else {
    const lastEntity = result[result.length - 1];
    if (lastEntity && lastEntity.indices[1] > range[1]) {
      lastEntity.indices[1] = range[1];
    }
  }
  // Keep the first text entity's range in sync too.
  const first = result.find((e) => e.type === "text" && e.indices[0] === range[0]);
  if (first && first.indices[1] > range[1]) first.indices[1] = range[1];

  return result
    .map((entity) => {
      const text = textMap.slice(entity.indices[0], entity.indices[1]).join("");
      switch (entity.type) {
        case "hashtag":
          return { ...entity, href: getHashtagUrl(entity), text };
        case "mention":
          return {
            ...entity,
            href: getUserUrl(String(entity.screen_name ?? "")),
            text,
          };
        case "url":
        case "media":
          return { ...entity, href: entity.expanded_url, text: entity.display_url ?? "" };
        case "symbol":
          return { ...entity, href: getSymbolUrl(entity), text };
        default:
          return { ...entity, text };
      }
    })
    .filter((entity) => entity.text.length > 0);
}

export function enrichTweet(tweet: RawTweet): EnrichedTweet {
  const baseEntities = tweet.entities ?? {};
  const normalized: RawTweet = {
    ...tweet,
    display_text_range: [...tweet.display_text_range] as [number, number],
    entities: {
      hashtags: baseEntities.hashtags ?? [],
      urls: baseEntities.urls ?? [],
      user_mentions: baseEntities.user_mentions ?? [],
      symbols: baseEntities.symbols ?? [],
      ...(baseEntities.media ? { media: baseEntities.media } : {}),
    },
  };
  return {
    ...normalized,
    url: getTweetUrl(normalized),
    user: {
      ...normalized.user,
      url: getUserUrl(normalized),
      follow_url: getFollowUrl(normalized),
    },
    like_url: getLikeUrl(normalized),
    reply_url: getReplyUrl(normalized),
    in_reply_to_url: normalized.in_reply_to_screen_name
      ? getInReplyToUrl(normalized)
      : undefined,
    entities: getEntities(normalized),
    quoted_tweet: normalized.quoted_tweet
      ? {
          ...normalized.quoted_tweet,
          url: getTweetUrl(normalized.quoted_tweet),
          entities: getEntities(normalized.quoted_tweet),
        }
      : undefined,
  } as EnrichedTweet;
}

const TWEET_API_HOST = "https://react-tweet.vercel.app";

/** Fetches a tweet from the public react-tweet API. */
export function useTweet(id: Ref<string> | string) {
  const data = ref<RawTweet | null>(null);
  const isLoading = ref(true);
  const error = ref(false);
  let token = 0;

  watch(
    () => (typeof id === "string" ? id : id.value),
    async (tweetId) => {
      const current = ++token;
      isLoading.value = true;
      error.value = false;
      try {
        const res = await fetch(`${TWEET_API_HOST}/api/tweet/${tweetId}`);
        const json = (await res.json()) as { data?: RawTweet };
        if (current !== token) return;
        if (res.ok) {
          data.value = json.data ?? null;
          error.value = !data.value;
        } else {
          data.value = null;
          error.value = true;
        }
      } catch {
        if (current !== token) return;
        data.value = null;
        error.value = true;
      } finally {
        if (current === token) isLoading.value = false;
      }
    },
    { immediate: true },
  );

  return { data, isLoading, error };
}
