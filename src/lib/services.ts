/**
 * Service content.
 *
 * The eight services come from the client's own branding. They are grouped into
 * five pages by search intent (see research/01-research-report.md §5).
 *
 * Everything under `uses` / `materials` / `faq` is a PRELIMINARY DRAFT written
 * from general industry knowledge — every item must be confirmed by the client
 * before launch (tracked in /CLIENT-INPUT.md). Do not add sizes, lifespans,
 * prices or turnaround times without the client's figures.
 */

export type ServiceGroupSlug =
  | "flex-banner-printing"
  | "uv-printing"
  | "led-signage"
  | "laser-router-cutting"
  | "foam-flute-board-printing";

export type Service = {
  name: string;
  /** One-line, customer-language description for the index list. */
  line: string;
  group: ServiceGroupSlug;
};

/** The eight services exactly as named on the client's branding (order preserved). */
export const services: Service[] = [
  { name: "Solvent Printing", line: "Outdoor flex banners, hoardings and large-format graphics", group: "flex-banner-printing" },
  { name: "Eco-Solvent Printing", line: "Sharp, low-odour prints for indoor displays and vinyl", group: "flex-banner-printing" },
  { name: "UV Printing", line: "Direct printing onto acrylic, boards and other rigid materials", group: "uv-printing" },
  { name: "LED Signages", line: "Illuminated shop signs and boards that work after dark", group: "led-signage" },
  { name: "Laser Cutting", line: "Precise cut shapes, letters and details in acrylic and more", group: "laser-router-cutting" },
  { name: "Router Cutting", line: "CNC routing for thicker boards, letters and panels", group: "laser-router-cutting" },
  { name: "Foam Board Printing", line: "Rigid, lightweight printed boards for displays and events", group: "foam-flute-board-printing" },
  { name: "Flute Board Printing", line: "Economical sunboard signs for promotions and site boards", group: "foam-flute-board-printing" },
];

export type Shot = {
  /** Path under /public once a real client photo exists. */
  src?: string;
  alt: string;
  /** Photography brief shown on the placeholder until the real photo arrives. */
  brief: string;
  /** Honest caption for a REAL photo only (service · material · area). */
  caption?: string;
};

export type ServiceGroup = {
  slug: ServiceGroupSlug;
  index: string;
  title: string; // nav + cards
  h1: string;
  metaTitle: string; // <= 60 chars incl. brand suffix added by template
  metaDescription: string; // <= 155 chars
  includes: string[]; // the branded service names on this page
  lede: string;
  body: string[];
  uses: string[];
  materials: string[];
  steps?: string[];
  faq: { q: string; a: string }[];
  shots: Shot[];
  related: ServiceGroupSlug[];
  whatsappMessage: string;
};

export const groups: ServiceGroup[] = [
  {
    slug: "flex-banner-printing",
    index: "01",
    title: "Flex & Banner Printing",
    h1: "Flex & banner printing in Hyderabad",
    metaTitle: "Flex & Banner Printing in Balanagar, Hyderabad",
    metaDescription:
      "Solvent and eco-solvent printing for flex banners, hoardings, vinyl and large-format graphics. Opposite Ashoka One Mall, Balanagar, Hyderabad.",
    includes: ["Solvent Printing", "Eco-Solvent Printing"],
    lede:
      "Large-format flex, vinyl and banner printing using solvent and eco-solvent inks, for shopfronts, events, hoardings and interiors.",
    body: [
      "Solvent printing is the workhorse for outdoor graphics: flex banners, hoardings and shop boards that have to face Hyderabad sun and rain. Eco-solvent inks are lower in odour and suit indoor displays, vinyl stickers and close-viewing graphics, and can also go outdoors when laminated.",
      "Not sure which one your job needs? Tell us where the print will be used and for how long, and we will recommend the right ink and material before printing.",
    ],
    uses: [
      "Flex banners and hoardings",
      "Shop name boards (flex)",
      "Event and stage backdrops",
      "Vinyl stickers and window graphics",
      "Standees and roll-up banners",
      "Indoor posters and wall graphics",
    ],
    materials: ["Frontlit flex", "Backlit flex", "Self-adhesive vinyl", "One-way vision", "Canvas"],
    faq: [
      {
        q: "What is the difference between solvent and eco-solvent printing?",
        a: "Both print onto flex and vinyl. Solvent inks are generally chosen for long outdoor exposure; eco-solvent inks have lower odour and suit indoor and close-viewing work, and can be laminated for outdoor use.",
      },
      {
        q: "What should I send for a quote?",
        a: "The size (width × height), quantity, where it will be displayed, and your artwork if you have it. A photo of the location helps for shop boards.",
      },
      {
        q: "Can you print from a design I already have?",
        a: "Yes. Print-ready PDF or high-resolution files work best. If your file is low resolution we will tell you before printing.",
      },
    ],
    shots: [
      { alt: "Large-format printer producing a flex banner", brief: "Solvent / eco-solvent printer mid-print, banner coming out of the machine" },
      { alt: "Printed flex banner installed on a shopfront", brief: "Finished flex board installed on a local shopfront" },
      { alt: "Vinyl graphics applied to a glass window", brief: "Vinyl / window graphic, close-up of print quality" },
    ],
    related: ["foam-flute-board-printing", "led-signage"],
    whatsappMessage: "Hi MAA Digital, I'd like a quote for flex / banner printing. Size: , Quantity: ",
  },
  {
    slug: "uv-printing",
    index: "02",
    title: "UV Printing",
    h1: "UV printing in Hyderabad",
    metaTitle: "UV Printing on Acrylic & Boards in Hyderabad",
    metaDescription:
      "UV printing directly onto acrylic, boards and other rigid materials for signage, nameplates and displays. Visit us opposite Ashoka One Mall, Balanagar.",
    includes: ["UV Printing"],
    lede:
      "UV printing cures ink instantly with UV light, so artwork can be printed directly onto rigid, compatible surfaces, with no sticker and no mounting.",
    body: [
      "Because the ink sits on the surface and cures immediately, UV printing gives crisp detail and good scratch resistance on hard materials. It is a strong choice for acrylic signs, nameplates, display panels and premium indoor signage.",
      "Material compatibility varies, so send us what you want printed on and we will confirm before you order.",
    ],
    uses: [
      "Acrylic name boards and nameplates",
      "Office and reception signage",
      "Printed display panels",
      "Directional and safety signs",
      "Promotional and branded items",
    ],
    materials: ["Acrylic", "Sunboard / foam board", "ACP", "MDF / wood", "Glass"],
    faq: [
      {
        q: "What materials can be UV printed?",
        a: "Most flat, rigid surfaces such as acrylic and boards. Share the material and size and we will confirm compatibility before printing.",
      },
      {
        q: "Is UV printing suitable for outdoor signs?",
        a: "It is commonly used for both indoor and outdoor rigid signage. We will advise based on the material and where the sign will be installed.",
      },
    ],
    shots: [
      { alt: "UV flatbed printer printing onto an acrylic sheet", brief: "UV flatbed machine printing onto acrylic (show the lamp carriage)" },
      { alt: "UV-printed acrylic sign detail", brief: "Close-up of a finished UV-printed acrylic panel" },
    ],
    related: ["laser-router-cutting", "led-signage"],
    whatsappMessage: "Hi MAA Digital, I'd like a quote for UV printing. Material: , Size: , Quantity: ",
  },
  {
    slug: "led-signage",
    index: "03",
    title: "LED Signages",
    h1: "LED sign boards in Hyderabad",
    metaTitle: "LED Sign Boards in Balanagar & Kukatpally",
    metaDescription:
      "Illuminated LED sign boards for shops, offices and restaurants, made in Balanagar near Kukatpally Y-Junction, Hyderabad. Share your size and get a quote.",
    includes: ["LED Signages"],
    lede:
      "Illuminated signage that keeps your business visible after dark, from shop name boards to backlit logos.",
    body: [
      "A good LED sign does two jobs: it reads clearly in daylight and stands out at night. We combine printing, cutting and lighting so the board, letters and illumination are planned together.",
      "Send us a photo of your frontage with rough measurements, and we will suggest a sign type that suits the space and budget.",
    ],
    uses: [
      "Shop and showroom name boards",
      "Restaurant and café signage",
      "Office and reception logos",
      "Clinic and hospital signage",
      "Backlit display boxes",
    ],
    materials: ["Acrylic letters", "Backlit flex boxes", "ACP base boards", "LED modules / strips"],
    faq: [
      {
        q: "What do you need to quote for an LED sign board?",
        a: "Frontage width and height, a photo of the location, your logo or artwork, and whether you need installation.",
      },
      {
        q: "Do you install the sign?",
        a: "Ask us when you enquire. We will confirm installation and site requirements along with the quote.",
      },
    ],
    shots: [
      { alt: "LED shop sign board lit at night", brief: "Installed LED sign photographed at dusk/night, fully lit" },
      { alt: "Same LED sign board in daylight", brief: "Same sign in daylight, to show day + night readability" },
      { alt: "LED sign under fabrication in the workshop", brief: "LED modules being fitted behind letters in the workshop" },
    ],
    related: ["laser-router-cutting", "uv-printing"],
    whatsappMessage: "Hi MAA Digital, I'd like a quote for an LED sign board. Frontage size: , Location: ",
  },
  {
    slug: "laser-router-cutting",
    index: "04",
    title: "Laser & Router Cutting",
    h1: "Laser cutting & CNC router cutting in Hyderabad",
    metaTitle: "Laser & CNC Router Cutting in Hyderabad",
    metaDescription:
      "Laser cutting for fine detail and CNC router cutting for thicker boards: letters, shapes and panels for signage and displays. Balanagar, Hyderabad.",
    includes: ["Laser Cutting", "Router Cutting"],
    lede:
      "Precision cutting for signage and displays: laser for fine detail and clean edges, router for thicker and tougher materials.",
    body: [
      "Laser cutting is ideal for intricate shapes, small lettering and polished edges on thin acrylic. A CNC router handles thicker boards and materials a laser cannot cut cleanly, for raised letters, panels and shaped boards.",
      "Send us your vector file (or a sketch) with the material and thickness, and we will tell you which method fits.",
    ],
    uses: [
      "Acrylic letters and logos",
      "3D / raised letters for signs",
      "Shaped boards and cut-outs",
      "Display stands and panels",
      "Decorative and jaali-style patterns",
    ],
    materials: ["Acrylic", "Sunboard / foam board", "ACP", "MDF", "WPC"],
    faq: [
      {
        q: "Laser or router — which do I need?",
        a: "Generally, laser for fine detail and thin acrylic; router for thicker sheets and materials a laser cannot cut. Share the material and thickness and we will advise.",
      },
      {
        q: "What file format should I send?",
        a: "Vector files (AI, CDR, PDF, SVG or DXF) give the cleanest cuts. If you only have an image, we can discuss tracing it.",
      },
    ],
    shots: [
      { alt: "Laser cutter cutting acrylic letters", brief: "Laser machine mid-cut on acrylic (beam/lid visible)" },
      { alt: "CNC router cutting a thick board", brief: "Router bit cutting thicker board, dust extraction visible" },
      { alt: "Cut acrylic letters laid out before assembly", brief: "Finished cut letters laid out on the bench" },
    ],
    related: ["led-signage", "uv-printing"],
    whatsappMessage: "Hi MAA Digital, I'd like a quote for laser / router cutting. Material & thickness: , Size: ",
  },
  {
    slug: "foam-flute-board-printing",
    index: "05",
    title: "Foam & Flute Board Printing",
    h1: "Foam board & flute (sunboard) printing in Hyderabad",
    metaTitle: "Foam Board & Sunboard Printing in Hyderabad",
    metaDescription:
      "Printed foam boards and flute (sunboard) boards for displays, exhibitions, promotions and site signage. Opposite Ashoka One Mall, Balanagar, Hyderabad.",
    includes: ["Foam Board Printing", "Flute Board Printing"],
    lede:
      "Rigid, lightweight printed boards for displays, events and promotions, from premium foam board to economical flute board (sunboard).",
    body: [
      "Foam board gives a smooth, premium finish for indoor displays, exhibition panels and presentation boards. Flute board (often called sunboard or corrugated board) is light and economical, which makes it popular for promotions, elections, real-estate and temporary site signs.",
      "Boards can be printed and cut to shape, so a display does not have to be a plain rectangle.",
    ],
    uses: [
      "Exhibition and event panels",
      "In-store displays and standees",
      "Promotional and campaign boards",
      "Directional and site signage",
      "Presentation and school boards",
    ],
    materials: ["Foam board", "Flute board / sunboard"],
    faq: [
      {
        q: "What is the difference between foam board and flute board?",
        a: "Foam board has a smooth, rigid finish suited to premium indoor displays. Flute board is lighter and more economical, and is often used for temporary or promotional signs.",
      },
      {
        q: "Can boards be cut to a custom shape?",
        a: "Yes. Printed boards can be cut to custom outlines. Send your shape or design with the size.",
      },
    ],
    shots: [
      { alt: "Printed foam board display at an event", brief: "Printed foam board panel in use at an event or in-store" },
      { alt: "Stack of printed flute boards", brief: "Batch of printed sunboard / flute boards ready for dispatch" },
    ],
    related: ["flex-banner-printing", "laser-router-cutting"],
    whatsappMessage: "Hi MAA Digital, I'd like a quote for foam / flute board printing. Size: , Quantity: ",
  },
];

export const groupBySlug = (slug: string) => groups.find((g) => g.slug === slug);
