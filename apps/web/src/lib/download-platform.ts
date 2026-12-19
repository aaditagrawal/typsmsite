export type Platform = "macos-arm64" | "macos-x64" | "linux-x64" | "windows-x64"

export interface PlatformInfo {
  label: string
  shortLabel: string
  match: (name: string) => boolean
}

export const PLATFORMS: Record<Platform, PlatformInfo> = {
  "macos-arm64": {
    label: "macOS (Apple Silicon)",
    shortLabel: "macOS",
    match: (name) => name.includes("macos-arm64") && name.endsWith(".dmg"),
  },
  "macos-x64": {
    label: "macOS (Intel)",
    shortLabel: "macOS Intel",
    match: (name) => name.includes("macos-x64") && name.endsWith(".dmg"),
  },
  "linux-x64": {
    label: "Linux (x64)",
    shortLabel: "Linux",
    match: (name) => /(?:^|-)linux-x64\.AppImage$/i.test(name),
  },
  "windows-x64": {
    label: "Windows (x64)",
    shortLabel: "Windows",
    match: (name) =>
      /(?:^|-)win(?:dows)?-x64(?:-\d+(?:\.\d+)*)?\.(?:exe|zip)$/i.test(name),
  },
}

/** Only suggest a desktop installer when the OS and CPU are identifiable. */
export function detectPlatform(
  navigatorInfo: {
    userAgent: string
    platform: string
    userAgentData?: { architecture?: string }
  } | null = typeof navigator === "undefined" ? null : navigator
): Platform | null {
  if (!navigatorInfo) return null
  const { userAgent, platform, userAgentData } = navigatorInfo
  if (/android|windows phone|iphone|ipad|ipod/i.test(userAgent)) return null

  const architecture = userAgentData?.architecture
  if (/macintosh/i.test(userAgent) || /^mac/i.test(platform)) {
    if (architecture === "arm" || architecture === "arm64") return "macos-arm64"
    if (architecture === "x86" || architecture === "x64") return "macos-x64"
    return null
  }

  if (architecture && architecture !== "x86" && architecture !== "x64")
    return null
  if (!/\b(?:x86_64|amd64|win64|wow64|x64)\b/i.test(userAgent)) return null
  if (/\bwindows\b/i.test(userAgent)) return "windows-x64"
  if (/\blinux\b/i.test(userAgent)) return "linux-x64"
  return null
}
