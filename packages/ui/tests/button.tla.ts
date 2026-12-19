import { rendered } from "./render.js"

type Control = "native" | "link" | "slot" | "childButton"

let control: Control = "native"
let disabled = false
let focused: boolean | null = null
let activated: boolean | null = null

export function render(kind: Control, disable: boolean) {
  control = kind
  disabled = disable
  focused = null
  activated = null
}

function attributes() {
  return rendered[disabled ? "disabled" : "enabled"][control]
}

// Tab from the preceding control into the fixture.
export function tab() {
  const dom = attributes()
  focused = !(dom.button && dom.disabled) && dom.tabIndex >= 0
  activated = null
}

// Browser defaults for these fixtures: anchors follow href and buttons
// activate unless natively disabled. ARIA alone doesn't block either.
export function activate() {
  const dom = attributes()
  activated = dom.button ? !dom.disabled : dom.href
  focused = null
}

// With -continue TLA-ts reports only the first failing invariant per state.
// Check the most recent interaction before the persistent DOM attributes.
export function onlyEnabledControlsActivate() {
  return activated === null || activated === !disabled
}

export function skipsDisabledOnTab() {
  return focused === null || focused === !disabled
}

export function exposesDisabledState() {
  const dom = attributes()
  return (dom.button ? dom.disabled : dom.ariaDisabled) === disabled
}
