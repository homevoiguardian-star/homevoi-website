import { guides } from "./guides/content";
import PlayStoreButton from "./play-store-button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl, logo, shareImage } from "./site";
import s from "./home.module.css";

type Service = {
  path: "/guardian" | "/taskmaster";
  name: string;
  title: string;
  description: string;
  headline: string;
  intro: string;
  terms: string;
  section: string;
  items: string[][];
  questions: string[][];
};

export function serviceMetadata({ path, title, description }: Service): Metadata {
  const images = [path === "/guardian" ? shareImage : logo];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", title, description, siteName: "Homevoi", locale: "en_IN", url: path, images },
    twitter: { card: path === "/guardian" ? "summary_large_image" : "summary", title, description, images },
  };
}

export function ServicePage({ service: p }: { service: Service }) {
  const monthly = p.path === "/guardian";
  const schema = {
    "@context": "https://schema.org", "@type": "Service",
    name: p.name, description: p.description, url: siteUrl + p.path,
    provider: { "@type": "LocalBusiness", "@id": siteUrl + "/#business", name: "Homevoi", url: siteUrl },
    areaServed: "Kottayam, Kerala, India",
    offers: { "@type": "Offer", priceSpecification: {
      "@type": "UnitPriceSpecification", priceCurrency: "INR",
      ...(monthly ? { price: 7999, unitText: "month" } : { minPrice: 299, unitText: "task" }),
    }},
  };
  return <div className={s.site}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    <header className={s.header}><div className={s.headerInner}>
      <Link className={s.brand} href="/"><Image src={logo} unoptimized loading="eager" alt="" width={38} height={38} />Homevoi</Link>
      <nav className={s.nav}><Link href="/guardian">Guardian</Link><Link href="/taskmaster">TaskMaster</Link><Link href="/#contact">Contact</Link><Link href="/guides">Guides</Link></nav>
      <a className={s.primary+" "+s.accountLink} href="https://app.homevoi.in/">Open app</a>
    </div></header>
    <main className={s.main}>
      <section className={s.taskmaster}>
        <div>
          <span aria-hidden="true" className={s.serviceCharacter} data-pose={monthly ? "inspection" : "taskmaster"} />
          <p className={s.kicker}>{p.name}</p>
          <h1 className={s.serviceTitle}>{p.headline}</h1>
          <p>{p.intro}</p>
        </div>
        <div className={s.taskmasterBooking}>
          <p className={s.price}>{monthly ? "₹7,999" : "From ₹299"} <span>{monthly ? "/ month" : "/ task"}</span></p>
          <p>{p.terms}</p>
          <a href="https://app.homevoi.in/" className={s.secondary}>{monthly ? "Sign up for Guardian" : "Request a task"}</a>
        </div>
      </section>
      <section>
        <div className={s.sectionHeading}><h2>{p.section}</h2></div>
        <div className={s.serviceGrid}>{p.items.map(([title, body]) =>
          <article key={title} className={s.service}><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
      </section>
      <section>
        <div className={s.sectionHeading}><h2>Before you book</h2></div>
        <div className={s.questions}>{p.questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section>
        <div className={s.sectionHeading}><h2>{monthly ? "Planning a home visit" : "Planning a local task"}</h2></div>
        <div className={s.questions}>
          {guides.filter(guide => Boolean(guide.task) === !monthly).slice(0, 2).map(guide =>
            <Link key={guide.slug} className={s.detailLink} href={"/guides/" + guide.slug}>{guide.title} →</Link>
          )}
        </div>
      </section>
      <section className={s.contact}>
        <div><h2>Check coverage in Kottayam</h2><p>Tell us your locality and what you need help with.</p></div>
        <a className={s.primary} href="tel:+919495254399">Call +91 94952 54399</a>
      </section>
      <Link className={s.detailLink} href={monthly ? "/taskmaster" : "/guardian"}>
        {monthly ? "Need a one-off errand? Explore TaskMaster" : "Looking for monthly property care? Explore Guardian"} →
      </Link>
    </main>
    <footer className={s.footer}><Link href="/">Homevoi</Link><Link href="/guides">Homevoi Guides</Link> <Link href="/privacypolicy">Privacy Policy</Link><PlayStoreButton /></footer>
  </div>;
}
