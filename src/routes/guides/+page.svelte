<script lang="ts">
  import PageHero from "$lib/components/ui/PageHero.svelte";
  import { EventCard, SectionHeading } from "$components";
  import { getCurrentSearchGuides, seasonalGuides } from "$data/guides";
  import { sortedEvents } from "$data/events";
  import { getUpcomingEvents } from "$data/listings";
  import {
    getCurrentSeasonEvents,
    getEventsForSeason,
    getSeasonFromDate,
    type Season,
  } from "$utils/seasons";

  type SeasonPresentation = {
    name: string;
    months: string;
    markerClass: string;
    panelClass: string;
  };

  const now = new Date();
  const currentSearchGuides = getCurrentSearchGuides(now);
  const currentSeason = getSeasonFromDate(now);
  const currentSeasonEvents = getCurrentSeasonEvents(sortedEvents, now).slice(
    0,
    6,
  );
  const currentSeasonEventIds = new Set(
    currentSeasonEvents.map((event) => event.id),
  );
  const upcomingDatedEvents = getUpcomingEvents(sortedEvents, now);
  const seasons: Season[] = ["spring", "summer", "autumn", "winter"];
  const presentation: Record<Season, SeasonPresentation> = {
    spring: {
      name: "Spring",
      months: "March to May",
      markerClass: "bg-brand-forest",
      panelClass: "bg-brand-forestLight",
    },
    summer: {
      name: "Summer",
      months: "June to August",
      markerClass: "bg-brand-amber",
      panelClass: "bg-brand-amberLight",
    },
    autumn: {
      name: "Autumn",
      months: "September to November",
      markerClass: "bg-brand-primaryLight",
      panelClass: "bg-brand-primaryLight/10",
    },
    winter: {
      name: "Winter",
      months: "December to February",
      markerClass: "bg-brand-primaryDark",
      panelClass: "bg-brand-section",
    },
  };

  const guidesBySeason = new Map(
    seasonalGuides.map((guide) => [guide.season, guide]),
  );
  const eventsBySeason = new Map(
    seasons.map((season) => [
      season,
      getEventsForSeason(upcomingDatedEvents, season)
        .filter(
          (event) =>
            season !== currentSeason || !currentSeasonEventIds.has(event.id),
        )
        .slice(0, 3),
    ]),
  );
</script>

<svelte:head>
  <title>Long Eaton Guides: Days Out, Food & Local Activities</title>
  <meta
    name="description"
    content="Discover seasonal things to do in Long Eaton, including local events, parks, walks, family activities and flexible days out throughout the year."
  />
</svelte:head>

<div class="section-surface">
  <section class="container-shell pt-6 sm:pt-8">
    <PageHero
      eyebrow="A little local knowledge"
      title="Your guide to a day well spent."
      copy="Compare local places, choose an outdoor outing and find the practical details before you go. There’s a little inspiration for every season."
      imageSrc="/erewash-canal.jpg"
      imageAlt="A waterside view along the Erewash Canal in Long Eaton"
    >
      <nav
        class="mt-8 flex flex-wrap gap-2"
        aria-label="Seasonal guide sections"
      >
        {#each seasons as season}
          <a
            href={`#${season}`}
            class="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
          >
            {presentation[season].name}
          </a>
        {/each}
      </nav>
    </PageHero>
  </section>

  <section class="section-muted" aria-label="Local recommendation guides">
    <div class="container-shell section-space">
      <SectionHeading
        eyebrow="Local recommendations"
        title="Practical guides to local days out"
        copy="Compare your options, use the outdoor visit planner and follow source links for the details that matter to your visit."
      />
      <div class="section-grid mt-8">
        {#each currentSearchGuides as guide}
          <a
            href={`/guides/${guide.slug}`}
            class="surface-card surface-card-hover p-6"
          >
            <p class="eyebrow">{guide.eyebrow}</p>
            <h2 class="mt-3 text-2xl text-brand-text">{guide.title}</h2>
            <p class="body-copy-sm mt-4">{guide.description}</p>
            <span class="link-subtle mt-5">Read guide</span>
          </a>
        {/each}
      </div>
    </div>
  </section>

  <section
    class="container-shell section-space"
    aria-labelledby="current-season-heading"
  >
    <div class="panel-card overflow-hidden border-brand-primary/20">
      <div class="bg-brand-primaryDark px-6 py-7 text-white sm:px-8">
        <p
          class="text-xs font-semibold uppercase tracking-[0.22em] text-white/75"
        >
          {presentation[currentSeason].name} now
        </p>
        <h2 id="current-season-heading" class="mt-2 text-white">
          This season in Long Eaton
        </h2>
      </div>
      <div class="p-6 sm:p-8">
        {#if currentSeasonEvents.length}
          <div class="section-grid">
            {#each currentSeasonEvents as event}
              <EventCard {event} />
            {/each}
          </div>
        {:else}
          <p class="body-copy">
            No upcoming events have been added for this season yet.
          </p>
        {/if}
        <a href="/events" class="button-primary mt-7">View all events</a>
      </div>
    </div>
  </section>

  {#each seasons as season, index}
    {@const guide = guidesBySeason.get(season)}
    {@const seasonEvents = eventsBySeason.get(season) ?? []}
    {#if guide}
      <section
        id={season}
        class={index % 2 === 0
          ? "section-muted scroll-mt-6"
          : "section-surface scroll-mt-6"}
        aria-labelledby={`${season}-heading`}
      >
        <div class="container-shell section-space">
          <div
            class="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
          >
            <div>
              <div
                class={`inline-flex items-center gap-3 rounded-full px-4 py-2 ${presentation[season].panelClass}`}
              >
                <span
                  class={`h-2.5 w-2.5 rounded-full ${presentation[season].markerClass}`}
                  aria-hidden="true"
                ></span>
                <p
                  class="text-xs font-semibold uppercase tracking-[0.2em] text-brand-text"
                >
                  {presentation[season].months}
                </p>
              </div>
              <h2 id={`${season}-heading`} class="mt-5 text-3xl sm:text-4xl">
                {presentation[season].name} in Long Eaton
              </h2>
              <p class="body-copy mt-5">{guide.intro[0]}</p>
              <p class="body-copy mt-4">{guide.intro[1]}</p>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              {#each guide.sections as activity}
                <article class="surface-card p-5">
                  <h3 class="text-lg">{activity.title}</h3>
                  <p class="body-copy-sm mt-3">{activity.copy}</p>
                  {#if activity.href}<a
                      href={activity.href}
                      class="link-subtle mt-4"
                    >
                      {activity.linkLabel}
                    </a>{/if}
                </article>
              {/each}
            </div>
          </div>

          <div class="mt-12 border-t border-brand-border pt-9">
            <div
              class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p class="eyebrow">Coming up</p>
                <h3 class="mt-2 text-2xl">
                  Upcoming {presentation[season].name.toLowerCase()} events
                </h3>
              </div>
              <a href="/events" class="button-secondary">
                View more {presentation[season].name.toLowerCase()} events
              </a>
            </div>
            {#if seasonEvents.length}
              <div class="section-grid mt-7">
                {#each seasonEvents as event}<EventCard {event} />{/each}
              </div>
            {:else}
              <div class="inset-panel mt-7 p-6 sm:p-8">
                <p class="font-semibold text-brand-text">
                  No upcoming events have been added for this season yet.
                </p>
                <p class="body-copy-sm mt-2">
                  New dates are added regularly, so the full events calendar is
                  worth a look.
                </p>
                <a href="/events" class="link-subtle mt-4">Browse all events</a>
              </div>
            {/if}
          </div>
        </div>
      </section>
    {/if}
  {/each}
</div>
