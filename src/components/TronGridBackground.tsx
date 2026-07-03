/**
 * TronGridBackground
 * -------------------
 * Pure presentational component that paints a subtle, perspective
 * grid-line pattern reminiscent of Tron's grid floor, built entirely
 * from CSS gradients (no images). It renders as a fixed, full-viewport,
 * pointer-events-none layer so it never interferes with page content
 * or interaction, and can be dropped into any layout/page without
 * carrying any business logic.
 *
 * Kept intentionally independent of ScanlineOverlay so either effect
 * can be toggled per page without coupling the two together.
 */
export default function TronGridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-arcade-bg"
    >
      {/* Radial glow to fake a light source near the horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(6,229,245,0.12), transparent 70%)",
        }}
      />

      {/* Perspective grid floor: two repeating linear gradients skewed via
          a perspective transform to simulate depth toward a horizon line. */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,229,245,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(6,229,245,0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          transform: "perspective(300px) rotateX(60deg)",
          transformOrigin: "bottom",
        }}
      />

      {/* Faint magenta grid on the upper half for a two-tone synthwave feel */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(247,51,197,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(247,51,197,0.25) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
