import { onBeforeUnmount, watch } from 'vue'
import { useIsSlideActive, useNav } from '@slidev/client'

export interface Timeline {
  /** Resolves after `ms`, or rejects if the slide was left meanwhile. */
  wait: (ms: number) => Promise<void>
}

class Aborted extends Error {}

/**
 * Run a scripted animation each time the slide becomes active.
 *
 * - `reset` puts the scene back to its start state (called on every enter)
 * - `play` drives the scene; it is cancelled when the slide is left
 * - `finish` jumps to the end state (used for PDF export / print mode)
 */
export function useTimeline(opts: {
  reset: () => void
  play: (t: Timeline) => Promise<void>
  finish: () => void
}) {
  const active = useIsSlideActive()
  const nav = useNav()
  let token = 0
  const timers = new Set<ReturnType<typeof setTimeout>>()

  function clear() {
    token++
    timers.forEach(clearTimeout)
    timers.clear()
  }

  async function start() {
    clear()
    const mine = token
    opts.reset()
    const t: Timeline = {
      wait: ms =>
        new Promise((resolve, reject) => {
          if (mine !== token) return reject(new Aborted())
          const id = setTimeout(() => {
            timers.delete(id)
            mine === token ? resolve() : reject(new Aborted())
          }, ms)
          timers.add(id)
        }),
    }
    try {
      await opts.play(t)
    }
    catch (e) {
      if (!(e instanceof Aborted)) throw e
    }
  }

  if (nav.isPrintMode.value) {
    opts.finish()
    return { replay: () => {} }
  }

  watch(
    active,
    (isActive) => {
      if (isActive) start()
      else clear()
    },
    { immediate: true },
  )

  onBeforeUnmount(clear)

  return { replay: start }
}

/** Type `text` into a ref-like setter, character by character. */
export async function typeInto(t: Timeline, set: (v: string) => void, text: string, cps = 22) {
  for (let i = 1; i <= text.length; i++) {
    set(text.slice(0, i))
    await t.wait(1000 / cps + (Math.random() * 30 - 10))
  }
}
