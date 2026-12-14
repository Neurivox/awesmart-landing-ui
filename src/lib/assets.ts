/**
 * Sites served from a sub-path (e.g. GitHub Pages project sites: user.github.io/repo) need every
 * absolute asset URL prefixed. Next prefixes <Link> and its own assets automatically, but not plain
 * <img src="/…"> — use asset() for those. Empty at the domain root and in local dev.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE_PATH}${path}`;
