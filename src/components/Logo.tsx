import type { Tile as TileT } from "@/content/site";

/** An organisation's logo on a 56px tile, in its own colours. */
export default function Tile({ tile, size }: { tile: TileT; size?: number }) {
  const cls = tile.bg === "light" ? "tile" : tile.bg === "dark" ? "tile dark" : tile.bg === "ink" ? "tile ink" : "tile full";
  return (
    <span className={cls} style={size ? { width: size, height: size } : undefined} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tile.src} alt="" style={tile.w ? { width: tile.w, height: "auto" } : undefined} />
    </span>
  );
}
