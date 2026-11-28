<script lang="ts">
  import { onMount } from "svelte";
  import type * as Leaflet from "leaflet";
  import "leaflet/dist/leaflet.css";
  import { directionsHref, type MapLocation } from "$data/map";
  export let locations: MapLocation[] = [];
  export let selected = "";
  let container: HTMLDivElement;
  let map: Leaflet.Map | undefined;
  let library: typeof Leaflet | undefined;
  let layer: Leaflet.LayerGroup | undefined;
  let markers = new Map<string, Leaflet.Marker>();
  let error = "";
  let ready = false;

  function draw(items: MapLocation[]) {
    if (!map || !library || !layer) return;
    const L = library;
    layer.clearLayers();
    markers.clear();
    const groups = new Map<string, MapLocation[]>();
    for (const item of items) {
      if (item.lat == null || item.lng == null) continue;
      const key = `${item.lat},${item.lng}`;
      groups.set(key, [...(groups.get(key) ?? []), item]);
    }
    const bounds = L.latLngBounds([]);
    for (const group of groups.values()) {
      const first = group[0];
      const point: Leaflet.LatLngTuple = [first.lat!, first.lng!];
      const popup = document.createElement("div");
      for (const item of group) {
        const section = document.createElement("div");
        section.className = "map-popup-item";
        const title = document.createElement("a");
        title.href = item.href;
        title.textContent = item.title;
        title.className = "map-popup-title";
        const note = document.createElement("p");
        note.textContent = item.note;
        const directions = document.createElement("a");
        directions.href = directionsHref(item);
        directions.textContent = "Get directions";
        directions.target = "_blank";
        directions.rel = "noreferrer";
        section.append(title, note, directions);
        popup.append(section);
      }
      const marker = L.marker(point, {
        title: group.map((item) => item.title).join(", "),
        alt: group.map((item) => item.title).join(", "),
        icon: L.divIcon({
          className: `local-map-pin ${first.type === "place" ? "place-pin" : "business-pin"}`,
          html: `<span>${group.length > 1 ? group.length : first.type === "place" ? "P" : "B"}</span>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        }),
      })
        .bindPopup(popup, { maxHeight: 260 })
        .addTo(layer);
      for (const item of group) markers.set(item.id, marker);
      bounds.extend(point);
    }
    if (bounds.isValid())
      map.fitBounds(bounds, { padding: [35, 35], maxZoom: 15, animate: false });
  }
  function focus(id: string) {
    const marker = markers.get(id);
    if (map && marker) {
      map.setView(marker.getLatLng(), 16);
      marker.openPopup();
    }
  }
  $: if (ready) draw(locations);
  $: if (ready && selected) focus(selected);

  onMount(() => {
    let disposed = false;
    let resize: ResizeObserver | undefined;
    (async () => {
      try {
        const L = await import("leaflet");
        if (disposed) return;
        library = L;
        map = L.map(container, { scrollWheelZoom: false }).setView(
          [52.893, -1.279],
          14,
        );
        let tileFailures = 0;
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
          .on("tileerror", () => {
            if (++tileFailures >= 3)
              error =
                "Map tiles could not load. You can still use the listings and directions below.";
          })
          .addTo(map);
        layer = L.layerGroup().addTo(map);
        resize = new ResizeObserver(() => map?.invalidateSize());
        resize.observe(container);
        ready = true;
      } catch {
        error =
          "The map could not load. You can still use the listings and directions below.";
      }
    })();
    return () => {
      disposed = true;
      resize?.disconnect();
      map?.remove();
    };
  });
</script>

<div
  class="overflow-hidden rounded-2xl border border-brand-border bg-brand-section"
>
  {#if error}<p role="status" class="bg-amber-50 p-4 text-sm text-amber-900">
      {error}
    </p>{/if}
  <div
    bind:this={container}
    class="relative z-0 h-[24rem] w-full sm:h-[34rem]"
    role="region"
    aria-label="Interactive map of local businesses and places"
  ></div>
  <div
    class="flex flex-wrap gap-5 border-t border-brand-border p-4 text-sm text-brand-muted"
  >
    <span><strong class="text-brand-primary">B</strong> Business</span><span>
      <strong class="text-emerald-700">P</strong> Place
    </span><span>Numbers show listings sharing a pin.</span>
  </div>
</div>
<noscript>
  <p class="mt-3 text-sm">
    Enable JavaScript to explore the map, or use the listings and directions
    below.
  </p>
</noscript>

<style>
  :global(.local-map-pin) {
    display: grid;
    place-items: center;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 2px 8px #0005;
    color: white;
    font: 700 14px/1 system-ui;
  }
  :global(.business-pin) {
    background: #073dff;
  }
  :global(.place-pin) {
    background: #047857;
  }
  :global(.local-map-pin:focus-visible) {
    outline: 3px solid #111827;
    outline-offset: 3px;
  }
  :global(.map-popup-item) {
    padding: 8px 0;
    font-size: 14px;
    line-height: 1.5;
  }
  :global(.map-popup-item + .map-popup-item) {
    border-top: 1px solid #ddd;
  }
  :global(.map-popup-title) {
    font-size: 16px;
    font-weight: 700;
  }
  :global(.map-popup-item p) {
    margin: 6px 0;
  }
</style>
