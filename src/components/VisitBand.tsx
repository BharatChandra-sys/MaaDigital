import { ContactActions } from "./ContactActions";
import { site } from "@/lib/site";

export function VisitBand({ whatsappMessage }: { whatsappMessage?: string }) {
  return (
    <section aria-labelledby="visit-h" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden className="halftone absolute inset-y-0 right-0 w-1/2 text-paper opacity-25 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div className="container-site relative grid gap-6 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-7">
          <p className="label mb-3 text-ink-soft">Visit or message us</p>
          <h2 id="visit-h" className="h2-section">
            Bring your idea to the counter.
          </h2>
          <p className="mt-4 max-w-[48ch] text-ink-soft md:text-lg">
            {site.address.street}, {site.address.locality}, {site.address.city}.
          </p>
        </div>
        <div className="self-end md:col-span-5 md:justify-self-end">
          <ContactActions onInk whatsappMessage={whatsappMessage} />
        </div>
      </div>
    </section>
  );
}
