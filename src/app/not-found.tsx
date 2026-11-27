import Link from "next/link";
import { btn } from "@/components/ContactActions";

export default function NotFound() {
  return (
    <section className="container-site py-10 md:py-14">
      <p className="label mb-3 text-vermilion">404 · Misprint</p>
      <h1 className="display max-w-[20ch]">This page didn&rsquo;t make it to print.</h1>
      <p className="mt-4 max-w-[46ch] text-grey">The link may be old or mistyped.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className={btn.primary}>
          Back to home
        </Link>
        <Link href="/#services" className={btn.ghost}>
          See services
        </Link>
      </div>
    </section>
  );
}
