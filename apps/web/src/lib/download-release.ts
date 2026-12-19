import { PLATFORMS, type Platform } from "./download-platform"

export interface ReleaseInfo {
  tag_name: string
  prerelease: boolean
  draft: boolean
  assets: { name: string; browser_download_url: string }[]
}

export function selectRelease(releases: ReleaseInfo[]) {
  return releases.length > 0 ? releases[0] : null
}

export function getDownload(
  release: ReleaseInfo | null,
  platform: Platform | null
) {
  const url =
    release && platform
      ? release.assets.find((a) => PLATFORMS[platform].match(a.name))
          ?.browser_download_url
      : null

  return {
    url,
    label: platform
      ? `Download for ${PLATFORMS[platform].shortLabel}`
      : "Download Desktop",
    version: release?.tag_name,
  }
}
