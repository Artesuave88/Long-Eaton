<script lang="ts">
  import type { EventItem } from "$types/content";
  import { formatEventDate } from "$utils/format";
  import { getEventDateStamp } from "$utils/event-presentation";
  import {
    isRepeatedEventText,
    getEventHref,
    getEventPriceKind,
    isFamilyEvent,
  } from "$data/listings";
  import Icon from "../../ui/Icon.svelte";
  import ImagePlaceholder from "../../ui/ImagePlaceholder.svelte";
  export let event: EventItem;
  $: stamp = getEventDateStamp(event);
  $: priceKind = getEventPriceKind(event);
</script>

<article
  class="event-card surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden"
>
  <a
    href={getEventHref(event)}
    class="absolute inset-0 z-10 rounded-2xl"
    aria-label={`${event.listingOnly ? "Official booking information for" : "View"} ${event.title}`}
  ></a>
  <div class="relative shrink-0 border-b border-brand-border bg-brand-section">
    {#if event.imageSrc}
      <div class="h-48 overflow-hidden sm:h-56">
        <img
          src={event.imageSrc}
          alt={event.imageAlt ?? event.title}
          loading="lazy"
          decoding="async"
          style:object-position={event.imagePosition ?? "center"}
          class={`image-zoom h-full w-full ${event.imageFit === "contain" ? "bg-white p-4 object-contain" : "object-cover"}`}
        />
      </div>
    {:else}
      <ImagePlaceholder
        label={event.image?.label ?? event.imageLabel}
        style={event.image?.style ?? event.imageStyle}
        className="h-48 w-full rounded-none sm:h-56"
      />
    {/if}
  </div>
  <div class="card-content flex flex-1 flex-col">
    <div class="flex items-start gap-4">
      <div
        class="date-stamp flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-amberLight px-2 py-2 text-brand-primaryDark"
        aria-hidden="true"
      >
        <span
          class="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-amber"
        >
          {stamp.label}
        </span>
        <span class="text-[1.8rem] font-semibold leading-9 tracking-[-0.05em]">
          {stamp.value}
        </span>
        <span
          class="whitespace-nowrap text-[10px] font-medium text-brand-amber"
        >
          {stamp.caption}
        </span>
      </div>
      <div class="min-w-0">
        <p class="text-xs font-semibold text-brand-amber">{event.category}</p>
        <h3
          class="mt-2 font-display text-[1.5rem] font-medium leading-[1.2] text-brand-text group-hover:text-brand-accent"
        >
          {event.title}
        </h3>
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      {#if priceKind === "free"}<span class="tag-outdoors">Free</span>{/if}
      {#if isFamilyEvent(event)}<span class="chip">
          <Icon name="family" className="h-3.5 w-3.5" />Family-friendly
        </span>{/if}
    </div>
    <div class="mt-4 space-y-2 text-sm leading-6 text-brand-muted">
      <p class="flex items-start gap-2">
        <Icon
          name="calendar"
          className="mt-1 h-4 w-4 shrink-0 text-brand-amber"
        /><span>{formatEventDate(event)}</span>
      </p>
      {#if event.time}<p class="flex items-start gap-2">
          <Icon name="clock" className="mt-1 h-4 w-4 shrink-0" /><span>
            {event.time}
          </span>
        </p>{/if}
      {#if event.location}<p class="flex items-start gap-2">
          <Icon name="pin" className="mt-1 h-4 w-4 shrink-0" /><span>
            {event.location}
          </span>
        </p>{/if}
      <p class="flex items-start gap-2">
        <Icon name="ticket" className="mt-1 h-4 w-4 shrink-0" /><span>
          {event.price ?? event.priceSummary ?? "Check organiser for prices"}
        </span>
      </p>
    </div>
    {#if !isRepeatedEventText(event.excerpt, event.title)}<p
        class="body-copy-sm mt-4 line-clamp-2"
      >
        {event.excerpt}
      </p>{/if}
    <div class="mt-auto pt-5">
      <span class="link-subtle border-t border-brand-border pt-4 w-full">
        {event.listingOnly
          ? "Official booking information"
          : "See event details"}
      </span>
    </div>
  </div>
</article>
