<script lang="ts">
  export let name:
    | "calendar"
    | "pin"
    | "clock"
    | "ticket"
    | "family"
    | "leaf"
    | "map"
    | "shop"
    | "mail"
    | "coffee"
    | "book"
    | "spark"
    | "heart" = "pin";
  export let className = "h-5 w-5";
  const paths = {
    calendar: [
      "M8 2v4m8-4v4M3 10h18",
      "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
      "M7 14h3m4 0h3m-10 4h3",
    ],
    pin: [
      "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z",
      "M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    ],
    clock: ["M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z", "M12 6v6l4 2"],
    ticket: [
      "M4 4h16v5a3 3 0 0 0 0 6v5H4v-5a3 3 0 0 0 0-6V4Z",
      "M14 4v3m0 3v4m0 3v3",
    ],
    family: [
      "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
      "M6 21v-3a6 6 0 0 1 12 0v3M4 8a2 2 0 0 1 0 4m16-4a2 2 0 0 0 0 4M2 20v-3a3 3 0 0 1 3-3m17 6v-3a3 3 0 0 0-3-3",
    ],
    leaf: ["M20 3C9 2 3 7 5 15s16 8 15-12Z", "M3 21 15 9"],
    map: ["m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3V5Zm6-3v17m6-14v17"],
    shop: [
      "M3 10V4h18v6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M4 13v8h16v-8M9 21v-7h6v7M9 4v6m6-6v6",
    ],
    mail: ["M3 5h18v14H3V5Z", "m3 5 9 8 9-8"],
    coffee: [
      "M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm12 0h2a3 3 0 0 1 0 6h-2M7 2v3m5-3v3M2 23h18",
    ],
    book: [
      "M12 5C8 2 4 3 2 4v16c3-1 6-1 10 1 4-2 7-2 10-1V4c-2-1-6-2-10 1Zm0 0v16",
    ],
    spark: ["m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z"],
    heart: [
      "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
    ],
  };
</script>

<svg
  class={className}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.7"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
>
  {#each paths[name] as d}<path {d} />{/each}
</svg>
