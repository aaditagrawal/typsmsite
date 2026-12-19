import type { Platform } from "../src/lib/download-platform"
import { getDownload, selectRelease } from "../src/lib/download-release"

const stable = {
  tag_name: "v0.1.11",
  prerelease: false,
  draft: false,
  assets: [
    { name: "typsmthng-windows-x64.exe", browser_download_url: "windows-x64" },
    {
      name: "typsmthng-0.1.11-linux-x64.AppImage",
      browser_download_url: "linux-x64",
    },
    {
      name: "typsmthng-0.1.11-macos-arm64.dmg",
      browser_download_url: "macos-arm64",
    },
    {
      name: "typsmthng-0.1.11-macos-x64.dmg",
      browser_download_url: "macos-x64",
    },
  ],
}
const preview = {
  ...stable,
  tag_name: "v0.1.12-fedora.1",
  prerelease: true,
  assets: [],
}
const responses = {
  stable: [stable, { ...stable, tag_name: "v0.1.10" }],
  previewFirst: [preview, stable],
  draftFirst: [{ ...stable, draft: true, tag_name: "draft" }, stable],
  previewOnly: [preview],
  missing: [{ ...stable, assets: [] }],
  empty: [],
  error: [],
}

const labels = {
  "windows-x64": "Download for Windows",
  "linux-x64": "Download for Linux",
  "macos-arm64": "Download for macOS",
  "macos-x64": "Download for macOS Intel",
}

// One hydrated button. Selection may change before or after fetch settles.
let platform: Platform | null = null
let open = false
let response: keyof typeof responses | null = null

export function togglePicker() {
  open = !open
}

export function choose(target: Platform) {
  if (!open) return
  platform = target
  open = false
}

export function settle(result: keyof typeof responses) {
  if (response !== null) return
  response = result
}

export function linkMatchesSelection() {
  if (response === null) return !getDownload(null, platform).url
  const release =
    response === "error" ? null : selectRelease(responses[response])
  const { url, label, version } = getDownload(release, platform)
  if (
    platform &&
    (response === "stable" ||
      response === "previewFirst" ||
      response === "draftFirst")
  ) {
    return (
      url === platform && version === "v0.1.11" && label === labels[platform]
    )
  }
  return !url && !version && label === "Download Desktop"
}
