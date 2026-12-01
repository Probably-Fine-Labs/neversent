import { CENTERED, type Message, type Project } from "./types";

const DAY = 24 * 60;
export const wrapMinutes = (m: number) => ((Math.round(m) % DAY) + DAY) % DAY;

/** "13:32", or "1:32 pm" when hour12 is on. */
export function formatTime(minutes: number, hour12: boolean, suffix = true) {
  const t = wrapMinutes(minutes);
  const h = Math.floor(t / 60);
  const mm = String(t % 60).padStart(2, "0");
  if (!hour12) return `${String(h).padStart(2, "0")}:${mm}`;
  return `${h % 12 || 12}:${mm}${suffix ? (h < 12 ? " am" : " pm") : ""}`;
}

/** Value for <input type="time">. */
export const toInput = (minutes: number) => formatTime(minutes, false);

export function fromInput(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})/.exec(value);
  return match ? wrapMinutes(Number(match[1]) * 60 + Number(match[2])) : null;
}

/**
 * Works out the time shown on every message.
 *
 * A stack of messages shares one minute, then the clock moves on by `step`.
 * Setting a time by hand starts a new stack there, so everything after it follows.
 * Date chips and other centred rows don't count towards a stack.
 */
export function resolveTimes(messages: Message[], timing: Project["timing"]): Map<string, number> {
  const times = new Map<string, number>();
  let current = timing.start;
  let used = 0;
  let stackIndex = 0;
  const stackSize = () => (timing.stack > 0 ? timing.stack : stackIndex % 2 === 0 ? 3 : 4);

  for (const message of messages) {
    if (CENTERED.has(message.type)) continue;
    if (message.time !== undefined) {
      current = message.time;
      used = 0;
      stackIndex = 0;
    } else if (used >= stackSize()) {
      current = wrapMinutes(current + timing.step);
      used = 0;
      stackIndex += 1;
    }
    used += 1;
    times.set(message.id, current);
  }
  return times;
}

/** Phone clock: either set by hand or matched to the newest message. */
export function resolveClock(project: Project, times: Map<string, number>) {
  if (!project.status.clockAuto) return project.status.clock;
  let last = project.timing.start;
  for (const t of times.values()) last = t;
  return last;
}
