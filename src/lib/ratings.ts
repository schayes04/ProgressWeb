// The App Store rating shown next to the download badge, one per storefront.
// Each build asks Apple's public lookup API for the current numbers and falls
// back to the snapshot in src/data/app-store-ratings.json for any storefront it
// can't reach, so a network problem never fails the build. Set RATINGS_OFFLINE=1
// to skip the lookup. The page shows the average only, never the number of
// ratings (by decision); the count just decides whether the average is shown.

import snapshot from '../data/app-store-ratings.json';
import { APP_STORE_ID, LOCALES } from '../i18n/locales';

export interface StoreRating { average: number; count: number }

/** A storefront's rating is shown only when it's at least this high... */
const MIN_AVERAGE = 4.5;
/** ...from at least this many ratings, so a handful of reviews can't swing it. */
const MIN_COUNT = 10;
const TIMEOUT_MS = 5000;

const SNAPSHOT: Record<string, StoreRating | undefined> = snapshot.ratings;

const lookup = async (storefront: string): Promise<StoreRating | undefined> => {
  try {
    const url = `https://itunes.apple.com/lookup?id=${APP_STORE_ID}&country=${storefront}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) return undefined;
    const app = (await response.json())?.results?.[0];
    const { averageUserRating: average, userRatingCount: count } = app ?? {};
    return typeof average === 'number' && typeof count === 'number' ? { average, count } : undefined;
  } catch {
    return undefined;
  }
};

let all: Promise<Map<string, StoreRating | undefined>> | undefined;

// Every storefront at once on first use, so the build waits for one timeout at most.
const loadAll = () => {
  all ??= (async () => {
    const offline = Boolean(globalThis.process?.env?.RATINGS_OFFLINE);
    const storefronts = [...new Set(LOCALES.map((l) => l.storefront))];
    const live = await Promise.all(storefronts.map((s) => (offline ? undefined : lookup(s))));
    return new Map(storefronts.map((s, i) => [s, live[i] ?? SNAPSHOT[s]]));
  })();
  return all;
};

/** The storefront's rating, or undefined when it's too low or from too few ratings to show. */
export const storeRating = async (storefront: string): Promise<StoreRating | undefined> => {
  const rating = (await loadAll()).get(storefront);
  return rating && rating.average >= MIN_AVERAGE && rating.count >= MIN_COUNT ? rating : undefined;
};
