import { ArrowDownRight, ArrowRight, Clock3, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { business, getVisibleGallery, getVisiblePrograms, getWhatsAppNumber, isUsable } from "@/lib/business-site";
import { HoursList, MapPanel, OpenStatus, SiteFrame } from "@/components/site/site-shell";

function SectionTitle({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="mb-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(14rem,26rem)] sm:items-end sm:gap-6">
      <h2 className="section-heading min-w-0 text-foreground">{title}</h2>
      {detail && <p className="text-base leading-relaxed text-muted-foreground">{detail}</p>}
    </div>
  );
}

function ProgramsPreview() {
  const programs = getVisiblePrograms();
  if (programs.length === 0) return null;

  return (
    <section className="section-band" aria-labelledby="programs-heading">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.ui.sections.programs} detail={business.ui.home.programsIntro} />
        <div className="grid gap-4 md:grid-cols-3">
          {programs.map((program, index) => (
            <article key={program.name} className="group grid min-h-72 grid-rows-[1fr_auto] overflow-hidden rounded-sm border border-border bg-card">
              <div className="image-tile min-h-48">
                {isUsable(program.image) && <img src={program.image} alt={program.imageAlt} loading="lazy" />}
                <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-sm bg-accent font-display text-lg font-bold text-accent-foreground">
                  0{index + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold text-foreground">{program.name}</h3>
                  {isUsable(program.description) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{program.description}</p>}
                </div>
                <ArrowDownRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:translate-y-1" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7">
          <Button asChild variant="outline">
            <Link to="/programs">{business.ui.actions.viewPrograms}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const highlights = business.highlights.filter((item) => isUsable(item.title));
  if (highlights.length === 0) return null;

  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-screen-2xl gap-0 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {highlights.map((item) => (
          <article key={item.title} className="border-b border-border py-6 last:border-b-0 sm:px-5 sm:even:border-l lg:border-b-0 lg:border-l lg:first:border-l-0">
            <h2 className="font-display text-xl font-bold">{item.title}</h2>
            {isUsable(item.detail) && <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function GalleryPreview() {
  const photos = getVisibleGallery().slice(0, 4);
  if (photos.length === 0) return null;

  return (
    <section className="section-band section-band--soft" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.ui.sections.gallery} detail={business.ui.home.galleryIntro} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {photos.map((photo, index) => (
            <Link
              key={photo.src}
              to="/gallery"
              className={`image-tile aspect-[4/5] rounded-sm ${index === 0 ? "md:col-span-2 md:row-span-2 md:aspect-auto" : ""}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </Link>
          ))}
        </div>
        <div className="mt-7">
          <Button asChild variant="outline">
            <Link to="/gallery">{business.ui.actions.viewGallery}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function PlansPreview() {
  const plans = business.plans.filter((plan) => isUsable(plan.name) && isUsable(plan.price));
  if (plans.length === 0) return null;

  return (
    <section className="section-band" aria-labelledby="plans-heading">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.ui.sections.plans} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <article key={plan.name} className="rounded-sm border border-border bg-card p-5">
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              <p className="mt-2 text-3xl font-extrabold text-primary">{plan.price}</p>
            </article>
          ))}
        </div>
        <div className="mt-7"><Button asChild variant="outline"><Link to="/membership">{business.navigation.membership}<ArrowRight aria-hidden="true" /></Link></Button></div>
      </div>
    </section>
  );
}

function TrainerPreview() {
  const trainers = business.trainers.filter((trainer) => isUsable(trainer.name) && isUsable(trainer.specialty));
  if (trainers.length === 0) return null;

  return (
    <section className="section-band section-band--soft">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.ui.sections.trainers} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer) => (
            <article key={trainer.name} className="overflow-hidden rounded-sm border border-border bg-card">
              {isUsable(trainer.image) && <img src={trainer.image} alt={trainer.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />}
              <div className="p-5"><h3 className="font-display text-2xl font-bold">{trainer.name}</h3><p className="mt-1 text-sm text-primary">{trainer.specialty}</p>{isUsable(trainer.bio) && <p className="mt-3 text-sm text-muted-foreground">{trainer.bio}</p>}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsPreview() {
  const testimonials = business.testimonials.filter((item) => isUsable(item.name) && isUsable(item.quote));
  if (testimonials.length === 0) return null;

  return (
    <section className="section-band">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.ui.sections.testimonials} />
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => <figure key={item.name} className="rounded-sm border border-border bg-card p-6"><blockquote className="text-lg leading-relaxed">“{item.quote}”</blockquote><figcaption className="mt-4 font-semibold text-primary">{item.name}</figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}

function TransformationsPreview() {
  const stories = business.transformations.filter((story) => isUsable(story.name) && isUsable(story.beforeImage) && isUsable(story.afterImage));
  if (stories.length === 0) return null;

  return (
    <section className="section-band section-band--soft">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title={business.navigation.transformations} />
        <div className="grid gap-5 md:grid-cols-2">
          {stories.map((story) => <article key={story.name} className="rounded-sm border border-border bg-card p-4"><div className="grid grid-cols-2 gap-2"><img src={story.beforeImage} alt={`${story.name} before`} className="aspect-[4/5] w-full rounded-sm object-cover" /><img src={story.afterImage} alt={`${story.name} after`} className="aspect-[4/5] w-full rounded-sm object-cover" /></div><h3 className="mt-4 font-display text-2xl font-bold">{story.name}</h3>{isUsable(story.story) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{story.story}</p>}</article>)}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <SiteFrame>
      <main>
        <section className="home-hero">
          <div className="home-hero__image"><img src={business.hero.image} alt={business.hero.imageAlt} fetchPriority="high" /></div>
          <div className="home-hero__shade" aria-hidden="true" />
          <div className="home-hero__content">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase text-primary-foreground/80">
              <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
              {business.ui.home.locationPrefix} {business.contact.address.localityLabel}
            </p>
            <h1 className="max-w-4xl font-display text-6xl font-extrabold leading-[0.9] sm:text-7xl lg:text-8xl">{business.name}</h1>
            {isUsable(business.tagline) && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl">{business.tagline}</p>}
            {isUsable(business.hero.eyebrow) && <p className="mt-5 text-base text-primary-foreground/80">{business.hero.eyebrow}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={`https://wa.me/${getWhatsAppNumber()}`}>{business.ui.actions.joinNow}<ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={`tel:${business.contact.phoneDigits}`}><Phone aria-hidden="true" />{business.ui.actions.call}</a>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <OpenStatus />
              <a href={`https://wa.me/${getWhatsAppNumber()}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline">
                {business.contact.phone}
              </a>
            </div>
          </div>
        </section>

        <Highlights />
        <ProgramsPreview />
        <PlansPreview />
        <TrainerPreview />
        <GalleryPreview />
        <TransformationsPreview />
        <TestimonialsPreview />

        <section className="section-band" aria-labelledby="hours-heading">
          <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-8">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-primary"><Clock3 className="h-4 w-4" aria-hidden="true" />{business.ui.home.hoursIntro}</p>
              <h2 id="hours-heading" className="section-heading mb-6">{business.ui.sections.hours}</h2>
              <HoursList />
              <div className="mt-5"><OpenStatus /></div>
            </div>
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-primary"><MapPin className="h-4 w-4" aria-hidden="true" />{business.ui.sections.location}</p>
              <MapPanel compact />
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-screen-2xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:px-8">
            <div className="min-w-0">
              <h2 className="font-display text-4xl font-bold">{business.ui.home.finalCtaTitle}</h2>
              <p className="mt-2 max-w-2xl text-base text-primary-foreground/80">{business.ui.home.finalCtaBody}</p>
            </div>
            <Button asChild size="lg" className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">{business.ui.actions.joinNow}<ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}