import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import { site } from "$data/site";
import { getResendFromEmail } from "$lib/server/resend";
import type { RequestEvent } from "@sveltejs/kit";

export type SubmissionKind = "event" | "business";
export type SubmissionState = {
  success?: boolean;
  error?: string;
  values?: Record<string, string>;
};
const photoLimit = 3 * 1024 * 1024;
const commonFields = [
  "name",
  "email",
  "title",
  "description",
  "address",
  "link",
  "photoCredit",
  "permission",
];
const eventFields = [
  "date",
  "endDate",
  "time",
  "venue",
  "price",
  "audience",
  "organiser",
];
const businessFields = ["category", "postcode", "telephone", "hours"];
const validDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value;

export function submissionAction(kind: SubmissionKind) {
  return async ({
    request,
    fetch,
  }: Pick<RequestEvent, "request" | "fetch">) => {
    if (Number(request.headers.get("content-length")) > 5 * 1024 * 1024) {
      return fail(413, { error: "Please use a photo smaller than 3 MB." });
    }
    let data: FormData;
    try {
      data = await request.formData();
    } catch {
      return fail(400, {
        error: "The form could not be read. Please try again.",
      });
    }
    if (data.get("website")) return { success: true };
    const fields = [
      ...commonFields,
      ...(kind === "event" ? eventFields : businessFields),
    ];
    const values = Object.fromEntries(
      fields.map((key) => [
        key,
        typeof data.get(key) === "string" ? String(data.get(key)).trim() : "",
      ]),
    );
    const invalid = (error: string, status = 400) =>
      fail(status, { error, values });
    if (Object.values(values).some((value) => value.length > 5000))
      return invalid("Please keep each field below 5,000 characters.");
    const required = [
      "name",
      "email",
      "title",
      "description",
      "address",
      ...(kind === "event"
        ? ["date", "venue", "price", "organiser"]
        : ["category", "postcode"]),
    ];
    if (required.some((key) => !values[key]))
      return invalid("Please complete all required fields.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      return invalid("Please enter a valid contact email address.");
    if (values.permission !== "yes")
      return invalid(
        "Please confirm you can share these details and any photo for publication.",
      );
    if (values.link) {
      try {
        if (!["http:", "https:"].includes(new URL(values.link).protocol))
          throw new Error();
      } catch {
        return invalid(
          "Please enter a full website or booking URL beginning with https:// or http://.",
        );
      }
    }
    if (kind === "event") {
      if (
        !validDate(values.date) ||
        (values.endDate && !validDate(values.endDate))
      )
        return invalid("Please enter a valid event date.");
      if (values.endDate && values.endDate < values.date)
        return invalid("The end date must be on or after the start date.");
      const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/London",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
      if ((values.endDate || values.date) < today)
        return invalid("Please submit an upcoming event.");
    } else if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(values.postcode))
      return invalid("Please enter a full UK postcode.");
    const photo = data.get("photo");
    const attachments: { filename: string; content: string }[] = [];
    if (photo instanceof File && photo.size) {
      if (photo.size > photoLimit)
        return invalid("Please use a photo smaller than 3 MB.");
      const bytes = Buffer.from(await photo.arrayBuffer());
      const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
      const png = bytes
        .subarray(0, 8)
        .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
      const webp =
        bytes.subarray(0, 4).toString() === "RIFF" &&
        bytes.subarray(8, 12).toString() === "WEBP";
      if (!jpeg && !png && !webp)
        return invalid("Please upload a JPG, PNG or WebP photo.");
      if (!values.photoCredit)
        return invalid(
          "Please provide a photo credit when attaching an image.",
        );
      attachments.push({
        filename: `submission-photo.${jpeg ? "jpg" : png ? "png" : "webp"}`,
        content: bytes.toString("base64"),
      });
    }
    if (!env.RESEND_API_KEY)
      return invalid(
        "Submissions are temporarily unavailable. Please try again later or email the team using the contact page.",
        503,
      );
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: getResendFromEmail(env.CONTACT_FROM_EMAIL),
          to: site.email,
          reply_to: values.email,
          subject: `Love Long Eaton: ${kind === "event" ? "Event submission" : "Business submission"}`,
          text: [
            "Submitted for editorial review",
            "",
            ...fields.map((key) => `${key}: ${values[key] || "Not supplied"}`),
          ].join("\n"),
          ...(attachments.length ? { attachments } : {}),
        }),
      });
      if (!response.ok)
        return invalid(
          "Your submission could not be sent. Please try again in a moment.",
          502,
        );
      return { success: true };
    } catch {
      return invalid(
        "Your submission could not be sent. Please try again in a moment.",
        502,
      );
    }
  };
}
