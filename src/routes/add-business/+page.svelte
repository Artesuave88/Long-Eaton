<script lang="ts">
  import SubmissionForm from "$lib/components/features/submissions/SubmissionForm.svelte";
  import type { ActionData } from "./$types";
  export let form: ActionData;
</script>

<svelte:head>
  <title>Add your business | Love Long Eaton</title>
  <meta
    name="description"
    content="Help neighbours find your business. Send us your public details and a photo for the local directory."
  />
</svelte:head>
<section class="section-surface">
  <div class="container-shell section-space max-w-3xl">
    <p class="eyebrow">Get involved</p>
    <h1 class="mt-3 text-brand-text">Add your business</h1>
    <p class="body-copy mt-5 mb-8">
      Help neighbours find your business. Send us your public details and a
      photo for the local directory.
    </p>
    <SubmissionForm kind="business" {form} />
  </div>
</section>
