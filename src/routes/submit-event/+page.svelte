<script lang="ts">
  import SubmissionForm from "$lib/components/features/submissions/SubmissionForm.svelte";
  import type { ActionData } from "./$types";
  export let form: ActionData;
</script>

<svelte:head>
  <title>Submit a local event | Love Long Eaton</title>
  <meta
    name="description"
    content="Share a date for the local calendar. Send us the venue, timing and booking details so we can review your event."
  />
</svelte:head>
<section class="section-surface">
  <div class="container-shell section-space max-w-3xl">
    <p class="eyebrow">Get involved</p>
    <h1 class="mt-3 text-brand-text">Submit a local event</h1>
    <p class="body-copy mt-5 mb-8">
      Share a date for the local calendar. Send us the venue, timing and booking
      details so we can review your event.
    </p>
    <SubmissionForm kind="event" {form} />
  </div>
</section>
