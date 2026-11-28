<script lang="ts">
  import { enhance } from "$app/forms";
  import { tick } from "svelte";
  import type {
    SubmissionKind,
    SubmissionState,
  } from "$lib/server/submissions";
  export let kind: SubmissionKind;
  export let form: SubmissionState | null = null;
  let submitting = false;
  let errorSummary: HTMLDivElement;
  $: event = kind === "event";
  $: values = form?.values ?? {};
</script>

{#if form?.success}
  <div class="surface-card p-7" role="status">
    <h2 class="text-2xl text-brand-text">Thanks for your submission</h2>
    <p class="body-copy mt-4">
      Your {event ? "event" : "business"} details have been sent to the team. We’ll
      review them before publication and contact you if we need anything else.
    </p>
    <a href={event ? "/events" : "/businesses"} class="button-primary mt-6">
      Browse {event ? "events" : "businesses"}
    </a>
  </div>
{:else}
  <form
    method="POST"
    enctype="multipart/form-data"
    class="surface-card space-y-7 p-6 sm:p-8"
    use:enhance={() => {
      submitting = true;
      return async ({ update, result }) => {
        submitting = false;
        await update({ reset: false });
        if (result.type === "failure") {
          await tick();
          errorSummary?.focus();
        }
      };
    }}
  >
    {#if form?.error}<div
        bind:this={errorSummary}
        role="alert"
        tabindex="-1"
        class="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
      >
        {form.error}
      </div>{/if}
    <div class="hidden" aria-hidden="true">
      <label for="website">Leave this blank</label><input
        id="website"
        name="website"
        tabindex="-1"
        autocomplete="off"
      />
    </div>
    <p class="text-sm text-brand-muted">Fields marked * are required.</p>
    <fieldset class="space-y-5">
      <legend class="mb-4 text-xl font-semibold text-brand-text">
        Your contact details
      </legend>
      <p class="text-sm text-brand-muted">
        Your contact name and email are for the team to follow up.
      </p>
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="name" class="mb-2 block text-sm font-semibold">
            Your name *
          </label><input
            id="name"
            name="name"
            value={values.name ?? ""}
            autocomplete="name"
            maxlength="200"
            required
            class="field-input"
          />
        </div>
        <div>
          <label for="email" class="mb-2 block text-sm font-semibold">
            Contact email *
          </label><input
            id="email"
            name="email"
            type="email"
            value={values.email ?? ""}
            autocomplete="email"
            maxlength="254"
            required
            class="field-input"
          />
        </div>
      </div>
    </fieldset>
    <fieldset class="space-y-5">
      <legend class="mb-4 text-xl font-semibold text-brand-text">
        {event ? "Event" : "Business"} details
      </legend>
      <div>
        <label for="title" class="mb-2 block text-sm font-semibold">
          {event ? "Event title" : "Business name"} *
        </label><input
          id="title"
          name="title"
          value={values.title ?? ""}
          maxlength="200"
          required
          class="field-input"
        />
      </div>
      {#if event}
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="date" class="mb-2 block text-sm font-semibold">
              Start date *
            </label><input
              id="date"
              name="date"
              type="date"
              value={values.date ?? ""}
              required
              class="field-input"
            />
          </div>
          <div>
            <label for="endDate" class="mb-2 block text-sm font-semibold">
              End date (if different)
            </label><input
              id="endDate"
              name="endDate"
              type="date"
              value={values.endDate ?? ""}
              class="field-input"
            />
          </div>
        </div>
        <div>
          <label for="time" class="mb-2 block text-sm font-semibold">
            Times or recurring schedule
          </label><input
            id="time"
            name="time"
            value={values.time ?? ""}
            maxlength="500"
            placeholder="For example, 10am–2pm; every Saturday"
            class="field-input"
          />
        </div>
        <div>
          <label for="venue" class="mb-2 block text-sm font-semibold">
            Venue name *
          </label><input
            id="venue"
            name="venue"
            value={values.venue ?? ""}
            maxlength="200"
            required
            class="field-input"
          />
        </div>
        <div>
          <label for="organiser" class="mb-2 block text-sm font-semibold">
            Organiser *
          </label><input
            id="organiser"
            name="organiser"
            value={values.organiser ?? ""}
            maxlength="200"
            required
            class="field-input"
          />
        </div>
      {:else}
        <div>
          <label for="category" class="mb-2 block text-sm font-semibold">
            Business category *
          </label><input
            id="category"
            name="category"
            value={values.category ?? ""}
            maxlength="200"
            placeholder="For example, café, florist or electrician"
            required
            class="field-input"
          />
        </div>
      {/if}
      <div>
        <label for="address" class="mb-2 block text-sm font-semibold">
          {event
            ? "Venue address and postcode"
            : "Business address or service area"} *
        </label><textarea
          id="address"
          name="address"
          rows="2"
          maxlength="1000"
          required
          class="field-input">{values.address ?? ""}</textarea
        >
      </div>
      {#if event}
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="price" class="mb-2 block text-sm font-semibold">
              Price *
            </label><input
              id="price"
              name="price"
              value={values.price ?? ""}
              maxlength="500"
              placeholder="Free, or ticket prices and booking fees"
              required
              class="field-input"
            />
          </div>
          <div>
            <label for="audience" class="mb-2 block text-sm font-semibold">
              Who is it for?
            </label><input
              id="audience"
              name="audience"
              value={values.audience ?? ""}
              maxlength="500"
              placeholder="Age guidance, families or adults"
              class="field-input"
            />
          </div>
        </div>
      {:else}
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="postcode" class="mb-2 block text-sm font-semibold">
              Postcode *
            </label><input
              id="postcode"
              name="postcode"
              value={values.postcode ?? ""}
              autocomplete="postal-code"
              maxlength="10"
              required
              class="field-input"
            />
          </div>
          <div>
            <label for="telephone" class="mb-2 block text-sm font-semibold">
              Public phone number
            </label><input
              id="telephone"
              name="telephone"
              type="tel"
              value={values.telephone ?? ""}
              maxlength="50"
              class="field-input"
            />
          </div>
        </div>
        <div>
          <label for="hours" class="mb-2 block text-sm font-semibold">
            Opening hours
          </label><textarea
            id="hours"
            name="hours"
            rows="3"
            maxlength="2000"
            class="field-input">{values.hours ?? ""}</textarea
          >
        </div>
      {/if}
      <div>
        <label for="link" class="mb-2 block text-sm font-semibold">
          {event ? "Official event or booking link" : "Website or social page"}
        </label><input
          id="link"
          name="link"
          type="url"
          value={values.link ?? ""}
          maxlength="2000"
          placeholder="https://"
          class="field-input"
        />
      </div>
      <div>
        <label for="description" class="mb-2 block text-sm font-semibold">
          Description *
        </label><textarea
          id="description"
          name="description"
          rows="6"
          maxlength="5000"
          required
          class="field-input">{values.description ?? ""}</textarea
        >
        <p class="mt-2 text-sm text-brand-muted">
          Include useful details such as accessibility, parking and anything
          visitors should know.
        </p>
      </div>
    </fieldset>
    <fieldset class="space-y-5">
      <legend class="mb-4 text-xl font-semibold text-brand-text">
        Photo (optional)
      </legend>
      <div>
        <label for="photo" class="mb-2 block text-sm font-semibold">
          Upload a photo
        </label><input
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-describedby="photo-help"
          class="block w-full text-sm"
        />
        <p id="photo-help" class="mt-2 text-sm text-brand-muted">
          JPG, PNG or WebP, up to 3 MB. Please only upload an image you have
          permission to share.
        </p>
      </div>
      <div>
        <label for="photoCredit" class="mb-2 block text-sm font-semibold">
          Photo credit (required with a photo)
        </label><input
          id="photoCredit"
          name="photoCredit"
          value={values.photoCredit ?? ""}
          maxlength="200"
          class="field-input"
        />
      </div>
    </fieldset>
    <label class="flex items-start gap-3 text-sm leading-6">
      <input
        type="checkbox"
        name="permission"
        value="yes"
        checked={values.permission === "yes"}
        required
        class="mt-1 rounded"
      /><span>
        I can share these details and any attached photo for publication on Love
        Long Eaton. *
      </span>
    </label>
    <p class="text-sm text-brand-muted">
      Submissions are reviewed before publication. Read our <a
        href="/privacy"
        class="link-subtle"
      >
        privacy policy
      </a>
      and <a href="/editorial-policy" class="link-subtle">editorial policy</a>.
    </p>
    <button
      type="submit"
      disabled={submitting}
      class="button-primary disabled:opacity-60"
    >
      {submitting
        ? "Sending…"
        : event
          ? "Submit event for review"
          : "Submit business for review"}
    </button>
  </form>
{/if}
