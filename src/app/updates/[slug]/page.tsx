import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatUpdateDate, updates } from "@/lib/updates";

type UpdatePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return updates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: UpdatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = updates.find((entry) => entry.slug === slug);
  if (!update) notFound();
  return { title: update.title, description: update.summary };
}

function UpdatePageFallback() {
  return (
    <article className="bg-surface pb-16 md:pb-24" aria-hidden>
      <header className="mesh-bg pt-28 pb-12 text-white md:pt-36 md:pb-16">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="h-4 w-28 rounded-sm bg-white/15" />
          <div className="mt-7 h-4 w-24 rounded-sm bg-accent-soft/40" />
          <div className="mt-4 h-12 max-w-xl rounded-sm bg-white/15 md:h-16" />
          <div className="mt-4 h-5 max-w-2xl rounded-sm bg-white/10" />
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 pt-8 lg:px-8">
        <div className="aspect-video rounded-xl border border-line bg-mist/60" />
        <div className="mx-auto mt-8 max-w-2xl space-y-3">
          <div className="h-4 rounded-sm bg-mist" />
          <div className="h-4 w-11/12 rounded-sm bg-mist" />
          <div className="h-4 w-4/5 rounded-sm bg-mist" />
        </div>
      </div>
    </article>
  );
}

async function UpdateContent({ params }: UpdatePageProps) {
  const { slug } = await params;
  const update = updates.find((entry) => entry.slug === slug);
  if (!update) notFound();

  return (
    <article className="bg-surface pb-16 md:pb-24">
      <header className="mesh-bg pt-28 pb-12 text-white md:pt-36 md:pb-16">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <Link href="/updates" className="inline-flex rounded-sm text-sm font-semibold text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
            ← All updates
          </Link>
          <p className="mt-7 flex flex-wrap gap-x-4 text-sm font-semibold text-accent-soft">
            {update.category}
            {update.date && <time dateTime={update.date} className="text-white/75">{formatUpdateDate(update.date)}</time>}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-semibold tracking-tight md:text-6xl">{update.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{update.summary}</p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 pt-8 lg:px-8">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-linear-to-br from-surface to-mist">
          <Image
            src={update.cover.src}
            alt={update.cover.alt}
            fill
            sizes="(min-width: 896px) 832px, 100vw"
            className={
              update.coverFit === "cover"
                ? "object-cover"
                : "object-contain p-5 sm:p-8"
            }
            priority
          />
        </div>
        <div className="mx-auto mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-steel">
          {update.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {update.sourceUrl && (
            <a
              href={update.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              View the original LinkedIn post
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        {update.gallery && update.gallery.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-steel">Gallery</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {update.gallery.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-lg border border-line bg-surface-elevated">
                  <div className="relative aspect-square bg-mist/45">
                    <Image src={image.src} alt="" fill sizes="(min-width: 896px) 270px, (min-width: 640px) 33vw, 100vw" className="object-contain p-4" />
                  </div>
                  <figcaption className="px-4 py-3 text-sm font-medium text-steel">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default function UpdatePage({ params }: UpdatePageProps) {
  return (
    <Suspense fallback={<UpdatePageFallback />}>
      <UpdateContent params={params} />
    </Suspense>
  );
}
