<script lang="ts">
  export let eyebrow: string;
  export let title: string;
  export let copy: string;
  export let imageSrc: string;
  export let imageAlt: string;
  export let tone: "forest" | "blue" = "forest";
</script>

<div
  class={`hero-panel on-dark relative isolate overflow-hidden px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-12 lg:py-16 ${tone === "forest" ? "bg-brand-forest" : "bg-brand-primaryDark"}`}
>
  <img
    src={imageSrc}
    alt={imageAlt}
    fetchpriority="high"
    class="absolute inset-0 -z-20 h-full w-full object-cover object-center"
  />
  <div class="photo-scrim absolute inset-0 -z-10"></div>
  <div class="max-w-2xl">
    <p class="eyebrow text-white/85">{eyebrow}</p>
    <h1 class="mt-4 max-w-[18ch] text-white">{title}</h1>
    <p class="mt-5 max-w-xl text-base leading-7 text-white/90">{copy}</p>
    <slot />
  </div>
</div>
