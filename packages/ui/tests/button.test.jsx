import { expect, test } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { Button, buttonVariants } from "./render"

test("a disabled link has no destination and stays out of the tab order", () => {
  const html = renderToStaticMarkup(
    <Button asChild disabled>
      <a href="#next" tabIndex={0} aria-disabled={false}>
        Next
      </a>
    </Button>
  )
  expect(html).not.toContain(" href=")
  expect(html).toContain('role="link"')
  expect(html).toContain('aria-disabled="true"')
  expect(html).toMatch(/tabindex="-1"/i)
})

test("a child cannot re-enable a disabled button", () => {
  const html = renderToStaticMarkup(
    <Button asChild disabled>
      <button disabled={false}>Next</button>
    </Button>
  )
  expect(html).toContain(' disabled=""')
})

test("an enabled link keeps its destination and child classes", () => {
  const html = renderToStaticMarkup(
    <Button asChild className="outer">
      <a href="#next" className="inner">
        Next
      </a>
    </Button>
  )
  expect(html).toContain('href="#next"')
  expect(html).toContain('outer inner"')
  expect(html).not.toContain("disabled")
})

test("the class builder accepts both class aliases in order", () => {
  const classes = buttonVariants({
    class: ["one", false],
    className: { two: true },
  })
  expect(classes).toEndWith(" one two")
})
