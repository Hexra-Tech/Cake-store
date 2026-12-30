import React, { useState } from "react";
import { MapPin, LocateFixed, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";

export interface SelectedLocation {
  address: string;
  lat: number;
  lon: number;
}

interface LocationPickerProps {
  value: SelectedLocation | null;
  onChange: (loc: SelectedLocation | null) => void;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

const DEFAULT_COORDS = { lat: 5.6037, lon: -0.187 }; // Accra

export const LocationPicker: React.FC<LocationPickerProps> = ({
  value,
  onChange,
}) => {
  const [query, setQuery] = useState(value?.address || "");
  const [results, setResults] = useState<NominatimResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);

  const mapLat = value?.lat ?? DEFAULT_COORDS.lat;
  const mapLon = value?.lon ?? DEFAULT_COORDS.lon;
  const delta = 0.012;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    mapLon - delta
  }%2C${mapLat - delta}%2C${mapLon + delta}%2C${
    mapLat + delta
  }&layer=mapnik${value ? `&marker=${mapLat}%2C${mapLon}` : ""}`;

  const handleSearch = async (text: string) => {
    setQuery(text);
    onChange(null);
    if (text.trim().length < 3) {
      setResults([]);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          text
        )}&limit=5`
      );
      const data: NominatimResult[] = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch {
      setResults([]);
      toast.error("Could not search for that location. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const address =
            data?.display_name ||
            `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
          setQuery(address);
          setResults([]);
          onChange({ address, lat: latitude, lon: longitude });
          toast.success("Location detected!");
        } catch {
          const fallback = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
          setQuery(fallback);
          onChange({ address: fallback, lat: latitude, lon: longitude });
        } finally {
          setLocating(false);
        }
      },
      () => {
        toast.error("Unable to retrieve your location. Please search manually.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-3 pt-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={locating}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e61e5b]/25 bg-white px-4 py-2 text-xs font-semibold text-[#e61e5b] transition hover:bg-[#fdf0f4] disabled:opacity-60"
        >
          {locating ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <LocateFixed className="h-3.5 w-3.5" />
          )}
          <span>{locating ? "Locating..." : "Use My Location"}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717a]" />
        <input
          type="text"
          value={query}
          onChange={(e) => void handleSearch(e.target.value)}
          placeholder="Search street, neighborhood, or landmark..."
          className="w-full rounded-xl border border-[#eadde1] bg-[#fffdfd] py-3 pl-10 pr-10 text-sm text-[#18181b] placeholder-[#71717a] transition focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15"
        />
        {searching && (
          <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-[#e61e5b]" />
        )}
      </div>

      {/* Autocomplete Results */}
      {results.length > 0 && (
        <ul className="divide-y divide-[#e61e5b]/10 overflow-hidden rounded-xl border border-[#e61e5b]/15 bg-white">
          {results.map((item) => (
            <li key={item.place_id}>
              <button
                type="button"
                onClick={() => {
                  const loc = {
                    address: item.display_name,
                    lat: parseFloat(item.lat),
                    lon: parseFloat(item.lon),
                  };
                  setQuery(item.display_name);
                  setResults([]);
                  onChange(loc);
                }}
                className="flex w-full items-start gap-2.5 px-4 py-3 text-left text-xs text-[#18181b] transition hover:bg-[#fdf0f4] sm:text-sm"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#e61e5b] mt-0.5" />
                <span className="line-clamp-2">{item.display_name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Live Map */}
      <div className="overflow-hidden rounded-xl border border-[#eadde1] bg-[#f7f4f2]">
        <iframe
          title="Delivery Location Map"
          src={mapUrl}
          className="h-56 w-full border-0 sm:h-72"
          loading="lazy"
        />
      </div>

      {value && (
        <p className="text-sm leading-relaxed text-[#4a3f3a]">
          <span className="font-semibold text-[#e61e5b]">Pinned: </span>
          {value.address}
        </p>
      )}
    </div>
  );
};
