<script lang="ts">
  import { navigation, site } from "$data/site";
  import Icon from "../../ui/Icon.svelte";
</script>

<footer class="on-dark bg-brand-primaryDark text-white">
  <div
    class="container-shell grid gap-9 py-10 sm:py-14 md:grid-cols-[1.05fr_1.2fr_0.9fr] lg:gap-16"
  >
    <div>
      <a
        href="/"
        class="inline-flex rounded-xl bg-white p-1"
        aria-label="Love Long Eaton home"
      >
        <img
          src="/le-logo-transparent.png"
          alt="Love Long Eaton"
          class="brand-logo"
          width="176"
          height="82"
          loading="lazy"
        />
      </a>
      <p class="mt-5 max-w-xs font-display text-2xl leading-tight text-white">
        A little more connected.<br />A little more local.
      </p>
      <p class="mt-4 max-w-xs text-sm leading-6 text-white/70">
        Local events, independent businesses and good places to go. Made for
        life around Long Eaton.
      </p>
    </div>
    <div>
      <h2
        class="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/60"
      >
        Explore Long Eaton
      </h2>
      <nav class="mt-4 grid grid-cols-2 gap-x-5 gap-y-1" aria-label="Footer">
        {#each navigation.footer as link}<a
            href={link.href}
            class="py-1.5 text-sm text-white/85 hover:text-white hover:underline underline-offset-4"
          >
            {link.label}
          </a>{/each}
      </nav>
    </div>
    <div>
      <h2
        class="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/60"
      >
        Be part of it
      </h2>
      <p class="mt-5 text-sm leading-7 text-white/75">
        Know a good event? Run a local business? We’d love to hear from you.
      </p>
      <a href="/contact" class="button-light mt-5">
        <Icon name="mail" className="h-4 w-4" />Get in touch
      </a>
      <p class="mt-5 break-words text-sm text-white/75">
        <a
          href={`mailto:${site.email}`}
          class="underline decoration-white/30 underline-offset-4 hover:text-white"
        >
          {site.email}
        </a>
      </p>
      <a
        href={navigation.donate.href}
        class="mt-5 inline-flex items-center gap-2 py-2 text-sm font-semibold text-white"
      >
        <Icon name="heart" className="h-4 w-4" />Support Love Long Eaton
      </a>
    </div>
  </div>
  <div class="border-t border-white/15">
    <div
      class="container-shell flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/60"
    >
      <p>Love Long Eaton · Your local guide</p>
      <p>
        Site built by <a
          href="https://www.midasweb.org/"
          target="_blank"
          rel="noreferrer"
          class="text-white/80 underline underline-offset-4"
        >
          Midas Web
        </a>
      </p>
    </div>
  </div>
</footer>
