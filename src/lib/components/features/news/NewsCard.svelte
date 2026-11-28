<script lang="ts">
  import type { NewsItem } from "$types/content";
  import { formatDisplayDate } from "$utils/format";
  import { isNewsExpired } from "$data/news";
  import ImagePlaceholder from "../../ui/ImagePlaceholder.svelte";
  export let item: NewsItem;
  export let prominent = false;
  export let compact = false;
</script>

<a
  href={`/news/${item.id}`}
  class:news-lead={prominent}
  class:news-compact={compact}
  class="news-card surface-card surface-card-hover group flex h-full flex-col overflow-hidden"
>
  <div
    class="news-media h-52 shrink-0 overflow-hidden bg-brand-section sm:h-56"
  >
    {#if item.imageSrc}
      <img
        src={item.imageSrc}
        alt={item.imageAlt ?? item.title}
        loading="lazy"
        decoding="async"
        style:object-position={item.imagePosition ?? "center"}
        class={`image-zoom h-full w-full ${item.imageFit === "contain" ? "object-contain p-3" : "object-cover"}`}
      />
    {:else}<ImagePlaceholder
        label={item.imageLabel}
        style={item.imageStyle}
        className="h-full w-full rounded-none"
      />{/if}
  </div>
  <div class="card-content flex flex-1 flex-col">
    <p class="text-xs font-semibold text-brand-muted">
      {formatDisplayDate(item.date)}
    </p>
    {#if isNewsExpired(item)}<p
        class="mt-2 text-xs font-semibold text-brand-muted"
      >
        Archived · offer ended
      </p>{/if}
    <h3
      class="mt-3 font-display text-2xl font-medium leading-[1.2] group-hover:text-brand-accent"
    >
      {item.title}
    </h3>
    <p class="news-excerpt body-copy-sm mt-4">{item.excerpt}</p>
    <span class="link-subtle mt-auto pt-5">Read story</span>
  </div>
</a>

<style>
  .news-lead .news-media {
    height: 19rem;
  }
  .news-lead h3 {
    font-size: 2rem;
  }
  .news-compact {
    display: grid;
    grid-template-columns: 6.25rem minmax(0, 1fr);
  }
  .news-compact .news-media {
    height: 100%;
    min-height: 12rem;
  }
  .news-compact h3 {
    font-size: 1.3rem;
  }
  .news-compact .news-excerpt {
    display: none;
  }
  .news-compact :global(.card-content) {
    padding: 1rem;
  }
  @media (min-width: 768px) {
    .news-lead {
      grid-row: span 2;
    }
    .news-lead .news-media {
      height: 22rem;
    }
    .news-lead h3 {
      font-size: 2.4rem;
    }
    .news-compact {
      display: grid;
      grid-template-columns: 8.5rem minmax(0, 1fr);
    }
    .news-compact .news-media {
      height: 100%;
      min-height: 14rem;
    }
    .news-compact h3 {
      font-size: 1.45rem;
    }
    .news-compact .news-excerpt {
      display: none;
    }
    .news-compact :global(.card-content) {
      padding: 1.25rem;
    }
  }
</style>
