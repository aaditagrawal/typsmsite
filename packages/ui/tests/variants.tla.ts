import { appearances } from "./render.js"

type Variant = keyof typeof appearances & string
type Size = keyof typeof appearances.default & string

let variant: Variant = "undefined"
let size: Size = "undefined"

export function select(nextVariant: Variant, nextSize: Size) {
  variant = nextVariant
  size = nextSize
}

function matches(key: string, value: string) {
  const { html, classes } = appearances[variant][size]
  if (value === "null") {
    return (
      !html.includes(`data-${key}=`) &&
      !classes.includes(`ui-button-${key}-`) &&
      !classes.includes(`${key}_`)
    )
  }
  const name = value === "undefined" ? "default" : value
  return (
    html.includes(`data-${key}="${name}"`) &&
    classes.split(" ").includes(`${key}_${name}`) &&
    classes.split(" ").includes(`ui-button-${key}-${name}`)
  )
}

export function classesMatchProps() {
  const { html, classes } = appearances[variant][size]
  return (
    html.includes(`class="${classes}"`) &&
    classes.includes("ui-button-base") &&
    classes.endsWith(" extra") &&
    matches("variant", variant) &&
    matches("size", size)
  )
}
