import type { Shot } from "./services";

/** Homepage-only content. Items marked [CONFIRM] need client sign-off (see /CLIENT-INPUT.md). */

export const heroShot: Shot = {
  alt: "MAA Digital Print & Sign shopfront opposite Ashoka One Mall, Balanagar",
  brief: "Hero: shopfront with its own LED sign lit at dusk, or a wide shot of a large-format printer running",
};

export const featuredWork: Shot[] = [
  { alt: "Illuminated LED shop sign at night", brief: "Best LED signage job, lit at night" },
  { alt: "Large flex banner installed on a building", brief: "Large outdoor flex / hoarding installation" },
  { alt: "Laser-cut acrylic letters", brief: "Laser-cut acrylic letters close-up" },
  { alt: "UV-printed acrylic panel", brief: "UV print on acrylic: detail shot" },
  { alt: "Printed foam board display", brief: "Foam board / sunboard display in use" },
];

export const reasons = [
  {
    title: "Easy to find, easy to visit",
    body: "Opposite Ashoka One Mall at Kukatpally Y-Junction, a short trip from Balanagar, Moosapet, Kukatpally and Sanath Nagar. Bring your file or your idea to the counter.",
  },
  {
    title: "Print, cut and light, planned together",
    body: "Printing, laser and router cutting and LED signage are offered side by side, so the board, letters and lighting of a sign are thought through as one job.",
  },
  {
    // [CONFIRM] business practice
    title: "The right material, explained",
    body: "Tell us where the print will go and how long it needs to last. We will suggest the ink and material that suit the job before anything is printed.",
  },
];

export const process = [
  { title: "Share the brief", body: "Size, quantity, where it will be used, and your artwork or idea." },
  { title: "Confirm the details", body: "We recommend the method and material and agree the quote with you." }, // [CONFIRM]
  { title: "Print & make", body: "Printing, cutting and fabrication on our machines." }, // [CONFIRM] in-house
  { title: "Collect or install", body: "Pick up from the shop, or discuss installation for signage." }, // [CONFIRM]
];

export const homeFaq = [
  {
    q: "Where is MAA Digital Print & Sign located?",
    a: "5-7-68/NR, Pillar No. 835, opposite Ashoka One Mall, Balanagar, Hyderabad, near Kukatpally Y-Junction.",
  },
  {
    q: "What do I need to send for a quote?",
    a: "The size, quantity, material if you know it, where the print or sign will be used, and your artwork. A photo of the location helps for shop signs.",
  },
  {
    q: "Which printing is best for an outdoor shop board?",
    a: "Outdoor boards are usually solvent-printed flex or vinyl, or an illuminated LED sign if you want visibility at night. Tell us the location and we will suggest the right option.",
  },
  {
    q: "Can you print my own design?",
    a: "Yes. Print-ready PDF or high-resolution files work best. If a file is too low in resolution for the size, we will let you know before printing.",
  },
];
