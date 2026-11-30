import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Clock3, MapPin, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  business,
  getDirectionsUrl,
  getVisibleAboutImages,
  getVisibleGallery,
  getVisiblePrograms,
  getWhatsAppNumber,
  isUsable,
} from "@/lib/business-site";
import { HoursList, MapPanel, SiteFrame } from "@/components/site/site-shell";

function PageIntro({ title, detail }: { title: string; detail?: string }) {
  return (
    <header className="border-b border-border bg-secondary">
      <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-primary">
          <MapPin className="h-4 w-4" aria-hidden="true" />{business.contact.address.localityLabel}
        </p>
        <h1 className="section-heading max-w-4xl text-foreground">{title}</h1>
        {detail && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{detail}</p>}
      </div>
    </header>
  );
}

function ContentSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section-band">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading mb-8 text-foreground">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function EmptyPageState({ policy = false }: { policy?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl rounded-sm border border-border bg-card p-6 text-center sm:p-9">
      <h2 className="font-display text-3xl font-bold">{business.ui.emptyPage.title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {policy ? business.ui.emptyPage.policy : business.ui.emptyPage.body}
      </p>
      {!policy && (
        <Button asChild className="mt-6">
          <a href={`https://wa.me/${getWhatsAppNumber()}`} target="_blank" rel="noreferrer">
            {business.ui.actions.whatsapp}<ArrowRight aria-hidden="true" />
          </a>
        </Button>
      )}
    </div>
  );
}

export function AboutPage() {
  const photos = getVisibleAboutImages();
  const facilities = business.about.facilities.filter((item) => isUsable(item.title));
  const reasons = business.about.reasonsToChooseUs.filter((item) => isUsable(item.title));

  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.about.heading} />
        {(isUsable(business.about.story) || isUsable(business.about.mission)) && (
          <ContentSection title={business.name}>
            <div className="grid gap-8 md:grid-cols-2">
              {isUsable(business.about.story) && <p className="text-lg leading-relaxed text-muted-foreground">{business.about.story}</p>}
              {isUsable(business.about.mission) && <p className="border-l-4 border-primary pl-5 text-lg leading-relaxed text-foreground">{business.about.mission}</p>}
            </div>
          </ContentSection>
        )}
        {photos.length > 0 && (
          <ContentSection title={business.ui.sections.aboutPhotos}>
            <div className="grid gap-4 md:grid-cols-2">
              {photos.map((photo, index) => <figure key={photo.src} className={`image-tile aspect-[4/3] rounded-sm ${index === 0 ? "md:aspect-[5/3]" : ""}`}><img src={photo.src} alt={photo.alt} loading="lazy" /></figure>)}
            </div>
          </ContentSection>
        )}
        {facilities.length > 0 && (
          <ContentSection title={business.ui.sections.highlights}>
            <div className="grid gap-4 md:grid-cols-3">{facilities.map((item) => <article key={item.title} className="rounded-sm border border-border bg-card p-5"><h3 className="font-display text-2xl font-bold">{item.title}</h3>{isUsable(item.detail) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>}</article>)}</div>
          </ContentSection>
        )}
        {reasons.length > 0 && (
          <ContentSection title={business.ui.sections.highlights}>
            <div className="grid gap-4 md:grid-cols-3">{reasons.map((item) => <article key={item.title} className="border-l-2 border-accent pl-5"><h3 className="font-display text-2xl font-bold">{item.title}</h3>{isUsable(item.detail) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>}</article>)}</div>
          </ContentSection>
        )}
      </main>
    </SiteFrame>
  );
}

export function ProgramsPage() {
  const programs = getVisiblePrograms();
  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.programs} />
        <ContentSection title={business.navigation.programs}>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <article key={program.name} className="overflow-hidden rounded-sm border border-border bg-card">
                {isUsable(program.image) && <div className="image-tile aspect-[4/3]"><img src={program.image} alt={program.imageAlt} loading="lazy" /></div>}
                <div className="p-5"><p className="text-sm font-bold text-primary">0{index + 1}</p><h2 className="mt-1 font-display text-3xl font-bold">{program.name}</h2>{isUsable(program.description) && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{program.description}</p>}</div>
              </article>
            ))}
          </div>
        </ContentSection>
      </main>
    </SiteFrame>
  );
}

export function MembershipPage() {
  const plans = business.plans.filter((plan) => isUsable(plan.name) && isUsable(plan.price));
  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.plans} />
        <ContentSection title={business.navigation.membership}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <article key={plan.name} className="flex flex-col rounded-sm border border-border bg-card p-5">
                <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
                <p className="mt-3 text-3xl font-extrabold text-primary">{plan.price}</p>
                {plan.features.filter(isUsable).length > 0 && <ul className="mt-5 space-y-2 text-sm text-muted-foreground">{plan.features.filter(isUsable).map((feature) => <li key={feature}>{feature}</li>)}</ul>}
                <Button asChild className="mt-6"><a href={`https://wa.me/${getWhatsAppNumber()}`}>{business.ui.actions.joinNow}<ArrowRight aria-hidden="true" /></a></Button>
              </article>
            ))}
          </div>
          {plans.length === 0 && <EmptyPageState />}
        </ContentSection>
      </main>
    </SiteFrame>
  );
}

export function TrainersPage() {
  const trainers = business.trainers.filter((trainer) => isUsable(trainer.name) && isUsable(trainer.specialty));
  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.trainers} />
        <ContentSection title={business.navigation.trainers}>
          {trainers.length === 0 ? <EmptyPageState /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trainers.map((trainer) => (
              <article key={trainer.name} className="overflow-hidden rounded-sm border border-border bg-card">
                {isUsable(trainer.image) && <img src={trainer.image} alt={trainer.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />}
                <div className="p-5"><h2 className="font-display text-2xl font-bold">{trainer.name}</h2><p className="mt-1 text-sm font-semibold text-primary">{trainer.specialty}</p>{isUsable(trainer.bio) && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>}</div>
              </article>
            ))}
          </div>}
        </ContentSection>
      </main>
    </SiteFrame>
  );
}

export function GalleryPage() {
  const photos = getVisibleGallery();
  const categories = [...new Set(photos.map((photo) => photo.category).filter(isUsable))];
  const [category, setCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visiblePhotos = category === "all" ? photos : photos.filter((photo) => photo.category === category);
  const activePhoto = activeIndex === null ? undefined : visiblePhotos[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => ((current ?? 0) + 1) % visiblePhotos.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => ((current ?? 0) + visiblePhotos.length - 1) % visiblePhotos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.gallery} detail={business.ui.home.galleryIntro} />
        <section className="section-band">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label={business.ui.sections.gallery}>
              <Button type="button" variant={category === "all" ? "default" : "outline"} onClick={() => { setCategory("all"); setActiveIndex(null); }}>{business.ui.gallery.all}</Button>
              {categories.map((item) => <Button key={item} type="button" variant={category === item ? "default" : "outline"} onClick={() => { setCategory(item); setActiveIndex(null); }}>{item}</Button>)}
            </div>
            {visiblePhotos.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {visiblePhotos.map((photo, index) => (
                  <Button key={photo.src} type="button" variant="ghost" className="image-tile aspect-[4/5] w-full rounded-sm p-0" onClick={() => setActiveIndex(index)} aria-label={photo.alt}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </Button>
                ))}
              </div>
            ) : <p className="text-muted-foreground">{business.ui.gallery.empty}</p>}
          </div>
        </section>
        {activePhoto && (
          <div className="gallery-lightbox" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
            <div className="relative flex max-h-full max-w-full flex-col items-center gap-4" role="dialog" aria-modal="true" aria-label={activePhoto.alt}>
              <div className="absolute -right-2 -top-12 flex gap-2 sm:right-0">
                <Button type="button" variant="secondary" size="icon" aria-label={business.ui.actions.previous} onClick={() => setActiveIndex((current) => ((current ?? 0) + visiblePhotos.length - 1) % visiblePhotos.length)}><ArrowLeft aria-hidden="true" /></Button>
                <Button type="button" variant="secondary" size="icon" aria-label={business.ui.actions.next} onClick={() => setActiveIndex((current) => ((current ?? 0) + 1) % visiblePhotos.length)}><ArrowRight aria-hidden="true" /></Button>
                <Button type="button" variant="secondary" size="icon" aria-label={business.ui.actions.close} onClick={() => setActiveIndex(null)}><X aria-hidden="true" /></Button>
              </div>
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <p className="text-center text-sm text-primary-foreground">{activePhoto.alt}</p>
            </div>
          </div>
        )}
      </main>
    </SiteFrame>
  );
}

export function SchedulePage() {
  const classes = business.classes.filter((item) => isUsable(item.name) && isUsable(item.time));
  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.hours} detail={business.ui.home.hoursIntro} />
        <section className="section-band">
          <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:px-8">
            <div><h2 className="mb-4 flex items-center gap-2 font-display text-2xl font-bold"><Clock3 className="h-5 w-5 text-primary" aria-hidden="true" />{business.ui.sections.hours}</h2><HoursList />
              {classes.length > 0 && <div className="mt-8"><h2 className="mb-4 font-display text-2xl font-bold">{business.navigation.schedule}</h2><ul className="space-y-3">{classes.map((item) => <li key={item.name} className="rounded-sm border border-border bg-card p-4"><h3 className="font-semibold">{item.name}</h3><p className="mt-1 text-sm text-muted-foreground">{item.time}</p></li>)}</ul></div>}
            </div>
            <MapPanel />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

export function TransformationsPage() {
  const stories = business.transformations.filter((story) => isUsable(story.name) && isUsable(story.beforeImage) && isUsable(story.afterImage));
  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.navigation.transformations} />
        <ContentSection title={business.ui.sections.testimonials}>
          {stories.length === 0 ? (
            <EmptyPageState />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {stories.map((story) => (
                <article key={story.name} className="rounded-sm border border-border bg-card p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <img src={story.beforeImage} alt={`${story.name} before`} className="aspect-[4/5] w-full rounded-sm object-cover" />
                    <img src={story.afterImage} alt={`${story.name} after`} className="aspect-[4/5] w-full rounded-sm object-cover" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold">{story.name}</h2>
                  {isUsable(story.story) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{story.story}</p>}
                </article>
              ))}
            </div>
          )}
        </ContentSection>
      </main>
    </SiteFrame>
  );
}

export function BMIPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const copy = business.ui.bmi;

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const heightInMeters = Number(height) / 100;
    const weightInKg = Number(weight);
    if (heightInMeters <= 0 || weightInKg <= 0 || !Number.isFinite(heightInMeters) || !Number.isFinite(weightInKg)) {
      setResult(null);
      return;
    }
    setResult(weightInKg / (heightInMeters * heightInMeters));
  }

  const category = result === null
    ? ""
    : result < 18.5
      ? copy.categories.low
      : result < 25
        ? copy.categories.healthy
        : result < 30
          ? copy.categories.high
          : copy.categories.veryHigh;

  return (
    <SiteFrame>
      <main>
        <PageIntro title={copy.title} detail={copy.intro} />
        <section className="section-band">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.8fr)] lg:px-8">
            <form onSubmit={calculate} className="space-y-5 rounded-sm border border-border bg-card p-5 sm:p-7">
              <div className="space-y-2"><Label htmlFor="bmi-height">{copy.height} ({copy.heightUnit})</Label><Input id="bmi-height" type="number" min="1" max="300" step="0.1" required value={height} onChange={(event) => setHeight(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="bmi-weight">{copy.weight} ({copy.weightUnit})</Label><Input id="bmi-weight" type="number" min="1" max="500" step="0.1" required value={weight} onChange={(event) => setWeight(event.target.value)} /></div>
              <Button type="submit" className="w-full">{business.ui.actions.calculate}<ArrowRight aria-hidden="true" /></Button>
              <p className="text-xs leading-relaxed text-muted-foreground">{copy.disclaimer}</p>
            </form>
            <div className="flex min-h-64 flex-col justify-center rounded-sm bg-secondary p-6 sm:p-8" aria-live="polite">
              {result === null ? <p className="text-sm leading-relaxed text-muted-foreground">{copy.intro}</p> : <><p className="text-sm font-bold uppercase text-primary">{copy.result}</p><p className="mt-2 font-display text-7xl font-bold text-foreground">{result.toFixed(1)}</p><p className="mt-2 text-lg font-semibold text-foreground">{category}</p></>}
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

export function FAQPage() {
  const faqs = business.faqs.filter((item) => isUsable(item.question) && isUsable(item.answer));
  return (
    <SiteFrame>
      <main><PageIntro title={business.ui.sections.faq} /><section className="section-band"><div className="mx-auto max-w-4xl space-y-3 px-4 sm:px-6 lg:px-8">{faqs.length === 0 ? <EmptyPageState /> : faqs.map((item) => <details key={item.question} className="group rounded-sm border border-border bg-card p-5"><summary className="cursor-pointer list-none pr-8 font-display text-xl font-bold marker:hidden">{item.question}</summary><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p></details>)}</div></section></main>
    </SiteFrame>
  );
}

export function ContactPage() {
  const [status, setStatus] = useState("");

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const copy = business.ui.contactForm;
    const text = copy.messageTemplate
      .replace("{businessName}", business.name)
      .replace("{name}", name)
      .replace("{phoneLine}", phone ? copy.phoneLine.replace("{phone}", phone) : "")
      .replace("{messageLine}", message ? copy.messageLine.replace("{message}", message) : "");
    const url = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus(copy.success);
  }

  return (
    <SiteFrame>
      <main>
        <PageIntro title={business.ui.sections.contact} />
        <section className="section-band">
          <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-8">
            <div className="space-y-8">
              <div><h2 className="mb-4 font-display text-2xl font-bold">{business.ui.footer.contact}</h2><address className="space-y-4 text-sm not-italic text-muted-foreground"><p className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>{business.contact.address.label}</span></p><a className="flex items-center gap-3 font-semibold text-foreground hover:text-primary" href={`tel:${business.contact.phoneDigits}`}><Phone className="h-5 w-5 text-primary" aria-hidden="true" />{business.contact.phone}</a></address>
                <div className="mt-5 flex flex-wrap gap-3"><Button asChild><a href={`tel:${business.contact.phoneDigits}`}><Phone aria-hidden="true" />{business.ui.actions.call}</a></Button><Button asChild variant="outline"><a href={getDirectionsUrl()} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" />{business.ui.actions.directions}</a></Button></div>
              </div>
              <div><h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-bold"><Clock3 className="h-5 w-5 text-primary" aria-hidden="true" />{business.ui.sections.hours}</h2><HoursList /></div>
            </div>
            <div className="space-y-6">
              <MapPanel />
              <form onSubmit={sendEnquiry} className="space-y-4 rounded-sm border border-border bg-card p-5 sm:p-7">
                <div><h2 className="font-display text-2xl font-bold">{business.ui.actions.sendEnquiry}</h2></div>
                <div className="space-y-2"><Label htmlFor="enquiry-name">{business.ui.contactForm.name}</Label><Input id="enquiry-name" name="name" placeholder={business.ui.contactForm.namePlaceholder} autoComplete="name" required /></div>
                <div className="space-y-2"><Label htmlFor="enquiry-phone">{business.ui.contactForm.phone}</Label><Input id="enquiry-phone" name="phone" type="tel" placeholder={business.ui.contactForm.phonePlaceholder} autoComplete="tel" /></div>
                <div className="space-y-2"><Label htmlFor="enquiry-message">{business.ui.contactForm.message}</Label><Textarea id="enquiry-message" name="message" placeholder={business.ui.contactForm.messagePlaceholder} rows={4} /></div>
                <Button type="submit" className="w-full">{business.ui.actions.whatsapp}<ArrowRight aria-hidden="true" /></Button>
                {status && <p className="text-sm font-semibold text-primary" role="status">{status}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

export function PolicyPage({ policy }: { policy: "privacy" | "terms" }) {
  const isPrivacy = policy === "privacy";
  const title = isPrivacy ? business.ui.sections.privacy : business.ui.sections.terms;
  const sections = isPrivacy ? business.policies.privacy.sections : business.policies.terms.sections;
  return (
    <SiteFrame>
      <main><PageIntro title={title} /><section className="section-band"><div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">{sections.filter(isUsable).length === 0 ? <EmptyPageState policy /> : sections.filter(isUsable).map((section, index) => <p key={index} className="leading-relaxed text-muted-foreground">{section}</p>)}</div></section></main>
    </SiteFrame>
  );
}