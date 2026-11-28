<script lang="ts">
  import { page } from "$app/stores";
  import { navigation } from "$data/site";
  import MobileNav from "./MobileNav.svelte";
  import WeatherWidget from "./WeatherWidget.svelte";
  import Icon from "../../ui/Icon.svelte";
  let open = false;
  let menuButton: HTMLButtonElement;
  function closeOnEscape(event: KeyboardEvent) {
    if (open && event.key === "Escape") {
      open = false;
      menuButton?.focus();
    }
  }
</script>

<svelte:window on:keydown={closeOnEscape} />
<header
  class="sticky top-0 z-50 border-b border-brand-border bg-white/95 shadow-sm backdrop-blur-md"
>
  <div
    class="hidden border-b border-brand-border/70 bg-brand-background sm:block"
  >
    <div
      class="container-shell flex min-h-9 items-center justify-between gap-4 text-xs text-brand-muted"
    >
      <p>Your town. Your local guide.</p>
      <div class="flex items-center gap-5">
        <a
          href="/map"
          class="inline-flex items-center gap-1.5 py-2 font-semibold hover:text-brand-primary"
        >
          <Icon name="map" className="h-3.5 w-3.5" /> Explore the map
        </a>
        <a href="/submit-event" class="py-2 hover:text-brand-primary">
          Submit an event
        </a>
        <a
          href="/add-business"
          class="hidden py-2 hover:text-brand-primary md:block"
        >
          Add your business
        </a>
      </div>
    </div>
  </div>
  <div class="container-shell flex min-h-20 items-center justify-between gap-4">
    <a href="/" class="shrink-0" aria-label="Love Long Eaton home">
      <img
        src="/le-logo-transparent.png"
        alt="Love Long Eaton"
        width="176"
        height="82"
        class="brand-logo"
      />
    </a>
    <div class="ml-auto flex items-center gap-3">
      <div class="hidden sm:block"><WeatherWidget /></div>
      <nav class="hidden items-center gap-1 xl:flex" aria-label="Primary">
        {#each navigation.primary as link}
          <a
            href={link.href}
            aria-current={$page.url.pathname === link.href ||
            $page.url.pathname.startsWith(link.href + "/")
              ? "page"
              : undefined}
            class="nav-link rounded-lg px-3 py-2.5 text-sm font-medium text-brand-muted hover:bg-brand-section hover:text-brand-primary"
          >
            {link.label}
          </a>
        {/each}
        <a href={navigation.donate.href} class="button-primary ml-3">
          <Icon name="heart" className="h-4 w-4" />{navigation.donate.label}
        </a>
      </nav>
      <button
        bind:this={menuButton}
        type="button"
        class="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-brand-border text-brand-primaryDark xl:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation"
        on:click={() => (open = !open)}
      >
        <span class="h-0.5 w-5 bg-current"></span><span
          class="h-0.5 w-5 bg-current"
        ></span><span class="h-0.5 w-5 bg-current"></span>
      </button>
    </div>
  </div>
  <MobileNav bind:open />
</header>

<style>
  .nav-link[aria-current="page"] {
    color: #073dff;
    background: #eef2ff;
  }
</style>
