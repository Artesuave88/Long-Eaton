<script lang="ts">
  import type { BusinessItem } from "$types/content";
  import ImagePlaceholder from "../../ui/ImagePlaceholder.svelte";
  import Icon from "../../ui/Icon.svelte";
  export let business: BusinessItem;
</script>

<article
  class="business-card surface-card surface-card-hover group relative grid grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden sm:flex sm:flex-col"
>
  <a
    href={`/businesses/${business.slug}`}
    class="absolute inset-0 z-10 rounded-2xl"
    aria-label={`View ${business.name}`}
  ></a>
  <div
    class={`business-card-media relative flex min-h-36 items-center justify-center overflow-hidden border-r border-brand-border bg-brand-background sm:h-52 sm:border-b sm:border-r-0 ${business.imageFit === "cover" ? "" : "p-3 sm:p-6"}`}
  >
    {#if business.imageSrc}
      <img
        src={business.imageSrc}
        alt={business.imageAlt ?? `${business.name} – ${business.imageLabel}`}
        loading="lazy"
        decoding="async"
        class={`image-zoom h-full w-full ${business.imageFit === "cover" ? "absolute inset-0 object-cover" : "max-h-40 object-contain"}`}
      />
    {:else}
      <ImagePlaceholder
        label={business.imageLabel}
        style={business.imageStyle}
        className="h-full w-full rounded-none"
      />
    {/if}
  </div>
  <div class="min-w-0 p-4 sm:flex sm:flex-1 sm:flex-col sm:p-6">
    <p
      class="text-[11px] font-bold uppercase tracking-[0.11em] text-brand-primary sm:text-xs"
    >
      {business.category}
    </p>
    <h3
      class="mt-2 text-lg leading-tight group-hover:text-brand-accent sm:font-display sm:text-2xl sm:font-medium"
    >
      {business.name}
    </h3>
    <p
      class="mt-2 flex items-start gap-1.5 text-xs leading-5 text-brand-muted sm:text-sm"
    >
      <Icon
        name="pin"
        className="mt-0.5 hidden h-4 w-4 shrink-0 sm:block"
      /><span>{business.location}</span>
    </p>
    <p class="body-copy-sm mt-4 hidden sm:line-clamp-3">
      {business.description}
    </p>
    <div
      class="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-3 sm:pt-5"
    >
      <span class="link-subtle py-1">View details</span>
      {#if business.website}<a
          href={business.website}
          target="_blank"
          rel="noreferrer"
          class="relative z-20 py-1 text-xs font-semibold text-brand-muted hover:text-brand-primary sm:text-sm"
        >
          Visit website
        </a>{/if}
    </div>
  </div>
</article>
