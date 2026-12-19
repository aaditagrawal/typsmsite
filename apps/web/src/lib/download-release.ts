import { PLATFORMS, type Platform } from "./download-platform"

export interface ReleaseInfo {
  tag_name: string
  prerelease: boolean
  draft: boolean
  assets: { name: string; browser_download_url: string }[]
}

export function selectRelease(releases: ReleaseInfo[]) {
  return (
    releases.find((release) => !release.draft && !release.prerelease) ?? null
  )
}

export function getDownload(
  release: ReleaseInfo | null,
  platform: Platform | null
) {
  if (release && platform) {
    const { match, shortLabel } = PLATFORMS[platform]
    const asset = release.assets.find(({ name }) => match(name))
    if (asset) {
      return {
        url: asset.browser_download_url,
        label: `Download for ${shortLabel}`,
        version: release.tag_name,
      }
    }
  }
  return { url: null, label: "Download Desktop", version: null }
}
