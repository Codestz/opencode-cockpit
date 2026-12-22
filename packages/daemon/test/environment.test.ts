import { describe, expect, test } from "bun:test"
import { ShellModule } from "../src/modules/shell/module.ts"

describe("shell environment", () => {
  test("does not pass BUN_BE_BUN to spawned shells", () => {
    // The client starts the daemon with BUN_BE_BUN=1 (client/src/daemon/spawn.ts); the
    // daemon's own env carries it, and a shell must not: with it, a nested `opencode` — a
    // Bun single-file executable — answers as bare Bun CLI (`--version` prints the Bun version).
    const module = new ShellModule({ baseEnv: { BUN_BE_BUN: "1", PATH: "/usr/bin" } })
    expect(module.environment(undefined)).not.toHaveProperty("BUN_BE_BUN")
  })

  test("keeps the rest of the base environment and the caller's extras", () => {
    const module = new ShellModule({ baseEnv: { BUN_BE_BUN: "1", PATH: "/usr/bin" } })
    expect(module.environment({ FOO: "bar" })).toMatchObject({
      PATH: "/usr/bin",
      FOO: "bar",
      TERM: "xterm-256color",
    })
  })
})
