<script lang="ts">
  import {
    BusinessCategoryGrid,
    EventCard,
    FeaturedBusinessPanel,
    FeaturedEventPanel,
    NewsletterSignup,
    NewsCard,
  } from "$components";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { getCurrentSearchGuides } from "$data/guides";
  import { businesses } from "$data/businesses";
  import { discoverPlaces } from "$data/discover";
  import { sortedEvents } from "$data/events";
  import {
    getFeaturedBusiness,
    getRegularEvents,
    getEventHref,
    getHomepageEventSelection,
    getUpcomingEvents,
    isRegularEvent,
  } from "$data/listings";
  import { getCurrentNews } from "$data/news";
  import { formatRecurringLabel } from "$utils/format";
  import type { ActionData } from "./$types";
  export let form: ActionData;
  const { featuredEvent } = getHomepageEventSelection(sortedEvents);
  const featuredBusiness = getFeaturedBusiness(businesses);
  const regularEvents = getRegularEvents(sortedEvents);
  const datedEvents = getUpcomingEvents(sortedEvents).filter(
    (event) => !isRegularEvent(event),
  );
  const upcomingEvents = (
    datedEvents.length ? datedEvents : regularEvents
  ).slice(0, 3);
  const news = getCurrentNews().slice(0, 3);
  const guides = getCurrentSearchGuides();
</script>

<svelte:head>
  <title>Love Long Eaton | Local events, businesses and places to go</title>
  <meta
    name="description"
    content="Find local events, businesses and places to go around Long Eaton."
  />
  <meta
    property="og:title"
    content="Love Long Eaton | Local events, businesses and places to go"
  />
  <meta
    property="og:description"
    content="A calm local guide to what's on, where to go and who to know in Long Eaton."
  />
  <link rel="preload" as="image" href="/long-eaton-market.jpg" />
</svelte:head>

<section class="bg-brand-background">
  <div class="container-shell pb-8 pt-5 sm:pb-10 sm:pt-8">
    <div class="home-lead-grid grid gap-4 lg:grid-cols-[1.7fr_1fr]">
      <div
        class="on-dark group relative isolate flex min-h-[27rem] items-end overflow-hidden rounded-2xl bg-brand-primaryDark p-6 sm:min-h-[33rem] sm:p-9 lg:p-11"
      >
        <img
          src="/long-eaton-market.jpg"
          alt="Market stalls and independent shops on Long Eaton High Street"
          fetchpriority="high"
          width="1600"
          height="1200"
          class="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(9,25,39,0.94),rgba(9,25,39,0.48)_65%,rgba(9,25,39,0.08))]"
        ></div>
        <span
          class="absolute right-5 top-5 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] text-white backdrop-blur-sm"
        >
          High Street, Long Eaton
        </span>
        <div class="max-w-xl">
          <p class="eyebrow text-white/85">Welcome to Love Long Eaton</p>
          <h1
            class="mt-4 text-[clamp(2.4rem,11.5vw,2.9rem)] leading-[0.98] tracking-[-0.045em] text-white sm:text-[4.3rem] lg:text-[4.65rem]"
          >
            Make more of<br /><em class="font-normal text-[#F7DCA6]">
              Long Eaton.
            </em>
          </h1>
          <p class="mt-5 max-w-md text-base leading-7 text-white/90">
            The next good day out, your new favourite café, a little something
            happening nearby. Find it here.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="/things-to-do" class="button-light">
              Find your next plan
            </a><a
              href="/businesses"
              class="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-white underline decoration-white/45 underline-offset-4 hover:decoration-white"
            >
              Meet the local businesses
            </a>
          </div>
        </div>
      </div>
      <div class="home-support grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
        <a
          href="/whats-on-this-weekend"
          class="on-dark weekend-teaser group relative flex flex-col items-start justify-center overflow-hidden rounded-2xl bg-brand-primaryDark p-6 text-white sm:p-7"
        >
          <span
            class="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F7DCA6]"
          >
            <Icon name="calendar" className="h-4 w-4" />Make a date
          </span>
          <h2 class="max-w-[12ch] text-[2.1rem] text-white sm:text-[2.4rem]">
            Your weekend,<br /><em class="font-normal">sorted.</em>
          </h2>
          <p class="mt-3 max-w-xs text-sm leading-6 text-white/80">
            Local events, live performances and things worth getting out for.
          </p>
          <span
            class="mt-5 border-b border-white/50 pb-1 text-sm font-semibold text-white group-hover:border-white"
          >
            See what’s on this weekend
          </span>
        </a>
        <a
          href="/discover-long-eaton"
          class="on-dark scenic-teaser group relative isolate flex min-h-56 items-end overflow-hidden rounded-2xl bg-brand-forest p-6 text-white sm:p-7"
        >
          <img
            src="/trent-lock.webp"
            alt="Boats beside the towpath at Trent Lock"
            width="1900"
            height="1187"
            class="image-zoom absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div
            class="absolute inset-0 -z-10 bg-gradient-to-t from-[#092D25]/95 via-[#092D25]/40 to-transparent"
          ></div>
          <div>
            <p
              class="mb-2 flex items-center gap-2 text-xs font-semibold text-white/90"
            >
              <Icon name="leaf" className="h-4 w-4" />A breath of fresh air
            </p>
            <h2 class="text-[1.9rem] text-white">Take the scenic route.</h2>
            <span
              class="mt-3 inline-block border-b border-white/50 pb-1 text-sm font-semibold"
            >
              Parks, canals & waterside walks
            </span>
          </div>
        </a>
      </div>
    </div>
    <nav
      class="mt-6 grid grid-cols-2 gap-x-5 gap-y-1 border-y border-brand-border py-2 sm:mt-8 md:grid-cols-4"
      aria-label="Find your local plans"
    >
      <a href="/events" class="quick-link">
        <Icon name="calendar" /><span>What’s on</span><span
          class="quick-link-note"
        >
          Find a date
        </span>
      </a>
      <a href="/guides/best-cafes-in-long-eaton" class="quick-link">
        <Icon name="coffee" /><span>Food & drink</span><span
          class="quick-link-note"
        >
          Find your table
        </span>
      </a>
      <a href="/guides/childrens-activities-in-long-eaton" class="quick-link">
        <Icon name="family" /><span>Family time</span><span
          class="quick-link-note"
        >
          Make a day of it
        </span>
      </a>
      <a href="/map" class="quick-link">
        <Icon name="map" /><span>Explore nearby</span><span
          class="quick-link-note"
        >
          Open the map
        </span>
      </a>
    </nav>
  </div>
</section>

{#if featuredEvent}<section class="section-surface">
    <div class="container-shell section-space">
      <FeaturedEventPanel event={featuredEvent} />
    </div>
  </section>{/if}

{#if upcomingEvents.length}
  <section class="section-surface" aria-labelledby="home-events-heading">
    <div class="container-shell section-space">
      <div class="section-link-row mb-7">
        <div>
          <p class="eyebrow text-brand-amber">Put something in the diary</p>
          <h2 id="home-events-heading" class="mt-3">Coming up around town</h2>
        </div>
        <a href="/events" class="button-secondary">
          <Icon name="calendar" className="h-4 w-4" />All events
        </a>
      </div>
      <div class="section-grid">
        {#each upcomingEvents as event}<EventCard {event} />{/each}
      </div>
    </div>
  </section>
{/if}

<section class="section-outdoors" aria-labelledby="home-places-heading">
  <div class="container-shell section-space">
    <div class="section-link-row mb-7">
      <div>
        <p class="eyebrow text-brand-forest">Room to wander</p>
        <h2 id="home-places-heading" class="mt-3">
          A different pace, close to home
        </h2>
      </div>
      <a href="/discover-long-eaton" class="button-secondary text-brand-forest">
        <Icon name="leaf" className="h-4 w-4" />Explore local places
      </a>
    </div>
    <div class="grid gap-4 sm:grid-cols-3 sm:gap-6">
      {#each discoverPlaces.slice(0, 3) as place}
        <a
          href={place.href}
          class="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-card"
        >
          <div class="relative aspect-[4/3] overflow-hidden">
            <img
              src={place.imageSrc}
              alt={place.imageAlt ?? place.title}
              loading="lazy"
              decoding="async"
              class="image-zoom h-full w-full object-cover"
            /><span
              class="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-forest"
            >
              {place.imageLabel}
            </span>
          </div>
          <div class="p-5">
            <h3 class="font-display text-2xl font-medium">{place.title}</h3>
            <p class="body-copy-sm mt-2 line-clamp-2">{place.whyVisit}</p>
            <span class="link-subtle mt-4 text-brand-forest">
              Take a closer look
            </span>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<section class="section-surface" aria-labelledby="home-guides-heading">
  <div class="container-shell section-space">
    <div class="section-link-row mb-7">
      <div>
        <p class="eyebrow">A little local knowledge</p>
        <h2 id="home-guides-heading" class="mt-3">Find your kind of day</h2>
      </div>
      <a href="/guides" class="button-secondary">
        <Icon name="book" className="h-4 w-4" />Browse the guides
      </a>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
      {#each guides.slice(0, 4) as guide}
        <a
          href={`/guides/${guide.slug}`}
          class="home-guide-card surface-card surface-card-hover group overflow-hidden"
        >
          <div
            class="guide-card-media aspect-[16/10] overflow-hidden bg-brand-section"
          >
            <img
              src={guide.imageSrc ?? "/long-eaton-market.jpg"}
              alt={guide.imageAlt ?? guide.title}
              loading="lazy"
              decoding="async"
              class={`image-zoom h-full w-full ${/logo/i.test(guide.imageAlt ?? "") ? "object-contain bg-white p-5" : "object-cover"}`}
            />
          </div>
          <div class="guide-card-copy p-5">
            <p class="eyebrow">{guide.eyebrow}</p>
            <h3
              class="mt-3 font-display text-[1.4rem] font-medium leading-tight"
            >
              {guide.title}
            </h3>
            <p class="body-copy-sm mt-3 line-clamp-3">{guide.description}</p>
            <span class="link-subtle mt-4">Read the guide</span>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<NewsletterSignup
  {form}
  source="home"
  heading="A little local, in your inbox."
  buttonLabel="Sign me up for free"
/>

{#if news.length}
  <section class="section-surface" aria-labelledby="home-news-heading">
    <div class="container-shell section-space">
      <div class="section-link-row mb-7">
        <div>
          <p class="eyebrow">The local read</p>
          <h2 id="home-news-heading" class="mt-3">Good to know, around here</h2>
        </div>
        <a href="/news" class="button-secondary">All local updates</a>
      </div>
      <div class="grid gap-5 md:grid-cols-[1.15fr_1fr]">
        {#each news as item, index}<NewsCard
            {item}
            prominent={index === 0}
            compact={index > 0}
          />{/each}
      </div>
    </div>
  </section>
{/if}

{#if regularEvents.length}
  <section class="section-muted" aria-labelledby="home-regular-heading">
    <div class="container-shell section-space">
      <div class="section-link-row mb-7">
        <div>
          <p class="eyebrow">Find your people</p>
          <h2 id="home-regular-heading" class="mt-3">
            Something to look forward to, every week
          </h2>
        </div>
        <a href="/events?view=regular" class="link-subtle py-2">
          All regular activities
        </a>
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        {#each regularEvents.slice(0, 4) as event}
          <a
            href={getEventHref(event)}
            class="surface-card surface-card-hover flex gap-4 p-5"
          >
            <span class="icon-well bg-brand-amberLight text-brand-amber">
              <Icon name="calendar" />
            </span>
            <div class="min-w-0">
              <h3 class="text-lg">{event.title}</h3>
              <p class="mt-2 text-sm leading-6 text-brand-muted">
                {formatRecurringLabel(event)}{#if event.time}
                  · {event.time}{/if}
              </p>
              {#if event.location}<p class="mt-1 text-sm text-brand-muted">
                  {event.location}
                </p>{/if}
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
{/if}

{#if featuredBusiness}<section class="section-surface">
    <div class="container-shell section-space">
      <FeaturedBusinessPanel business={featuredBusiness} />
    </div>
  </section>{/if}

<section class="section-surface">
  <div class="container-shell section-space">
    <div class="section-link-row mb-7">
      <div>
        <p class="eyebrow">Keep it local</p>
        <h2 class="mt-3">Meet the businesses on your doorstep</h2>
      </div>
      <a href="/businesses" class="button-secondary">
        <Icon name="shop" className="h-4 w-4" />The business directory
      </a>
    </div>
    <BusinessCategoryGrid />
    <div
      class="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-brand-border pt-5 text-sm"
    >
      <p class="text-brand-muted">Part of the local story?</p>
      <a href="/add-business" class="link-subtle py-2">Add your business</a><a
        href="/submit-event"
        class="link-subtle py-2"
      >
        Share an event
      </a>
    </div>
  </div>
</section>

<style>
  .quick-link {
    display: grid;
    grid-template-columns: 1.25rem 1fr;
    column-gap: 0.75rem;
    padding: 0.85rem 0.25rem;
    align-items: center;
    font-size: 0.875rem;
    font-weight: 600;
    color: #17283d;
  }
  .quick-link :global(svg) {
    grid-row: span 2;
    color: #205d4b;
  }
  .quick-link-note {
    grid-column: 2;
    font-size: 0.75rem;
    font-weight: 400;
    color: #52637a;
  }
  .quick-link:hover {
    color: #073dff;
  }
  @media (max-width: 639px) {
    .home-support > a {
      padding: 1rem;
    }
    .weekend-teaser h2 {
      font-size: clamp(1.3rem, 6.4vw, 1.6rem);
    }
    .weekend-teaser p {
      display: none;
    }
    .weekend-teaser > span:first-child {
      padding: 0.25rem 0.5rem;
      gap: 0.3rem;
      font-size: 0.65rem;
      margin-bottom: 0.75rem;
    }
    .weekend-teaser > span:last-child {
      font-size: 0.75rem;
      line-height: 1.5;
      margin-top: 1rem;
    }
    .scenic-teaser {
      min-height: 14rem;
    }
    .scenic-teaser h2 {
      font-size: 1.5rem;
    }
    .scenic-teaser p {
      font-size: 0.65rem;
      line-height: 1.5;
    }
    .scenic-teaser span {
      font-size: 0.75rem;
      line-height: 1.5;
    }
    .home-guide-card {
      display: grid;
      grid-template-columns: 6.5rem minmax(0, 1fr);
    }
    .guide-card-media {
      height: 100%;
      aspect-ratio: auto;
    }
    .guide-card-copy {
      padding: 1rem;
    }
    .guide-card-copy h3 {
      font-size: 1.2rem;
    }
    .guide-card-copy :global(.body-copy-sm) {
      display: none;
    }
    .guide-card-copy :global(.eyebrow) {
      font-size: 0.65rem;
    }
  }
  @media (min-width: 1024px) {
    .home-lead-grid > div:last-child {
      grid-template-rows: 1.1fr 1fr;
    }
  }
</style>
