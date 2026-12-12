"use client";

import { useMemo, useState } from "react";
import { geoCentroid } from "d3-geo";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  useMapContext,
} from "react-simple-maps";
import { Button } from "./Button";
import { contactEmail } from "@/lib/data";

/** ISO 3166-1 numeric IDs used by world-atlas */
const presenceById: Record<string, string> = {
  "586": "Pakistan",
  "050": "Bangladesh",
  "682": "Saudi Arabia (KSA)",
  "072": "Botswana",
  "566": "Nigeria",
  "710": "South Africa",
  "760": "Syria",
  "608": "Philippines",
  "360": "Indonesia",
};

const presenceList = [
  "Pakistan",
  "Bangladesh",
  "KSA",
  "Botswana",
  "Nigeria",
  "South Africa",
  "Syria",
  "Philippines",
  "Indonesia",
] as const;

const geoUrl = "/maps/countries-110m.json";

const FILL_GRAY = "#9aa3ad";
const FILL_RED = "#c8102e";
const FILL_RED_HOVER = "#e2183a";
const STROKE_GRAY = "#1f2a35";
const STROKE_RED = "#ff5a73";

function countryId(geo: { id?: string | number }) {
  return String(geo.id ?? "").padStart(3, "0");
}

function MapLayer({
  hoveredId,
  setHoveredId,
}: {
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
}) {
  const { projection } = useMapContext();
  const highlighted = useMemo(() => new Set(Object.keys(presenceById)), []);

  return (
    <Geographies geography={geoUrl}>
      {({ geographies }) => {
        // 010 = Antarctica; hide from the presence map
        const sorted = geographies
          .filter((geo) => countryId(geo) !== "010")
          .sort((a, b) => {
            const aId = countryId(a);
            const bId = countryId(b);
            const aLive = highlighted.has(aId) ? 1 : 0;
            const bLive = highlighted.has(bId) ? 1 : 0;
            if (aId === hoveredId) return 1;
            if (bId === hoveredId) return -1;
            return aLive - bLive;
          });

        const hoveredGeo = sorted.find((geo) => countryId(geo) === hoveredId);
        const hoveredName = hoveredId ? presenceById[hoveredId] : null;
        let labelPoint: [number, number] | null = null;

        if (hoveredGeo) {
          const centroid = geoCentroid(hoveredGeo);
          if (Number.isFinite(centroid[0]) && Number.isFinite(centroid[1])) {
            labelPoint = centroid as [number, number];
          }
        }

        return (
          <>
            {sorted.map((geo) => {
              const id = countryId(geo);
              const isLive = highlighted.has(id);
              const isHovered = hoveredId === id && isLive;

              let transform: string | undefined;
              if (isHovered) {
                const centroid = geoCentroid(geo);
                const projected = projection(centroid as [number, number]);
                if (projected) {
                  const [x, y] = projected;
                  transform = `translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})`;
                }
              }

              return (
                <g key={geo.rsmKey} transform={transform}>
                  <Geography
                    geography={geo}
                    fill={
                      isLive
                        ? isHovered
                          ? FILL_RED_HOVER
                          : FILL_RED
                        : FILL_GRAY
                    }
                    stroke={isLive ? (isHovered ? "#ffffff" : STROKE_RED) : STROKE_GRAY}
                    strokeWidth={isLive ? (isHovered ? 1.35 : 0.95) : 0.4}
                    onMouseEnter={() => {
                      if (isLive) setHoveredId(id);
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      outline: "none",
                      cursor: isLive ? "pointer" : "default",
                      transition: "fill 140ms ease, stroke 140ms ease",
                      filter: isHovered
                        ? "drop-shadow(0 10px 18px rgba(200,16,46,0.55))"
                        : "none",
                    }}
                  />
                </g>
              );
            })}

            {hoveredName && labelPoint ? (
              <Marker coordinates={labelPoint}>
                <rect
                  x={-70}
                  y={-40}
                  width={140}
                  height={30}
                  rx={4}
                  fill="#0e1c26"
                  stroke={FILL_RED}
                  strokeWidth={1.25}
                />
                <text
                  textAnchor="middle"
                  y={-19}
                  style={{
                    fontFamily: "var(--font-body), system-ui, sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    fill: "#ffffff",
                    pointerEvents: "none",
                  }}
                >
                  {hoveredName}
                </text>
              </Marker>
            ) : null}
          </>
        );
      }}
    </Geographies>
  );
}

export function PresenceMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const active = hoveredId ? presenceById[hoveredId] : null;

  return (
    <section className="mesh-bg relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-brand-red/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-red/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-red">
              Global Presence
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Where Cratus solutions protect critical sites
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/65">
              Our cabinets and monitoring platforms are deployed across key
              markets in Asia, Africa and the Middle East.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {presenceList.map((country) => (
                <span
                  key={country}
                  className="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-white/80"
                >
                  {country}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button href="/contact">Contact Us</Button>
              <a
                href={`mailto:${contactEmail}`}
                className="text-sm text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-white"
              >
                {contactEmail}
              </a>
            </div>
          </div>

          <div className="relative">
            <ComposableMap
              projection="geoEqualEarth"
              projectionConfig={{ scale: 175, center: [40, 18] }}
              className="h-auto w-full"
              style={{ width: "100%", height: "auto" }}
            >
              <MapLayer hoveredId={hoveredId} setHoveredId={setHoveredId} />
            </ComposableMap>
          </div>
        </div>
      </div>
    </section>
  );
}
