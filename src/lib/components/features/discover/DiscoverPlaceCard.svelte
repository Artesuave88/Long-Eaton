<script lang="ts">
  import type { DiscoverPlace } from "$types/content";
  import ImagePlaceholder from "../../ui/ImagePlaceholder.svelte";
  import Icon from "../../ui/Icon.svelte";
  export let place: DiscoverPlace;
</script>

<article
  id={place.slug}
  class="surface-card group scroll-mt-36 overflow-hidden"
>
  <div class="grid lg:grid-cols-[0.9fr_1.1fr]">
    <div
      class="relative min-h-56 overflow-hidden bg-brand-forestLight sm:min-h-72"
    >
      {#if place.imageSrc}
        <img
          src={place.imageSrc}
          alt={place.imageAlt ?? place.title}
          loading="lazy"
          decoding="async"
          class="image-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"
        ></div>
        <span
          class="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-forest"
        >
          <Icon name="leaf" className="h-4 w-4" />{place.imageLabel}
        </span>
      {:else}<ImagePlaceholder
          label={place.imageLabel}
          style={place.imageStyle}
          className="h-full w-full rounded-none"
        />{/if}
    </div>
    <div class="p-5 sm:p-8">
      <p class="eyebrow text-brand-forest">A little fresh air</p>
      <h2 class="mt-3 text-brand-text">{place.title}</h2>
      <p class="body-copy-sm mt-4">{place.description}</p>
      <dl
        class="mt-6 divide-y divide-brand-border border-y border-brand-border text-sm"
      >
        <div class="grid gap-1 py-3 sm:grid-cols-[6rem_1fr]">
          <dt class="font-semibold text-brand-forest">The place</dt>
          <dd class="leading-6 text-brand-muted">{place.whatItIs}</dd>
        </div>
        <div class="grid gap-1 py-3 sm:grid-cols-[6rem_1fr]">
          <dt class="font-semibold text-brand-forest">Why go</dt>
          <dd class="leading-6 text-brand-muted">{place.whyVisit}</dd>
        </div>
        <div class="grid gap-1 py-3 sm:grid-cols-[6rem_1fr]">
          <dt class="font-semibold text-brand-forest">Good for</dt>
          <dd class="leading-6 text-brand-muted">{place.idealFor}</dd>
        </div>
      </dl>
      <a
        href={`/map?type=place&q=${encodeURIComponent(place.title)}`}
        class="button-subtle mt-4 text-brand-forest"
      >
        <Icon name="map" className="h-4 w-4" />Find on the map
      </a>
    </div>
  </div>
</article>
