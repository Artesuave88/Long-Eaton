<script lang="ts">
  import { page } from "$app/stores";
  import { goto } from "$app/navigation";
  import { EmptyState, EventCard, SectionHeading } from "$components";
  import { sortedEvents } from "$data/events";
  import {
    filterEvents,
    getCategories,
    getUpcomingEvents,
    getRegularEvents,
    isRegularEvent,
  } from "$data/listings";

  $: query = $page.url.searchParams.get("q") ?? "";
  $: selectedCategory = $page.url.searchParams.get("category") ?? "All";
  $: viewMode =
    $page.url.searchParams.get("view") === "regular" ? "regular" : "upcoming";
  $: from = $page.url.searchParams.get("from") ?? "";
  $: to = $page.url.searchParams.get("to") ?? "";
  $: cost = $page.url.searchParams.get("cost") ?? "all";
  $: family = $page.url.searchParams.get("family") === "yes";
  const regularEvents = getRegularEvents(sortedEvents);
  const upcomingEvents = getUpcomingEvents(sortedEvents).filter(
    (event) => !isRegularEvent(event),
  );
  const eventCategories = getCategories([...upcomingEvents, ...regularEvents]);
  $: activeEvents = viewMode === "regular" ? regularEvents : upcomingEvents;
  $: invalidRange = Boolean(from && to && from > to);
  $: filteredEvents = invalidRange
    ? []
    : filterEvents(activeEvents, {
        query,
        category: selectedCategory,
        from,
        to,
        cost,
        family,
      });
  function switchView(view: string) {
    const url = new URL($page.url);
    url.searchParams.set("view", view);
    goto(url.pathname + url.search, { noScroll: true, keepFocus: true });
  }
</script>

<svelte:head>
  <title>Long Eaton Events: What’s On & Upcoming Activities</title>
  <meta
    name="description"
    content="Find upcoming Long Eaton events, regular activities, markets, family days and live performances, with dates, venues and organiser links."
  />
</svelte:head>

<section class="section-surface">
  <div class="container-shell section-space">
    <SectionHeading
      eyebrow="Events"
      title="Long Eaton events and what’s on"
      copy="Browse upcoming dates, weekly activities and regular local events. Open a listing for its confirmed venue, timing and organiser details."
      headingLevel="h1"
    />

    <div class="mb-8 flex flex-wrap gap-3">
      <a href="/whats-on-this-weekend" class="button-primary">
        See what’s on this weekend
      </a>
      <a href="/things-to-do" class="button-secondary">Explore things to do</a>
      <a href="/submit-event" class="button-secondary">Submit an event</a>
    </div>

    <div class="surface-card mb-8 overflow-hidden">
      <div
        class="grid grid-cols-2 gap-2 border-b border-brand-border bg-brand-surface p-4 sm:flex sm:p-6"
      >
        <button
          type="button"
          class={viewMode === "upcoming"
            ? "button-primary px-2 sm:px-5"
            : "button-secondary px-2 sm:px-5"}
          aria-pressed={viewMode === "upcoming"}
          on:click={() => switchView("upcoming")}
        >
          Upcoming events
        </button>
        <button
          type="button"
          class={viewMode === "regular"
            ? "button-primary px-2 sm:px-5"
            : "button-secondary px-2 sm:px-5"}
          aria-pressed={viewMode === "regular"}
          on:click={() => switchView("regular")}
        >
          Regular events
        </button>
      </div>

      <form
        method="GET"
        action="/events"
        class="bg-brand-section/60 p-5 sm:p-6"
      >
        <input type="hidden" name="view" value={viewMode} />
        <div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_20rem] md:items-end">
          <div>
            <label
              for="event-search"
              class="text-sm font-semibold text-brand-text"
            >
              Search events
            </label>
            <div class="mt-2">
              <input
                id="event-search"
                name="q"
                type="search"
                value={query}
                class="field-input"
                placeholder="Try an event, location or activity…"
              />
            </div>
          </div>

          <div>
            <label
              for="event-category"
              class="text-sm font-semibold text-brand-text"
            >
              Category
            </label>
            <select
              id="event-category"
              name="category"
              value={selectedCategory}
              class="field-input mt-2 cursor-pointer"
            >
              {#each eventCategories as category}
                <option value={category}>
                  {category === "All" ? "All categories" : category}
                </option>
              {/each}
            </select>
          </div>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div class="min-w-0">
            <label
              for="event-from"
              class="text-sm font-semibold text-brand-text"
            >
              From
            </label><input
              id="event-from"
              name="from"
              type="date"
              value={from}
              class="field-input mt-2"
            />
          </div>
          <div class="min-w-0">
            <label for="event-to" class="text-sm font-semibold text-brand-text">
              To
            </label><input
              id="event-to"
              name="to"
              type="date"
              value={to}
              min={from || undefined}
              class="field-input mt-2"
            />
          </div>
          <div class="col-span-2 sm:col-span-1">
            <label
              for="event-cost"
              class="text-sm font-semibold text-brand-text"
            >
              Price
            </label><select
              id="event-cost"
              name="cost"
              value={cost}
              class="field-input mt-2"
            >
              <option value="all">Any price</option><option value="free">
                Free
              </option><option value="paid">Paid</option>
            </select>
          </div>
        </div>
        <div class="mt-5 flex flex-wrap items-center gap-4">
          <label class="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              name="family"
              value="yes"
              checked={family}
              class="rounded"
            /> Family-friendly
          </label>
          <button type="submit" class="button-primary">Apply filters</button>
          <a href={`/events?view=${viewMode}`} class="link-subtle">
            Clear filters
          </a>
        </div>
        <p class="mt-4 text-sm text-brand-muted">
          Price and family filters use published listing details. Date filters
          show confirmed dates and weekly sessions.
        </p>
        {#if invalidRange}<p role="alert" class="mt-3 text-red-700">
            Choose an end date on or after the start date.
          </p>{/if}

        <p class="mt-4 text-sm font-medium text-brand-muted" aria-live="polite">
          Showing {filteredEvents.length}
          {filteredEvents.length === 1 ? "event" : "events"}
        </p>
      </form>
    </div>

    {#if filteredEvents.length}
      <div class="section-grid">
        {#each filteredEvents as event}
          <EventCard {event} />
        {/each}
      </div>
    {:else}
      <EmptyState
        title="No events matched your search"
        message="Try a broader search term or switch categories to see more events happening across Long Eaton."
      />
    {/if}
  </div>
</section>
