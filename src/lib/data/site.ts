export const site = {
  name: "Love Long Eaton",
  tagline: "A local guide to what's on, where to go and who's in Long Eaton.",
  url: "https://www.lovelongeaton.com",
  email: "Lovelongeatonwebsite@gmail.com",
  phone: "",
  address: "",
};

const links = [
  { href: "/", label: "Home" },
  { href: "/things-to-do", label: "Things to do" },
  { href: "/events", label: "Events" },
  { href: "/discover-long-eaton", label: "Places" },
  { href: "/guides", label: "Guides" },
  { href: "/businesses", label: "Businesses" },
  { href: "/jobs", label: "Jobs" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
	{ href: "/editorial-policy", label: "Editorial policy" },
	{ href: "/privacy", label: "Privacy" },
  { href: "/map", label: "Map" },
  { href: "/submit-event", label: "Submit an event" },
  { href: "/add-business", label: "Add your business" },
  { href: "/contact", label: "Contact" },
];

const primaryNavHrefs = new Set([
  "/things-to-do",
  "/events",
  "/guides",
  "/businesses",
  "/jobs",
  "/news",
  "/contact",
]);

export const navigation = {
  all: links,
  primary: links.filter((link) => primaryNavHrefs.has(link.href)),
  footer: links,
  donate: { href: "/donate", label: "Donate" },
};
