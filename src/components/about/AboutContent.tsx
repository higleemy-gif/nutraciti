"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import XLogo from "@/components/icons/XLogo";
import {
  CERTIFICATIONS, COMPANY_REGISTRATIONS, EMAIL, FACILITY_LICENCES, FSSAI_REGISTRATION, MALAYSIA_OFFICE, OFFICE_ADDRESS,
  PHONE_DISPLAY, PHONE_TEL, RND_ADDRESS, SITE_DOMAIN, SITE_ORIGIN, SOCIAL_LINKS,
} from "@/lib/brand";

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setShown(true); ob.disconnect(); } }, { threshold: 0.12 });
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return <div ref={ref} className={`transition-all duration-700 ease-out ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className ?? ""}`}>{children}</div>;
}

function Label({ children }: { children: ReactNode }) {
  return (<div className="inline-flex items-center gap-2"><span aria-hidden="true" className="w-6 h-[1.5px] bg-primary-container"></span><span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">{children}</span></div>);
}

function Icon({ name, className }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-outlined ${className ?? ""}`}>{name}</span>;
}

// Copy from guide 10.1. "Health Care" is now "Body Care" as the owner asked, "Anti-acne
// care" is gone from Skin Care, and the number tiles (7 products, 21 approvals, 28
// states) are removed because they conflicted with the shop and counted PAN and GST
// as approvals.
const VALUES = [
  { t: "Transparent by choice", b: "Honesty, clarity and openness in everything we do.", i: "visibility" },
  { t: "Quality without compromise", b: "Safe, effective and high-quality products you can trust.", i: "verified" },
  { t: "Respect", b: "We value people, communities and the environment, and we always act with care and consideration.", i: "volunteer_activism" },
];

const APPROACH = [
  { t: "Quality ingredients", i: "eco" },
  { t: "Modern formulation science", i: "science" },
  { t: "Safety", i: "health_and_safety" },
  { t: "Efficacy", i: "trending_up" },
  { t: "Consumer needs", i: "groups" },
];

// Body Care examples are still to be confirmed by the owner, so none are listed.
const AREAS = [
  { name: "Skin Care", body: "Solutions designed to support healthy-looking, radiant and well-maintained skin.", tags: ["Face serums", "Moisturisers", "Sun protection", "Brightening solutions"], i: "spa", dark: false },
  { name: "Hair Care", body: "Serums, oils and treatments for everyday hair concerns, inspired by Ayurvedic principles.", tags: ["Hair oil", "Hair treatment"], i: "air", dark: false },
  { name: "Body Care", body: "Everyday body care. Products will be announced.", tags: [], i: "water_drop", dark: false },
  { name: "Wellness", body: "Natural and science-backed nutritional supplements. Coming soon.", tags: [], i: "self_improvement", dark: true },
];

const WHY = [
  { t: "Science-led, nature-inspired", b: "Quality ingredients and modern formulation science, combined with the wisdom of traditional wellness.", i: "science" },
  { t: "Certified manufacturing", b: "Made in a facility with ISO 9001:2015, ISO 22716 and WHO-GMP certification, and U.S. FDA registration for cosmetics.", i: "workspace_premium" },
  { t: "A growing portfolio", b: "Skin care, sun protection and hair care today, with body care and wellness to follow.", i: "inventory_2" },
  { t: "Ayurvedic inspiration", b: "Skin care and hair care inspired by Ayurvedic principles, with herbs, roots and botanicals.", i: "spa" },
  { t: "Values you can see", b: "Transparent by choice, quality without compromise, and respect for people, communities and the environment.", i: "visibility" },
];

export default function AboutContent() {
  return (
    <>
      <section className="w-full bg-surface-card border-b border-border-subtle">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal className="max-w-3xl">
            <Label>Science-Led &bull; Nature-Inspired</Label>
            <h1 className="font-display-hero text-[40px] md:text-[56px] leading-[1.08] text-text-heading tracking-tight mt-space-sm">A beauty, wellness and personal-care company.</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-md">Nutraciti International is a beauty, wellness and personal-care start-up company focused on developing and bringing to market innovative solutions for skin, hair and overall personal well-being. Our approach brings together quality ingredients, modern formulation science, safety, efficacy and consumer needs to create products that are practical, accessible and trustworthy.</p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="w-full bg-background-base">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal><Label>Mission &amp; Vision</Label><h2 id="mission-heading" className="sr-only">Our mission and vision</h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-space-lg">
            <Reveal className="bg-surface-card border border-border-subtle rounded-xl p-space-lg"><span aria-hidden="true" className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-bronze flex items-center justify-center shadow-sm"><Icon name="flag" className="text-on-primary text-[24px]" /></span><h3 className="font-headline-sm text-headline-sm text-text-heading mt-space-md">Our Mission</h3><p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">To deliver safe, effective, accessible and responsibly developed solutions in skin care, hair care, body care and wellness, bringing together the wisdom of traditional wellness and the advancements of modern science to support healthier, more confident lives. We strive to nurture health and beauty from within while enhancing it from the outside.</p></Reveal>
            <Reveal className="bg-surface-card border border-border-subtle rounded-xl p-space-lg"><span aria-hidden="true" className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-bronze flex items-center justify-center shadow-sm"><Icon name="visibility" className="text-on-primary text-[24px]" /></span><h3 className="font-headline-sm text-headline-sm text-text-heading mt-space-md">Our Vision</h3><p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">To be a trusted name in health, beauty, wellness and nutrition, inspiring people to live healthier lives, feel more confident and enjoy a better quality of life through solutions they can trust.</p></Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="w-full bg-surface-card border-y border-border-subtle">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal><Label>Our Core Values</Label><h2 id="values-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">What we <span className="italic">stand for.</span></h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mt-space-lg">
            {VALUES.map((v) => (<Reveal key={v.t} className="bg-background-base border border-border-subtle rounded-xl p-space-lg"><span aria-hidden="true" className="w-11 h-11 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary"><Icon name={v.i} className="text-[22px]" /></span><h3 className="font-headline-sm text-headline-sm text-text-heading mt-space-md">{v.t}</h3><p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">{v.b}</p></Reveal>))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="w-full bg-background-base">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal><Label>Our Approach</Label><h2 id="approach-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">How we <span className="italic">create.</span></h2></Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter mt-space-lg">
            {APPROACH.map((c) => (<Reveal key={c.t} className="bg-surface-card border border-border-subtle rounded-xl p-space-lg flex flex-col items-center text-center gap-space-sm"><span aria-hidden="true" className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-bronze flex items-center justify-center shadow-sm"><Icon name={c.i} className="text-on-primary text-[24px]" /></span><h3 className="font-button-text text-button-text uppercase tracking-wider text-text-heading">{c.t}</h3></Reveal>))}
          </div>
        </div>
      </section>

      <section aria-labelledby="areas-heading" className="w-full bg-surface-card border-y border-border-subtle">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal className="max-w-3xl"><Label>Our Product Focus</Label><h2 id="areas-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">Four areas of <span className="italic">care.</span></h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-space-lg">
            {AREAS.map((a) => (
              <Reveal key={a.name} className={`rounded-xl p-space-lg border ${a.dark ? "bg-text-heading border-transparent" : "bg-background-base border-border-subtle"}`}>
                <span aria-hidden="true" className={`w-12 h-12 rounded-full flex items-center justify-center ${a.dark ? "bg-background-base/10 text-primary-fixed" : "bg-primary-fixed/40 text-primary"}`}><Icon name={a.i} className="text-[24px]" /></span>
                <h3 className={`font-headline-sm text-headline-sm mt-space-md ${a.dark ? "text-background-base" : "text-text-heading"}`}>{a.name}</h3>
                <p className={`font-body-md text-body-md leading-relaxed mt-2 ${a.dark ? "text-background-base/80" : "text-on-surface-variant"}`}>{a.body}</p>
                {a.tags.length > 0 ? (<ul className="flex flex-wrap gap-2 mt-space-md">{a.tags.map((t) => (<li key={t} className="px-3 py-1 rounded-full font-mono-clinical text-[11px] border border-border-subtle text-bronze bg-surface-card">{t}</li>))}</ul>) : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-about-heading" className="w-full bg-background-base">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal><Label>Why Nutraciti</Label><h2 id="why-about-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">Why <span className="italic">Nutraciti.</span></h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mt-space-lg">
            {WHY.map((r) => (<Reveal key={r.t} className="bg-surface-card border border-border-subtle rounded-xl p-space-lg"><span aria-hidden="true" className="w-11 h-11 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary"><Icon name={r.i} className="text-[22px]" /></span><h3 className="font-headline-sm text-headline-sm text-text-heading mt-space-md">{r.t}</h3><p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">{r.b}</p></Reveal>))}
          </div>
        </div>
      </section>

      {/* Certifications block (guide 10.2). PAN, D-U-N-S, Certificate of Incorporation and
          GS1 barcode are not credentials and are not shown. "View certificate" links can be
          added once the owner supplies the PDFs. */}
      <section id="certifications" aria-labelledby="certifications-heading" className="w-full bg-surface-card border-y border-border-subtle scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <Reveal><Label>Certifications</Label><h2 id="certifications-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">Certifications and <span className="italic">registrations.</span></h2></Reveal>
          <ul className="grid grid-cols-2 lg:grid-cols-5 gap-gutter mt-space-lg">
            {CERTIFICATIONS.map((c) => (<li key={c} className="rounded-xl bg-text-heading text-background-base p-space-lg flex flex-col items-center text-center gap-space-sm"><Icon name="workspace_premium" className="text-primary-container text-[32px]" /><span className="font-button-text text-button-text uppercase tracking-wider">{c}</span></li>))}
          </ul>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-space-lg">
            <div className="bg-background-base border border-border-subtle rounded-xl p-space-lg"><h3 className="font-headline-sm text-headline-sm text-text-heading">Facility licences and registrations</h3><ul className="mt-space-md space-y-2">{FACILITY_LICENCES.map((x) => (<li key={x} className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant"><Icon name="check_circle" className="text-[16px] text-primary-container mt-0.5" />{x}</li>))}</ul></div>
            <div className="bg-background-base border border-border-subtle rounded-xl p-space-lg"><h3 className="font-headline-sm text-headline-sm text-text-heading">Company</h3><ul className="mt-space-md space-y-2">{COMPANY_REGISTRATIONS.map((x) => (<li key={x} className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant"><Icon name="check_circle" className="text-[16px] text-primary-container mt-0.5" />{x}</li>))}</ul>
              <div id="fssai" className="mt-space-md pt-space-md border-t border-border-subtle scroll-mt-24">
                <p className="flex items-start gap-2 font-body-sm text-body-sm font-semibold text-text-heading"><Icon name="check_circle" className="text-[16px] text-primary-container mt-0.5" />FSSAI registered</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-body-sm text-body-sm text-on-surface-variant">
                  <dt className="text-text-muted">Registration no.</dt><dd className="font-mono-clinical text-text-heading">{FSSAI_REGISTRATION.number}</dd>
                  <dt className="text-text-muted">Registered name</dt><dd>{FSSAI_REGISTRATION.name}</dd>
                  <dt className="text-text-muted">Kind of business</dt><dd>{FSSAI_REGISTRATION.kindOfBusiness}</dd>
                  <dt className="text-text-muted">Issuing authority</dt><dd>{FSSAI_REGISTRATION.issuingAuthority}</dd>
                  <dt className="text-text-muted">Issued on</dt><dd>{FSSAI_REGISTRATION.issuedOn}</dd>
                  <dt className="text-text-muted">Fee paid up to</dt><dd>{FSSAI_REGISTRATION.feePaidUpTo}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get in touch block (guide 10.3). Only confirmed social links are shown. */}
      <section id="contact" aria-labelledby="contact-heading" className="w-full bg-background-base scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl">
            <Reveal>
              <Label>Get in Touch</Label>
              <h2 id="contact-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading mt-space-sm">Get in <span className="italic">touch.</span></h2>
              <ul className="mt-space-lg space-y-space-sm font-body-md text-body-md text-on-surface-variant">
                <li><a href={SITE_ORIGIN} className="flex items-center gap-3 hover:text-primary transition-colors"><Icon name="language" className="text-[20px] text-primary-container" />{SITE_DOMAIN}</a></li>
                <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:text-primary transition-colors"><Icon name="mail" className="text-[20px] text-primary-container" />{EMAIL}</a></li>
                <li><a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 hover:text-primary transition-colors"><Icon name="call" className="text-[20px] text-primary-container" />{PHONE_DISPLAY}</a></li>
                <li className="flex items-start gap-3"><Icon name="location_on" className="text-[20px] text-primary-container mt-0.5" /><span><span className="font-semibold text-text-heading">Office:</span> {OFFICE_ADDRESS}</span></li>
                <li className="flex items-start gap-3"><Icon name="biotech" className="text-[20px] text-primary-container mt-0.5" /><span><span className="font-semibold text-text-heading">R&amp;D Facility:</span> {RND_ADDRESS}</span></li>
                <li className="flex items-start gap-3"><Icon name="location_on" className="text-[20px] text-primary-container mt-0.5" /><span><span className="font-semibold text-text-heading">Malaysia Office:</span> {MALAYSIA_OFFICE}</span></li>
              </ul>
            </Reveal>
            <Reveal className="bg-surface-card border border-border-subtle rounded-xl p-space-lg flex flex-col justify-between">
              {SOCIAL_LINKS.length > 0 ? (
                <ul className="space-y-space-sm">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors"><span aria-hidden="true" className="w-9 h-9 rounded-full border border-border-subtle flex items-center justify-center text-primary-container">{s.name === "X" ? <XLogo className="w-[15px] h-[15px]" /> : null}</span><span className="font-body-md text-body-md break-all">{s.handle}</span></a></li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-space-lg grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                <a href="/shop" className="inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-gold to-bronze text-on-primary font-button-text text-button-text uppercase tracking-widest hover:opacity-90 transition-opacity">Shop our products</a>
                <a href="/contact" className="inline-flex items-center justify-center gap-2 py-3 rounded-lg border border-bronze text-bronze font-button-text text-button-text uppercase tracking-widest hover:bg-surface-container transition-colors">Contact us</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
