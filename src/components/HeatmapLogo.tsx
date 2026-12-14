import { Heatmap } from "@paper-design/shaders-react";

// Heat drifts slowly through the mark; the ramp stays grey so the logo reads matte.
export function HeatmapLogo({ height = 40 }: { height?: number }) {
  const width = Math.round(height * (172 / 94));
  return (
    <span className="heatmap-logo" aria-hidden="true" style={{ width, height }}>
      <Heatmap width={width} height={height} image="/logo.svg" colors={["#0b3b36", "#0d9488", "#2dd4bf", "#ccfbf1"]} colorBack="#00000000" contour={.5} angle={0} noise={0} innerGlow={.3} outerGlow={0} speed={.6} scale={1.1} />
    </span>
  );
}
