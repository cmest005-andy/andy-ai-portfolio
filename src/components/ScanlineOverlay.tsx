/**
 * ScanlineOverlay
 * ----------------
 * Pure presentational component that adds a subtle CRT-style scanline
 * effect via a repeating CSS gradient. Deliberately kept independent
 * from TronGridBackground so it can be included or omitted per page
 * without any coupling between the two visual effects.
 *
 * The opacity is intentionally very low so it never compromises text
 * legibility — it is a texture accent, not a dominant visual element.
 */
export default function ScanlineOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.06]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)",
      }}
    />
  );
}
