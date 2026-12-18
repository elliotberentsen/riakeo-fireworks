"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import type { Retailer } from "@/data/retailers";

const defaultMarkerIcon = L.divIcon({
  className: "riakeo-map-pin",
  html: `<div style="width:14px;height:14px;border-radius:9999px;background:#121211;border:2px solid #FAF9F7;box-shadow:0 2px 6px rgba(0,0,0,0.22);"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const activeMarkerIcon = L.divIcon({
  className: "riakeo-map-pin",
  html: `<div style="width:20px;height:20px;border-radius:9999px;background:#C81E1E;border:3px solid #FAF9F7;box-shadow:0 0 0 4px rgba(200,30,30,0.18),0 3px 10px rgba(0,0,0,0.25);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const getRetailerKey = (r: Retailer) => `${r.name}-${r.address}`;

interface RetailersSectionProps {
  retailers: Retailer[];
}

interface RetailerListProps {
  retailers: Retailer[];
  searchQuery: string;
  activeKey: string | null;
  copiedAddress: string | null;
  itemRefs: MutableRefObject<Record<string, HTMLDivElement | null>>;
  onSelect: (retailer: Retailer) => void;
  onCopyAddress: (address: string) => void;
}

function RetailerList({
  retailers,
  searchQuery,
  activeKey,
  copiedAddress,
  itemRefs,
  onSelect,
  onCopyAddress,
}: RetailerListProps) {
  if (retailers.length === 0) {
    return (
      <p className="py-8 text-sm text-[var(--ink-muted)] text-center px-4">
        Inga återförsäljare matchar &ldquo;{searchQuery}&rdquo;.
      </p>
    );
  }

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {retailers.map((retailer) => {
        const key = getRetailerKey(retailer);
        const isActive = key === activeKey;
        return (
          <div
            key={key}
            ref={(el) => {
              itemRefs.current[key] = el;
            }}
            className={`transition-colors ${
              isActive
                ? "bg-[var(--surface)]"
                : "bg-transparent hover:bg-[var(--surface)]/50"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(retailer)}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
              aria-expanded={isActive}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--ink)] truncate">
                  {retailer.kommun}
                </p>
                <p className="text-xs text-[var(--ink-muted)] truncate mt-0.5">
                  {retailer.name}
                </p>
              </div>
              <span className="font-mono-tech text-sm text-[var(--ink-muted)]">
                {isActive ? "−" : "+"}
              </span>
            </button>

            {isActive && (
              <div className="px-4 pb-4 pt-1 space-y-3 border-t border-[var(--border)] text-sm">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Adress
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-[var(--ink)]">{retailer.address}</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCopyAddress(retailer.address);
                      }}
                      className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:text-[var(--ink)] px-2 py-1 border border-[var(--border)] bg-[var(--bg)] cursor-pointer transition-colors"
                      aria-label="Kopiera adress"
                    >
                      {copiedAddress === retailer.address ? "Kopierad" : "Kopiera"}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Telefon
                  </p>
                  <a
                    href={`tel:${retailer.phone}`}
                    className="inline-block mt-1 font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    {retailer.phone}
                  </a>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function MapController({
  center,
  zoom,
  isSheetOpen,
  hasActiveSelection,
}: {
  center: [number, number];
  zoom: number;
  isSheetOpen: boolean;
  hasActiveSelection: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    if (isMobile && isSheetOpen && hasActiveSelection) {
      const offsetY = window.innerHeight * 0.3;
      const metersPerPixel =
        (156543.03392 * Math.cos((center[0] * Math.PI) / 180)) /
        Math.pow(2, zoom);
      const metersOffset = offsetY * metersPerPixel;
      const latOffset = metersOffset / 111320;
      const adjustedCenter: [number, number] = [
        center[0] - latOffset,
        center[1],
      ];

      map.flyTo(adjustedCenter, zoom, { duration: 0.5 });
    } else {
      map.flyTo(center, zoom, { duration: 0.5 });
    }
  }, [map, center, zoom, isSheetOpen, hasActiveSelection]);

  return null;
}

function ZoomControls() {
  const map = useMap();

  return (
    <div className="absolute bottom-6 left-6 z-[400] hidden md:flex items-center border border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <button
        type="button"
        onClick={() => map.zoomOut()}
        className="w-10 h-10 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer border-r border-[var(--border)]"
        aria-label="Zooma ut"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => map.zoomIn()}
        className="w-10 h-10 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
        aria-label="Zooma in"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}

export default function RetailersSection({ retailers }: RetailersSectionProps) {
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const mobileItemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const desktopItemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const initialCenter: [number, number] = [62.5, 15.5];

  const filteredRetailers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return retailers;
    return retailers.filter(
      (r) =>
        r.kommun.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q)
    );
  }, [retailers, searchQuery]);

  const activeRetailer = useMemo(() => {
    if (!activeKey) return null;
    return retailers.find((r) => getRetailerKey(r) === activeKey) ?? null;
  }, [activeKey, retailers]);

  const activeCenter: [number, number] = activeRetailer
    ? [activeRetailer.coordinates.lat, activeRetailer.coordinates.lng]
    : initialCenter;

  const handleSelect = (retailer: Retailer) => {
    const key = getRetailerKey(retailer);
    if (activeKey === key) {
      setActiveKey(null);
    } else {
      setActiveKey(key);
      setIsSheetOpen(true);
    }
  };

  useEffect(() => {
    if (!activeKey) return;
    const timeoutId = setTimeout(() => {
      const isMobile = window.innerWidth < 768;
      const el = isMobile
        ? mobileItemRefs.current[activeKey]
        : desktopItemRefs.current[activeKey];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [activeKey]);

  const copyAddress = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedAddress(address);
      setTimeout(() => setCopiedAddress(null), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden">
      <MapContainer
        center={initialCenter}
        zoom={5}
        className="h-full w-full"
        scrollWheelZoom={true}
        zoomControl={false}
      >
        {mapboxToken ? (
          <TileLayer
            attribution='&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url={`https://api.mapbox.com/styles/v1/mapbox/light-v11/tiles/512/{z}/{x}/{y}?access_token=${mapboxToken}`}
            tileSize={512}
            zoomOffset={-1}
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
        )}
        <MapController
          center={activeCenter}
          zoom={activeRetailer ? 10 : 5}
          isSheetOpen={isSheetOpen}
          hasActiveSelection={Boolean(activeRetailer)}
        />
        <ZoomControls />
        {filteredRetailers.map((retailer) => {
          const key = getRetailerKey(retailer);
          return (
            <Marker
              key={key}
              position={[retailer.coordinates.lat, retailer.coordinates.lng]}
              icon={key === activeKey ? activeMarkerIcon : defaultMarkerIcon}
              eventHandlers={{
                click: () => handleSelect(retailer),
              }}
            />
          );
        })}
      </MapContainer>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col absolute right-6 top-6 bottom-6 z-[400] w-[350px] max-w-[90vw] border border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md overflow-hidden">
        <div className="p-5 space-y-4 border-b border-[var(--border)] flex-shrink-0">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Återförsäljare
              </p>
              <h2 className="text-xl font-medium tracking-[-0.02em] text-[var(--ink)] mt-1">
                Hitta butik
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {filteredRetailers.length} st
            </span>
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Sök ort eller butik..."
            className="w-full h-10 px-3 bg-[var(--surface-elevated)] border border-[var(--border)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--ink)] transition-colors"
            aria-label="Sök återförsäljare"
          />
        </div>

        <div className="flex-1 overflow-y-auto">
          <RetailerList
            retailers={filteredRetailers}
            searchQuery={searchQuery}
            activeKey={activeKey}
            copiedAddress={copiedAddress}
            itemRefs={desktopItemRefs}
            onSelect={handleSelect}
            onCopyAddress={copyAddress}
          />
        </div>
      </aside>

      {/* Mobile Bottom Sheet */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setIsSheetOpen(!isSheetOpen)}
          className={`absolute left-0 right-0 z-[500] bg-[var(--bg)] border-t border-[var(--border)] transition-all duration-300 cursor-pointer ${
            isSheetOpen ? "bottom-[62%]" : "bottom-0"
          }`}
        >
          <div className="flex flex-col items-center py-3 px-5">
            <div className="w-8 h-[2px] bg-[var(--border-strong)] mb-2.5" />
            <div className="flex items-center justify-between w-full">
              <div className="text-left">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Återförsäljare · {filteredRetailers.length} butiker
                </p>
              </div>
              <svg
                className={`w-4 h-4 text-[var(--ink-secondary)] transition-transform duration-300 ${
                  isSheetOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </div>
          </div>
        </button>

        <div
          className={`absolute left-0 right-0 bottom-0 z-[400] bg-[var(--bg)] transition-all duration-300 overflow-hidden flex flex-col ${
            isSheetOpen ? "h-[62%]" : "h-0"
          }`}
        >
          <div className="p-4 border-b border-[var(--border)] flex-shrink-0">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Sök ort eller butik..."
              className="w-full h-10 px-3 bg-[var(--surface-elevated)] border border-[var(--border)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--ink)]"
              aria-label="Sök återförsäljare"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            <RetailerList
              retailers={filteredRetailers}
              searchQuery={searchQuery}
              activeKey={activeKey}
              copiedAddress={copiedAddress}
              itemRefs={mobileItemRefs}
              onSelect={handleSelect}
              onCopyAddress={copyAddress}
            />
          </div>
        </div>

        {isSheetOpen && (
          <div
            className="absolute inset-0 bg-black/25 z-[350]"
            onClick={() => setIsSheetOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
