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
