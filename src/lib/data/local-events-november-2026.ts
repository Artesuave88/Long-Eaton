import type { EventItem } from "$types/content";

// Reviewed 23 November 2026 against the linked organiser/booking sources.
// Venue photographs and logos are labelled as such, rather than as show artwork.
const theatreEvents: EventItem[] = [
  {
    id: "event-knees-up-2026-11-28",
    slug: "knees-up-mother-brown-duchess-theatre-28-november-2026",
    title: "Knees-Up Mother Brown — Johnny Victory",
    date: "2026-11-28",
    time: "7:30–10pm",
    startTime: "19:30",
    endTime: "22:00",
    performer: "Johnny Victory",
    price: "£13 — check booking fees",
    category: "Entertainment / Music",
    excerpt: "A vintage singalong evening with Johnny Victory, from music hall songs to wartime favourites and hits of the 1950s and 1960s.",
    description: ["Audience participation and familiar songs are central to this nostalgic variety show."],
    sourceUrl: "https://www.ticketsource.com/chatsworth/knees-up-mother-brown-johnny-victory-vintage-entertainer/e-pdzelk",
    imageLabel: "Duchess Theatre — venue photograph",
    imageStyle: "bg-brand-section"
  }
].map((event): EventItem => ({
  location: "Duchess Theatre & Chatsworth Arts Centre, West Gate, Long Eaton, NG10 1EF",
  organiser: "Duchess Theatre & Chatsworth Arts Centre",
  imageSrc: "/duchess-theatre-exterior.jpg",
  imageAlt: "Exterior of the Duchess Theatre & Chatsworth Arts Centre in Long Eaton",
  relatedLinks: [{ href: "/businesses/duchess-theatre-chatsworth-arts-centre", label: "About the venue" }],
  checkedOn: "2026-11-23",
  ...event,
  ticketUrl: event.sourceUrl,
  sources: [{ label: "Duchess Theatre — official TicketSource event details", href: event.sourceUrl }]
}));

export const novemberEvents: EventItem[] = [...theatreEvents];
