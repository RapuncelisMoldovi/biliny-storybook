import { useState, type CSSProperties } from "react";
import { HEX_ART } from "../../assets/map";
import { Button } from "../../components/button/button";
import { CarvedFrame } from "../../components/carved-frame/carved-frame";
import { MapLegend } from "../../components/map-legend/map-legend";
import { HEX, MapNode } from "../../components/map-node/map-node";
import { MapRoute, type MapRouteEnds } from "../../components/map-route/map-route";
import { MapList, mapNodeState, type MapPlace } from "../map-list/map-list";
import "./map-field.css";

/** Zoom of the field: the canvas keeps its size and the field scales inside it. */
export const MAP_ZOOM = Object.freeze({ min: 1, max: 1.8, step: 0.4 });
/** Quiet margin of the field inside the canvas. */
export const MAP_PAD = 16;
/** Below this part of its own size the field is too small to read: the frame shows the list. */
export const MAP_FIT_MIN = 0.9;
/** Content width of the map column on the 1440 layout: six of twelve columns, inside the carved frame. */
export const MAP_FRAME = Object.freeze({ width: 666 });

/**
 * The field, top row first, as on the owner's sketch: six rows of six cells. A cell is
 * the id of a place or of a terrain picture; a trailing tilde mirrors the picture, so
 * two neighbours never show the same tree twice.
 */
export const MAP_FIELD = [
  ["hills_a", "forest_a", "hills_a~", "forest_b", "hills_a", "kurgan"],
  ["forest_b", "logovo", "forest_b", "forest_a", "tropa", "kladbishe"],
  ["forest_a", "ruin_a", "road_b", "bor", "chasovnya", "water_a"],
  ["travy", "field_b", "road_a", "field_a", "road_a~", "water_b"],
  ["road_b", "ves", "field_b", "forest_b", "brod", "water_a"],
  ["ostrog", "pole", "field_a~", "field_b~", "melnica", "water_b"],
] as const;

/** Top-left corner of a cell, in stage pixels. Every even row (from the top) sits half a pitch right. */
export function cellOrigin(col: number, row: number) {
  return {
    left: MAP_PAD + col * HEX.pitchX + (row % 2 === 0 ? HEX.pitchX / 2 : 0),
    top: MAP_PAD + row * HEX.pitchY,
  };
}

/** The field in its own size. */
export const MAP_STAGE = Object.freeze({
  w: MAP_PAD * 2 + (MAP_FIELD[0].length - 1) * HEX.pitchX + HEX.pitchX / 2 + HEX.w,
  h: MAP_PAD * 2 + (MAP_FIELD.length - 1) * HEX.pitchY + HEX.h,
});

/** How much of its own size the field keeps in a frame of the given content width. */
export const mapFit = (width: number) => Math.min(1, width / MAP_STAGE.w);

/** The frame of a column: the field while it keeps enough of its size, the list below that. */
export function mapFrameMode(width: number): "hex" | "list" {
  return mapFit(width) < MAP_FIT_MIN ? "list" : "hex";
}

export type MapFieldProps = {
  /** The destinations of the field. Each one stands on the cell its `col` and `row` name. */
  places: readonly MapPlace[];
  /** Where the hero stands. The mark of this cell never moves with the selection. */
  origin: string;
  defaultSelected?: string;
  /** The wide view, as after «На всю ширину»: the frame fills its row and shows the bar. */
  defaultExpanded?: boolean;
  /** Content width of the frame's column, as the screen measured it. Default: the 1440 map column. */
  width?: number;
};

const clampZoom = (zoom: number) =>
  Math.max(MAP_ZOOM.min, Math.min(MAP_ZOOM.max, Math.round(zoom * 10) / 10));

const artStyle = (art: string, origin: { left: number; top: number }) =>
  ({ ...origin, backgroundImage: `url("${art}")` }) as CSSProperties;

/** The badge of a place, as the destination card and the wide bar word it. */
function badgeOf(place: MapPlace, origin: string): string {
  if (place.id === origin) return "◈ Текущая точка";
  if (place.status === "available") return "◆ Доступна для вылазки";
  return place.reason ?? "";
}

/**
 * The middle column of the Заречье map: a flat field of pointy-top cells, one picture
 * per cell, with the zoom tools, the wide bar and the legend. Selecting a cell moves
 * the selection only; the one action of a place lives on the destination card and on
 * the wide bar. Mist, ravens and the weather are the screen's ambient layer, not this.
 */
export function MapField({
  places,
  origin,
  defaultSelected = "ves",
  defaultExpanded = false,
  width = MAP_FRAME.width,
}: MapFieldProps) {
  const [selected, setSelected] = useState(defaultSelected);
  const [zoom, setZoom] = useState<number>(MAP_ZOOM.min);
  const [expanded, setExpanded] = useState(defaultExpanded);

  const mode = mapFrameMode(width);
  const fit = mapFit(width);
  const scale = fit * zoom;

  const ids = new Set<string>(places.map((place) => place.id));
  const ordered: MapPlace[] = [...places].sort((a, b) => a.row - b.row || a.col - b.col);
  const [first] = places;
  if (!first) throw new Error("MapField needs at least one place: the hero has to stand somewhere.");
  const home = places.find((place) => place.id === origin) ?? first;
  const target = places.find((place) => place.id === selected) ?? home;
  const from = cellOrigin(home.col, home.row);
  const to = cellOrigin(target.col, target.row);
  const ends: MapRouteEnds = {
    x1: from.left + HEX.w / 2,
    y1: from.top + HEX.h / 2,
    x2: to.left + HEX.w / 2,
    y2: to.top + HEX.h / 2,
  };
  const targetOpen = target.status === "available";

  return (
    <CarvedFrame>
      <div
        className="map-frame"
        data-map-mode={mode}
        data-map-expanded={expanded}
        style={{ width: expanded || mode === "list" ? "100%" : width }}
      >
        <div className="map-toolbar">
          <h1 className="map-frame__title">Свободная карта Заречья</h1>
          {/* The list has nothing to zoom: the tools exist only with the field. */}
          {mode === "hex" ? (
            <div className="map-tools">
              <div className="map-zoom-group" role="group" aria-label="Масштаб карты">
                <button
                  type="button"
                  className="map-tool-btn"
                  aria-label="Отдалить карту"
                  title="Отдалить (до 100%)"
                  disabled={zoom <= MAP_ZOOM.min}
                  onClick={() => setZoom((value) => clampZoom(value - MAP_ZOOM.step))}
                >
                  −
                </button>
                <button
                  type="button"
                  className="map-tool-btn map-tool-btn--label"
                  title="Сбросить масштаб до 100%"
                  onClick={() => setZoom(MAP_ZOOM.min)}
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  className="map-tool-btn"
                  aria-label="Приблизить карту"
                  title="Приблизить (до 180%)"
                  disabled={zoom >= MAP_ZOOM.max}
                  onClick={() => setZoom((value) => clampZoom(value + MAP_ZOOM.step))}
                >
                  +
                </button>
              </div>
              <Button size="sm" aria-pressed={expanded} onClick={() => setExpanded((value) => !value)}>
                {expanded ? "⤡ Свернуть карту" : "⤢ На всю ширину"}
              </Button>
            </div>
          ) : null}
        </div>

        <div className="map-expanded-hud" aria-live="polite">
          <div>
            <p className="map-expanded-hud__badge">{badgeOf(target, origin)}</p>
            <p className="map-expanded-hud__title">{target.name}</p>
          </div>
          <Button size="sm" variant={targetOpen ? "gold" : "default"} disabled={!targetOpen}>
            {targetOpen ? target.action : target.reason}
          </Button>
        </div>

        {mode === "hex" ? (
          <div className="map-canvas" style={{ height: Math.round(MAP_STAGE.h * fit) }}>
            <div
              className="map-stage"
              style={{
                width: MAP_STAGE.w,
                height: MAP_STAGE.h,
                transform: `translate(-50%, -50%) scale(${scale})`,
              }}
            >
              {/* Terrain is decoration: its cells are not buttons and are never read. */}
              <div className="hex-layer hex-layer--terrain" aria-hidden="true">
                {MAP_FIELD.flatMap((row, rowIndex) =>
                  row.map((cell, colIndex) => {
                    const [art, mirrored] = cell.split("~") as [string, string | undefined];
                    if (ids.has(art)) return null;
                    return (
                      <div
                        key={`${colIndex}-${rowIndex}`}
                        className={`hex-cell${mirrored ? " is-flipped" : ""}`}
                        style={artStyle(HEX_ART[art as keyof typeof HEX_ART], cellOrigin(colIndex, rowIndex))}
                      />
                    );
                  }),
                )}
              </div>
              {/* Above the terrain, under the cells: the line is decoration and takes no input. */}
              <div className="map-route-layer">
                {target.id !== origin ? (
                  <MapRoute embedded tone={targetOpen ? "open" : "closed"} ends={ends} />
                ) : null}
              </div>
              <div className="hex-layer hex-layer--nodes">
                {ordered.map((place) => (
                  <MapNode
                    key={place.id}
                    name={place.name}
                    art={HEX_ART[place.id as keyof typeof HEX_ART]}
                    sub={place.sub}
                    spoken={place.reason?.toLowerCase()}
                    state={mapNodeState(place, origin)}
                    selected={place.id === selected}
                    style={cellOrigin(place.col, place.row)}
                    onClick={() => setSelected(place.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <MapList places={places} origin={origin} selected={selected} onSelect={setSelected} />
        )}

        <div className="map-legend-row">
          <MapLegend />
          <svg className="map-rose" viewBox="-44 -48 88 88" aria-hidden="true" focusable="false">
            <polygon points="0,-32 32,0 0,32 -32,0" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
            <polygon points="0,-36 5,-6 36,0 5,6 0,36 -5,6 -36,0 -5,-6" fill="var(--gold)" />
            <text x="0" y="-40" textAnchor="middle" fill="var(--gold-bright)" fontSize="12" fontFamily="var(--display)" fontWeight="700">
              С
            </text>
          </svg>
        </div>
      </div>
    </CarvedFrame>
  );
}
