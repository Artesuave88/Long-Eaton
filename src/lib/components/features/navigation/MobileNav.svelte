<script lang="ts">
  import { page } from "$app/stores";
  import { navigation } from "$data/site";
  export let open = false;
</script>

{#if open}
  <nav
    id="mobile-navigation"
    class="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-brand-border bg-white px-5 pb-5 pt-3 xl:hidden"
    aria-label="Mobile"
  >
    <div class="mx-auto grid max-w-shell grid-cols-2 gap-1">
      {#each navigation.primary as link}
        <a
          href={link.href}
          aria-current={$page.url.pathname === link.href ? "page" : undefined}
          on:click={() => (open = false)}
          class="rounded-lg px-3 py-3 text-sm font-semibold text-brand-text hover:bg-brand-section"
        >
          {link.label}
        </a>
      {/each}
      <a
        href="/map"
        on:click={() => (open = false)}
        class="rounded-lg px-3 py-3 text-sm font-semibold text-brand-forest"
      >
        Explore the map
      </a>
      <a
        href="/submit-event"
        on:click={() => (open = false)}
        class="rounded-lg px-3 py-3 text-sm font-semibold text-brand-text"
      >
        Submit an event
      </a>
      <a
        href="/add-business"
        on:click={() => (open = false)}
        class="rounded-lg px-3 py-3 text-sm font-semibold text-brand-text"
      >
        Add your business
      </a>
    </div>
    <a
      href={navigation.donate.href}
      on:click={() => (open = false)}
      class="button-primary mt-3 w-full"
    >
      {navigation.donate.label}
    </a>
  </nav>
{/if}
