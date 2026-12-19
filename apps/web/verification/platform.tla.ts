import { detectPlatform, type Platform } from "../src/lib/download-platform"

// Explicit examples avoid the checker's default string domain ("", "a", "b").
const profiles = {
  "Linux; Android 14": null,
  "Linux x86_64; Android 12": null,
  "Windows Phone 10.0; Android 6.0": null,
  "Darwin/23.0": null,
  "Darwin/23.0 x86_64": null,
  Linux: null,
  "Linux aarch64": null,
  "Linux armv7l": null,
  "Linux i686": null,
  "Windows NT 10.0": null,
  "Windows NT 10.0; ARM64": null,
  "Windows NT 6.1; Win32; x86": null,
  "Windows NT 10.0; Win64; x64": "windows-x64",
  "Windows NT 10.0; WOW64": "windows-x64",
  "X11; Linux x86_64": "linux-x64",
  "X11; LINUX AMD64": "linux-x64",
  "": null,
} as const

const macTargets = {
  arm: "macos-arm64",
  arm64: "macos-arm64",
  x86: "macos-x64",
  x64: "macos-x64",
  "": null,
  other: null,
} as const

let ua: string | null = null
let expected: Platform | null = null
let actual: Platform | null = null

export function visit(userAgent: keyof typeof profiles) {
  if (ua !== null) return
  ua = userAgent
  expected = profiles[userAgent]
  actual = detectPlatform({ userAgent, platform: "" })
}

export function visitMac(architecture: keyof typeof macTargets) {
  if (ua !== null) return
  ua = "Macintosh"
  expected = macTargets[architecture]
  actual = detectPlatform({
    userAgent: ua,
    platform: "MacIntel",
    userAgentData: { architecture },
  })
}

export function visitArm(
  userAgent:
    | "iPhone; CPU iPhone OS 17 like Mac OS X"
    | "X11; Linux x86_64"
    | "Windows NT 10.0; Win64; x64"
) {
  if (ua !== null) return
  ua = userAgent
  actual = detectPlatform({
    userAgent,
    platform: "",
    userAgentData: { architecture: "arm" },
  })
}

export const onlyCompatibleTargets = () => actual === expected
