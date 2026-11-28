import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
const src = fileURLToPath(new URL("../src/lib/", import.meta.url));
const server = await createServer({
  configFile: false,
  plugins: [
    {
      name: "test-email-env",
      resolveId(id) {
        if (id === "$env/dynamic/private") return "\0test-email-env";
      },
      load(id) {
        if (id === "\0test-email-env")
          return 'export const env = { RESEND_API_KEY: "test-key" };';
      },
    },
  ],
  resolve: {
    alias: {
      $lib: src,
      $data: `${src}data`,
      $utils: `${src}utils`,
      $types: `${src}types`,
    },
  },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
});
try {
  const { eventMatchesDateRange, filterEvents } = await server.ssrLoadModule(
    "/src/lib/data/listings.ts",
  );
  const { getEventDateStamp } = await server.ssrLoadModule(
    "/src/lib/utils/event-presentation.ts",
  );
  const calendarNow = new Date("2026-11-28T12:00:00Z");
  assert.equal(
    getEventDateStamp({ date: "2026-12-01", isTbc: true }, calendarNow).value,
    "TBC",
  );
  assert.equal(
    getEventDateStamp(
      { recurrence: "weekly", dayOfWeek: "Saturday" },
      calendarNow,
    ).value,
    "Sat",
  );
  assert.equal(
    getEventDateStamp({ dates: ["2026-11-20", "2026-11-30"] }, calendarNow)
      .value,
    "30",
    "The stamp uses the next performance, not the first date",
  );
  assert.equal(
    getEventDateStamp(
      { dates: ["2026-11-28", "2026-11-30"], endTime: "09:00" },
      calendarNow,
    ).value,
    "30",
    "A finished session does not become the next date",
  );
  assert.equal(
    getEventDateStamp(
      { recurrence: "weekly", dates: ["2026-12-01"] },
      calendarNow,
    ).caption,
    "Next date",
    "Confirmed dates take precedence over a general recurrence",
  );
  assert.equal(
    getEventDateStamp(
      { dates: ["2026-08-14", "2026-08-15"] },
      new Date("2026-08-14T23:30:00Z"),
    ).value,
    "15",
    "The date stamp follows the London calendar through BST",
  );
  const now = new Date("2026-11-28T12:00:00Z");
  const multi = { date: "2026-12-03", endDate: "2026-12-06" };
  assert.equal(
    eventMatchesDateRange(multi, "2026-12-05", "2026-12-05", now),
    true,
  );
  assert.equal(eventMatchesDateRange(multi, "2026-12-07", "", now), false);
  assert.equal(
    eventMatchesDateRange(
      { ...multi, isTbc: true },
      "2026-12-05",
      "2026-12-05",
      now,
    ),
    false,
    "TBC listings do not claim a confirmed date",
  );
  const performances = { dates: ["2026-12-01", "2026-12-05"] };
  assert.equal(
    eventMatchesDateRange(performances, "2026-12-02", "2026-12-04", now),
    false,
    "A gap between performances is not an event day",
  );
  assert.equal(
    eventMatchesDateRange(performances, "2026-12-05", "2026-12-05", now),
    true,
  );
  const weekly = {
    recurrence: "weekly",
    daysOfWeek: ["Tuesday", "Saturday"],
    date: "2026-11-01",
    endDate: "2026-12-05",
  };
  assert.equal(
    eventMatchesDateRange(weekly, "2026-12-01", "2026-12-01", now),
    true,
  );
  assert.equal(
    eventMatchesDateRange(weekly, "2026-12-02", "2026-12-04", now),
    false,
  );
  assert.equal(
    eventMatchesDateRange(weekly, "2026-12-06", "2026-12-12", now),
    false,
    "Weekly sessions respect their final date",
  );
  assert.equal(
    eventMatchesDateRange(
      { recurrence: "monthly", dayOfWeek: "Saturday" },
      "2026-12-05",
      "2026-12-05",
      now,
    ),
    false,
    "Do not invent a monthly occurrence",
  );
  assert.equal(
    eventMatchesDateRange({}, "2026-12-01", "", now),
    false,
    "Undated activities do not match a confirmed date filter",
  );
  assert.equal(eventMatchesDateRange(weekly, "garbage", "", now), false);
  assert.equal(eventMatchesDateRange(weekly, "2026-02-30", "", now), false);
  assert.equal(
    eventMatchesDateRange(weekly, "2026-12-05", "2026-12-01", now),
    false,
  );
  const base = {
    title: "Local event",
    category: "Activities",
    excerpt: "",
    description: [],
  };
  const items = [
    {
      ...base,
      id: "free-family",
      price: "Free — book ahead",
      audience: "Families",
    },
    { ...base, id: "paid", price: "£12", audience: "Adults only" },
    { ...base, id: "unknown" },
    { ...base, id: "fifty-pence", price: "£0.50" },
    { ...base, id: "zero", price: "£0.00" },
  ];
  assert.deepEqual(
    filterEvents(items, { cost: "free", family: true }).map((x) => x.id),
    ["free-family"],
  );
  assert.deepEqual(
    filterEvents(items, { cost: "paid" }).map((x) => x.id),
    ["paid", "fifty-pence"],
  );
  assert.deepEqual(
    filterEvents(items, { cost: "free" }).map((x) => x.id),
    ["free-family", "zero"],
  );
  assert.equal(
    filterEvents(items).length,
    5,
    "Unknown prices stay visible with no price filter",
  );
  const { mapLocations, directionsHref } = await server.ssrLoadModule(
    "/src/lib/data/map.ts",
  );
  const { businesses } = await server.ssrLoadModule(
    "/src/lib/data/businesses.ts",
  );
  assert.equal(
    mapLocations.filter((x) => x.type === "business").length,
    businesses.length,
  );
  assert.equal(mapLocations.filter((x) => x.type === "place").length, 3);
  assert.equal(
    new Set(mapLocations.map((x) => x.id)).size,
    mapLocations.length,
  );
  assert.ok(mapLocations.filter((x) => x.lat != null).length >= 18);
  for (const item of mapLocations) {
    if (item.lat != null)
      assert.ok(
        item.lat > 52.86 &&
          item.lat < 52.94 &&
          item.lng > -1.33 &&
          item.lng < -1.23,
      );
    assert.ok(item.href.startsWith("/"));
    assert.equal(
      new URL(directionsHref(item)).searchParams.get("destination"),
      `${item.title}${item.type === "business" ? ", " + item.address : ", Long Eaton"}`,
    );
  }
  const { submissionAction } = await server.ssrLoadModule(
    "/src/lib/server/submissions.ts",
  );
  let sent = [];
  const submit = async (
    kind,
    fields,
    photo,
    response = new Response("{}", { status: 200 }),
  ) => {
    const data = new FormData();
    for (const [key, value] of Object.entries(fields)) data.set(key, value);
    if (photo) data.set("photo", photo, "test-photo.png");
    return submissionAction(kind)({
      request: new Request("https://example.test/" + kind, {
        method: "POST",
        body: data,
      }),
      fetch: async (url, options) => {
        assert.equal(url, "https://api.resend.com/emails");
        sent.push(JSON.parse(options.body));
        return response;
      },
    });
  };
  const event = {
    name: "Tester",
    email: "person@example.test",
    title: "Community day",
    description: "Local event",
    address: "Long Eaton",
    date: "2099-12-01",
    venue: "Community hall",
    organiser: "Local group",
    price: "Free",
    permission: "yes",
    link: "https://example.test/event",
  };
  const business = {
    name: "Tester",
    email: "person@example.test",
    title: "Test business",
    description: "Local business",
    address: "Long Eaton",
    category: "Shop",
    postcode: "NG10 1HH",
    permission: "yes",
  };
  assert.equal((await submit("event", event)).success, true);
  assert.match(sent[0].text, /venue: Community hall/);
  assert.equal(sent[0].reply_to, event.email);
  assert.equal((await submit("business", business)).success, true);
  assert.match(sent[1].text, /postcode: NG10 1HH/);
  assert.equal(
    (await submit("event", { ...event, email: "invalid" })).status,
    400,
  );
  assert.equal(
    (await submit("event", { ...event, date: "2099-02-30" })).status,
    400,
  );
  assert.equal(
    (await submit("event", { ...event, endDate: "2099-11-01" })).status,
    400,
  );
  assert.equal(
    (await submit("event", { ...event, date: "2000-01-01" })).status,
    400,
  );
  assert.equal(
    (await submit("business", { ...business, postcode: "invalid" })).status,
    400,
  );
  assert.equal(
    (await submit("business", { ...business, link: "javascript:alert(1)" }))
      .status,
    400,
  );
  assert.equal(
    (await submit("business", { ...business, permission: "" })).status,
    400,
  );
  const png = new File(
    [
      Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Zl1kAAAAASUVORK5CYII=",
        "base64",
      ),
    ],
    "pixel.png",
    { type: "image/png" },
  );
  assert.equal(
    (
      await submit(
        "business",
        { ...business, photoCredit: "Test photographer" },
        png,
      )
    ).success,
    true,
  );
  assert.equal(sent.at(-1).attachments[0].filename, "submission-photo.png");
  assert.equal(
    (await submit("business", business, png)).status,
    400,
    "Photos require a credit",
  );
  assert.equal(
    (
      await submit(
        "business",
        { ...business, photoCredit: "Tester" },
        new File(["<script>bad</script>"], "fake.png", { type: "image/png" }),
      )
    ).status,
    400,
    "Reject a spoofed image MIME type",
  );
  assert.equal(
    (
      await submit(
        "business",
        business,
        new File([new Uint8Array(3 * 1024 * 1024 + 1)], "large.png"),
      )
    ).status,
    400,
  );
  const count = sent.length;
  assert.equal(
    (await submit("business", { ...business, website: "spam" })).success,
    true,
  );
  assert.equal(sent.length, count, "Honeypot submissions do not send email");
  const failure = await submit(
    "event",
    event,
    undefined,
    new Response("{}", { status: 500 }),
  );
  assert.equal(failure.status, 502);
  assert.equal(
    failure.data.values.title,
    event.title,
    "Failed delivery preserves form values",
  );
  console.log(
    `Feature checks passed: date/price/family filters, ${mapLocations.length} map listings, and submission validation with mocked email delivery.`,
  );
} finally {
  await server.close();
}
