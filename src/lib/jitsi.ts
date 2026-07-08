import { nanoid } from "nanoid";

/** Generates a long, unguessable Jitsi Meet room slug. The slug is never
 * exposed on any public page or API response — only emailed directly to the
 * patient and doctor once an appointment is approved. */
export function generateJitsiRoom() {
  const roomId = `dr-muzammil-sarab-${nanoid(24)}`;
  return {
    roomId,
    link: `https://meet.jit.si/${roomId}`,
  };
}
