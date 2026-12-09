import L from 'leaflet';

const CARTO_VOYAGER_TILE_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const CARTO_ATTRIBUTION = '&copy; OpenStreetMap contributors &copy; CARTO';

const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; OpenStreetMap contributors';

/**
 * Create the base map tile layer.
 * Uses CARTO Voyager when VITE_CARTO_API_KEY is set, and falls back to OpenStreetMap
 * tiles so local or preview environments without a key still render a usable map.
 */
export function createBaseTileLayer(): L.TileLayer {
  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY?.trim();

  if (cartoApiKey) {
    return L.tileLayer(`${CARTO_VOYAGER_TILE_URL}?key=${encodeURIComponent(cartoApiKey)}`, {
      attribution: CARTO_ATTRIBUTION,
      noWrap: true,
    });
  }

  return L.tileLayer(OSM_TILE_URL, {
    attribution: OSM_ATTRIBUTION,
    noWrap: true,
  });
}
