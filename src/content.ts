export type Product = {
  name: string;
  image: string;
  alt: string;
  description: string;
};
type Schedule = { days: string[]; opens: string; closes: string };
type Holiday = {
  date: string;
  hours: Pick<Schedule, "opens" | "closes"> | null;
};
type Bakery = {
  name: string;
  founded: number;
  address: { street: string; city: string; region: string; zip: string };
  telephone: string;
  hours: Schedule;
  timezone: string;
  facebook: string;
  holidays: Holiday[];
  announcement: string | null;
  ordering: string;
  selection: string;
  products: Product[];
};

export const shop: Bakery = {
  name: "Swiss Pastry Shop",
  founded: 1973,
  address: {
    street: "3936 W Vickery Blvd",
    city: "Fort Worth",
    region: "TX",
    zip: "76107",
  },
  telephone: "+18177325661",
  hours: {
    days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "17:00",
  },
  timezone: "America/Chicago",
  facebook: "https://www.facebook.com/swisspastryshop/",
  holidays: [], // Local dates, e.g. {date:"2027-01-01",hours:null} for a closure.
  announcement: null,
  ordering:
    "Call or stop by to order a cake. Tell us what you’re celebrating and when you’d like to pick it up. We’ll talk through the selection with you. Around the holidays, a little extra notice helps.",
  selection:
    "Our selection changes throughout the day and with the seasons. Give us a call to see what’s in the case.",
  products: [
    {
      name: "Butter Croissant",
      image: "croissant",
      alt: "A torn butter croissant with soft, airy layers on bakery paper",
      description:
        "A golden shell that flakes at the first touch. Pull it apart for the soft, buttery folds inside.",
    },
    {
      name: "Chocolate Éclair",
      image: "eclair",
      alt: "A cream-filled éclair with dark chocolate icing in an open pastry box",
      description:
        "A ribbon of chocolate on top, a generous ruffle of cream in the middle.",
    },
    {
      name: "Cream Puff",
      image: "puff",
      alt: "Golden choux pastry split and filled with whipped cream",
      description:
        "A light choux shell, a billow of cream and a little powdered sugar for your sleeve.",
    },
    {
      name: "Cinnamon Roll",
      image: "roll",
      alt: "Lightly glazed cinnamon rolls on a bakery sheet pan",
      description:
        "Follow the swirl of cinnamon all the way to the soft center. Or start there.",
    },
    {
      name: "Pecan Pie",
      image: "pie",
      alt: "A wedge of pecan pie showing its golden crust and deep amber filling",
      description:
        "A flaky crust, a soft, rich middle and a whole lot of pecans.",
    },
    {
      name: "Espresso",
      image: "coffee",
      alt: "Espresso in a white cup with a croissant nearby",
      description:
        "A short, strong cup to go with something sweet. Stay a while.",
    },
  ],
};
const { telephone, address, hours } = shop;
export const phone = telephone.replace(
  /^\+1(\d{3})(\d{3})(\d{4})$/,
  "($1) $2-$3",
);
export const tel = "tel:" + telephone;
export const city = address.city + ", " + address.region + " " + address.zip;
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(address.street + ", " + city);
export const nav = [
  ["black-forest", "The Black Forest"],
  ["pastry-case", "Pastry Case"],
  ["story", "Our Story"],
  ["visit", "Visit Us"],
];
export const formatTime = (time: string) => {
  const [h, m] = time.split(":");
  return (+h % 12 || 12) + ":" + m + (+h >= 12 ? " PM" : " AM");
};
const week = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const indices = hours.days.map((day) => week.indexOf(day));
export const days =
  indices.length > 2 && indices.every((n, i) => n === indices[0] + i)
    ? hours.days[0] + "–" + hours.days.at(-1)
    : hours.days.join(", ");
export const closed = week
  .filter((day) => !hours.days.includes(day))
  .join(" & ");
export const times = formatTime(hours.opens) + "–" + formatTime(hours.closes);
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const media = (file: string) => base + "media/" + file;
export const publicURL = import.meta.env.SITE
  ? new URL(base, import.meta.env.SITE).href
  : undefined;
export const indexable = process.env.INDEX_SITE === "true" && !!publicURL;
