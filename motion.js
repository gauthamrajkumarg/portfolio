const diagram = document.querySelector(".diagram");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (diagram && !reducedMotion.matches && typeof diagram.animate === "function") {
  diagram.querySelectorAll(".diagram-node").forEach((node, index) => {
    node.animate(
      [{ opacity: 0.45, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 480, delay: index * 120, easing: "ease-out", fill: "backwards" }
    );
  });
}

const glow = document.querySelector(".pointer-glow");
const canTrackPointer = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

if (glow) {
  let frame = null;
  let x = 0;
  let y = 0;

  function hideGlow() {
    glow.classList.remove("is-active");
    if (frame !== null) {
      window.cancelAnimationFrame(frame);
      frame = null;
    }
  }

  const moveEvent = "PointerEvent" in window ? "pointermove" : "mousemove";
  window.addEventListener(moveEvent, (event) => {
    if (!canTrackPointer.matches || (event.pointerType && event.pointerType !== "mouse")) return;

    x = event.clientX;
    y = event.clientY;
    if (frame !== null) return;

    frame = window.requestAnimationFrame(() => {
      glow.style.setProperty("--glow-x", x + "px");
      glow.style.setProperty("--glow-y", y + "px");
      glow.classList.add("is-active");
      frame = null;
    });
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", hideGlow);
  window.addEventListener("blur", hideGlow);
  if (typeof canTrackPointer.addEventListener === "function") {
    canTrackPointer.addEventListener("change", hideGlow);
  } else if (typeof canTrackPointer.addListener === "function") {
    canTrackPointer.addListener(hideGlow);
  }
}
