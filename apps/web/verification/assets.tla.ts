import { PLATFORMS, type Platform } from "../src/lib/download-platform"

const targets = {
  "typsmthng-0.1.11-linux-x64.AppImage": "linux-x64",
  "typsmthng-0.1.11-macos-arm64.dmg": "macos-arm64",
  "typsmthng-0.1.11-macos-x64.dmg": "macos-x64",
  "typsmthng-windows-x64.exe": "windows-x64",
  "typsmthng-windows-x64-0.1.8.zip": "windows-x64",
  "typsmthng-win-x64-0.1.7.zip": "windows-x64",
  "typsmthng-0.1.11-linux-x64.AppImage.sha256": null,
  "typsmthng-windows-x64.exe.sig": null,
  "typsmthng-win-x64-0.1.7.zip.sha256": null,
  "typsmthng-darwin-x64.zip": null,
  "typsmthng-0.1.11-macos-arm64.dmg.sig": null,
  "typsmthng-0.1.11-macos-x64.dmg.sha256": null,
  SHA256SUMS: null,
} as const

let asset: keyof typeof targets | null = null
let platform: Platform | null = null
let matches = false

export function offer(name: keyof typeof targets, selected: Platform) {
  if (asset !== null) return
  asset = name
  platform = selected
  matches = PLATFORMS[selected].match(name)
}

export const onlyIntendedInstaller = () =>
  asset === null || matches === (targets[asset] === platform)
