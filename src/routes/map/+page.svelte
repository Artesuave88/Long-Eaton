<script lang="ts">
  import { page } from "$app/stores";
  import LocationMap from "$lib/components/features/map/LocationMap.svelte";
  import { mapLocations, directionsHref } from "$data/map";
  let selected = "";
  $: query = $page.url.searchParams.get("q") ?? "";
  $: type = $page.url.searchParams.get("type") ?? "all";
  $: locations = mapLocations.filter(
    (item) =>
      (type === "all" || item.type === type) &&
      `${item.title} ${item.category} ${item.address}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  $: mapped = locations.filter((item) => item.lat != null && item.lng != null);
</script>

<svelte:head>
  <title>Map of Long Eaton Businesses & Places | Love Long Eaton</title>
  <meta
    name="description"
    content="Explore local businesses, parks and waterside places on a map of Long Eaton, with listing details and directions."
  />
</svelte:head>
<section class="section-surface">
  <div class="container-shell section-space">
    <p class="eyebrow">Explore nearby</p>
    <h1 class="mt-3 text-brand-text">Long Eaton on a map</h1>
    <p class="body-copy mt-5 max-w-3xl">
      Find local businesses, parks and waterside places. Business pins marked as
      approximate show the postcode area; check the full address before
      travelling.
    </p>
    <form
      action="/map"
      method="GET"
      class="surface-card my-7 grid gap-4 p-5 sm:grid-cols-[1fr_13rem_auto] sm:items-end"
    >
      <div>
        <label for="map-query" class="mb-2 block text-sm font-semibold">
          Search places and businesses
        </label><input
          id="map-query"
          name="q"
          type="search"
          value={query}
          class="field-input"
          placeholder="Name, category or street"
        />
      </div>
      <div>
        <label for="map-type" class="mb-2 block text-sm font-semibold">
          Show
        </label><select
          id="map-type"
          name="type"
          value={type}
          class="field-input"
        >
          <option value="all">Everything</option><option value="business">
            Businesses
          </option><option value="place">Places</option>
        </select>
      </div>
      <div class="flex items-center gap-4">
        <button type="submit" class="button-primary">Apply</button><a
          href="/map"
          class="link-subtle"
        >
          Clear
        </a>
      </div>
    </form>
    <p aria-live="polite" class="mb-4 text-sm text-brand-muted">
      {locations.length} listings · {mapped.length} with map locations
    </p>
    <LocationMap locations={mapped} {selected} />
    <p class="mt-3 text-sm text-brand-muted">
      Map locations derived from <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
        class="link-subtle"
      >
        OpenStreetMap contributors
      </a>. Listings without a map pin remain below.
    </p>
    {#if locations.length}
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each locations as location}
          <article class="surface-card p-5">
            <p class="eyebrow">
              {location.type === "place" ? "Local place" : "Business"}
            </p>
            <h2 class="mt-3 text-xl text-brand-text">
              <a href={location.href}>{location.title}</a>
            </h2>
            <p class="mt-2 text-sm text-brand-muted">{location.category}</p>
            <p class="mt-3 text-sm text-brand-text">{location.address}</p>
            <p class="mt-2 text-sm text-brand-muted">{location.note}</p>
            <div class="mt-4 flex flex-wrap gap-3">
              <a href={location.href} class="link-subtle">View details</a>
              {#if location.lat != null}<button
                  type="button"
                  class="link-subtle"
                  on:click={() => {
                    selected = "";
                    requestAnimationFrame(() => {
                      selected = location.id;
                      document
                        .querySelector(
                          '[aria-label="Interactive map of local businesses and places"]',
                        )
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                    });
                  }}
                >
                  Show on map
                </button>{/if}
              <a
                href={directionsHref(location)}
                target="_blank"
                rel="noreferrer"
                class="link-subtle"
              >
                Directions
              </a>
            </div>
          </article>
        {/each}
      </div>
    {:else}
      <div class="surface-card mt-8 p-6">
        <h2 class="text-xl">No matching places</h2>
        <p class="body-copy mt-3">
          Try another name, street or category, or <a
            href="/map"
            class="link-subtle"
          >
            clear the filters
          </a>.
        </p>
      </div>
    {/if}
  </div>
</section>
