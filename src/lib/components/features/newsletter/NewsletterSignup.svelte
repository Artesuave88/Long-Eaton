<script lang="ts">
  import Icon from "../../ui/Icon.svelte";
  export let form:
    | {
        newsletterSuccess?: boolean;
        newsletterError?: string;
        newsletterEmail?: string;
      }
    | null
    | undefined = undefined;
  export let source: "home" | "event" | "guide" = "home";
  export let embedded = false;
  export let heading = "Never miss what’s happening in Long Eaton";
  export let eyebrow = "Your local events guides";
  export let buttonLabel = "Send me the local guides";

  const headingId = `newsletter-${source}-heading`;
  const websiteId = `newsletter-${source}-website`;
  const emailId = `newsletter-${source}-email`;
</script>

<section
  id={`newsletter-${source}`}
  class="section-surface scroll-mt-24"
  aria-labelledby={headingId}
>
  <div class:container-shell={!embedded} class="py-8">
    <div
      class="on-dark overflow-hidden rounded-2xl border border-brand-primaryDark bg-brand-primaryDark text-white shadow-card"
    >
      <div
        class="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-10"
      >
        <div>
          <p
            class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7DCA6]"
          >
            <Icon name="mail" className="h-4 w-4" />{eyebrow}
          </p>
          <h2 id={headingId} class="mt-3 text-3xl text-white sm:text-4xl">
            {heading}
          </h2>
          <p class="mt-3 text-sm text-white/75">
            Thursday weekend plans. Sunday week-ahead ideas.
          </p>
        </div>

        {#if form?.newsletterSuccess}
          <div
            class="rounded-xl border border-emerald-300/30 bg-emerald-400/15 p-5"
            role="status"
          >
            <p class="font-semibold text-white">You’re on the list!</p>
            <p class="mt-1 text-sm text-white/75">
              Look out for your Thursday weekend guide and Sunday week ahead
              roundup.
            </p>
          </div>
        {:else}
          <form method="POST" action="?/subscribe" class="space-y-3">
            <input name="source" type="hidden" value={source} />
            <div class="hidden" aria-hidden="true">
              <label for={websiteId}>Website</label>
              <input
                id={websiteId}
                name="website"
                type="text"
                tabindex="-1"
                autocomplete="off"
              />
            </div>
            <div class="flex flex-col gap-3 sm:flex-row">
              <label for={emailId} class="sr-only">Email address</label>
              <input
                id={emailId}
                name="email"
                type="email"
                value={form?.newsletterEmail ?? ""}
                placeholder="Your email address"
                autocomplete="email"
                inputmode="email"
                required
                class="min-h-12 min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-base text-brand-text placeholder:text-slate-500 focus:border-sky-300 focus:ring-sky-300/30"
              />
              <button
                type="submit"
                class="min-h-12 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-primaryDark transition hover:bg-sky-50"
              >
                {buttonLabel}
              </button>
            </div>
            <label
              class="flex items-start gap-2 text-sm leading-6 text-white/80"
            >
              <input
                name="consent"
                value="yes"
                type="checkbox"
                required
                class="mt-1 rounded border-white/30 text-brand-primary focus:ring-sky-300"
              />
              <span>
                I’d like to receive Love Long Eaton’s email roundups.
                Unsubscribe at any time.
              </span>
            </label>
            {#if form?.newsletterError}
              <p
                class="rounded-lg bg-red-400/15 px-3 py-2 text-sm text-red-100"
                role="alert"
              >
                {form.newsletterError}
              </p>
            {/if}
          </form>
        {/if}
      </div>
    </div>
  </div>
</section>
