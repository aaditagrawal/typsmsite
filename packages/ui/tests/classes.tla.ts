import { cn } from "../src/lib/utils"

let actual = ""
let expected = ""

export function combine(first: boolean, nested: boolean, last: boolean) {
  actual = cn(first && "a", [null, false, { b: nested }], last ? "c" : "")
  expected = [first ? "a" : "", nested ? "b" : "", last ? "c" : ""]
    .filter(Boolean)
    .join(" ")
}

export function preservesClassOrder() {
  return actual === expected
}
