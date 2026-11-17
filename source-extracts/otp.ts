// Reconstructed from the readable otp.ts panel in the supplied video.
// `slot` and `i` are supplied by the surrounding component.
export async function revealVerifiedSlot(slot: HTMLElement, i: number) {
  // half a turn up to edge-on…
  const up = slot.animate(
    [
      { transform: "perspective(500px) rotateX(0deg)" },
      { transform: "perspective(500px) rotateX(90deg)" },
    ],
    { duration: 210, delay: i * 130, easing: "cubic-bezier(.22,1,.36,1)" }
  );

  // swap while it can't be seen
  // and land the other half mint
  await up.finished;
  slot.classList.add("is-ok");
  await slot.animate(
    [
      { transform: "perspective(500px) rotateX(-90deg)" },
      { transform: "perspective(500px) rotateX(0deg)" },
    ],
    { duration: 460, easing: "cubic-bezier(.22,1,.36,1)" }
  ).finished;
}
