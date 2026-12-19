import { mock } from "bun:test"
import { props } from "@stylexjs/stylex"
import { renderToStaticMarkup } from "react-dom/server"

// Bun doesn't run the StyleX Babel transform. Give each declaration its key
// as a class, so the real stylex.props and clsx still exercise both lookups.
mock.module("@stylexjs/stylex", () => ({
  props,
  create: (declarations) =>
    Object.fromEntries(
      Object.keys(declarations).map((key) => [key, { $$css: true, [key]: key }])
    ),
}))
export const { Button, buttonVariants } =
  await import("../src/components/button")

function observe(element) {
  const html = renderToStaticMarkup(element)
  const button = html.startsWith("<button ")
  const href = html.includes(" href=")
  return {
    button,
    disabled: html.includes(' disabled=""'),
    ariaDisabled: html.includes(' aria-disabled="true"'),
    href,
    tabIndex: Number(
      html.match(/ tabindex="(-?\d+)"/i)?.[1] ?? (button || href ? 0 : -1)
    ),
  }
}

function controls(disabled) {
  return {
    native: observe(<Button disabled={disabled}>Next</Button>),
    link: observe(
      <Button asChild disabled={disabled}>
        <a href="#next">Next</a>
      </Button>
    ),
    slot: observe(
      <Button asChild disabled={disabled}>
        <button>Next</button>
      </Button>
    ),
    childButton: observe(
      <Button asChild disabled={disabled}>
        <button disabled={false}>Next</button>
      </Button>
    ),
  }
}

export const rendered = { enabled: controls(false), disabled: controls(true) }

function choices(values, render) {
  return Object.fromEntries(
    [undefined, null, ...values].map((value) => [String(value), render(value)])
  )
}

export const appearances = choices(
  ["default", "outline", "secondary", "ghost", "destructive", "link"],
  (variant) =>
    choices(
      ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
      (size) => {
        const options = { variant, size, className: "extra" }
        return {
          classes: buttonVariants(options),
          html: renderToStaticMarkup(<Button {...options} />),
        }
      }
    )
)

// Freeze only the DOM observations for TLA-ts, which can't load JSX + CSS.
if (import.meta.main) {
  await Bun.write(
    "dist/render.js",
    `export const rendered = ${JSON.stringify(rendered)}\n` +
      `export const appearances = ${JSON.stringify(appearances)}`
  )
  await Bun.write("dist/button.tla.ts", Bun.file("tests/button.tla.ts"))
  await Bun.write("dist/variants.tla.ts", Bun.file("tests/variants.tla.ts"))
}
