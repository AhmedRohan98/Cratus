import Image from "next/image";
import Link from "next/link";
import { formatUpdateDate, type Update } from "@/lib/updates";

export function UpdateCard({ update }: { update: Update }) {
  return (
    <article className="h-full">
      <Link
        href={`/updates/${update.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated transition-colors hover:border-accent/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-linear-to-br from-surface to-mist">
          <Image
            src={update.cover.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={
              update.coverFit === "cover"
                ? "object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                : "object-contain p-5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
            }
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
            <span className="text-accent">{update.category}</span>
            {update.date && <time dateTime={update.date} className="text-muted">{formatUpdateDate(update.date)}</time>}
          </p>
          <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-steel">
            {update.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{update.summary}</p>
          <span className="mt-5 text-sm font-semibold text-accent" aria-hidden="true">
            {update.category === "Gallery" ? "View gallery" : "Read more"} →
          </span>
        </div>
      </Link>
    </article>
  );
}
