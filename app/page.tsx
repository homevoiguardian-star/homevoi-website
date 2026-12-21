import { playStoreName, playStoreUrl } from "./play-store";
import PlayStoreButton from "./play-store-button";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { siteUrl, logo, shareImage } from "./site";
import styles from "./home.module.css";

const guardianServices = [
  { pose: "inspection", title: "Monthly Property Inspection", description: "A local Homevoi representative checks the property and shares photographs and observations in the app, so you can spot issues and decide what needs attention." },
  { pose: "cleaning", title: "Monthly Interior Cleaning", description: "Sweeping or vacuuming, mopping, reachable dusting and cobweb removal, plus a light wipe-down of kitchen and bathroom surfaces." },
  { pose: "garden", title: "Monthly Garden Upkeep", description: "Grass cutting, light weeding and pruning, and clearing routine cuttings within your plan’s plot limit." },
  { pose: "repairs", title: "Repair Quotes And Coordination", description: "If a visit flags an issue, we can coordinate a repair quote. You review the scope and estimate before approving the work." },
];

const phone = "+919495254399";
const email = "guardian@homevoi.in";
const signupUrl = "https://app.homevoi.in/";

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl + "/#business",
  name: "Homevoi",
  legalName: "Homevoi Services Pvt Ltd",
  url: siteUrl + "/",
  logo: siteUrl + logo,
  image: siteUrl + shareImage,
  telephone: phone,
  email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R2, Centerspace Coworking, Annankunnu Road",
    addressLocality: "Kottayam",
    addressRegion: "Kerala",
    postalCode: "686001",
    addressCountry: "IN",
  },
  areaServed: "Kottayam, Kerala",
  makesOffer: [
    {
      "@type": "Offer",
      url: siteUrl + "/guardian",
      itemOffered: {
        "@type": "Service",
        name: "Homevoi Guardian",
        serviceType: "Monthly property inspection, interior cleaning and garden upkeep",
      },
      priceSpecification: {
        "@type": "UnitPriceSpecification", priceCurrency: "INR", price: 7999, unitText: "month",
      },
    },
    {
      "@type": "Offer",
      url: siteUrl + "/taskmaster",
      itemOffered: {
        "@type": "Service",
        name: "Homevoi TaskMaster",
        serviceType: "Local assistance with errands and technician coordination",
      },
      priceSpecification: {
        "@type": "UnitPriceSpecification", priceCurrency: "INR", minPrice: 299, unitText: "task",
      },
    },
  ],
};

const homepage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": siteUrl + "/#webpage",
  url: siteUrl + "/",
  about: { "@id": business["@id"] },
  isPartOf: {
    "@type": "WebSite",
    "@id": siteUrl + "/#website",
    name: "Homevoi",
    url: siteUrl + "/",
    publisher: { "@id": business["@id"] },
  },
  relatedLink: [playStoreUrl, signupUrl],
  mentions: {
    "@type": "WebPage",
    name: playStoreName + " on Google Play",
    url: playStoreUrl,
    description: "Download the Homevoi Android app for property care and local assistance in Kottayam.",
  },
};

function ServiceCharacter({ pose }: { pose: string }) {
  return <span className={styles.serviceCharacter} data-pose={pose} aria-hidden="true" />;
}

export default function HomevoiLanding() {
  return (
    <div className={styles.site}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepage) }} />
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#" aria-label="Homevoi home">
            <Image src={logo} unoptimized loading="eager" alt="" width={38} height={38} />
            Homevoi
          </a>
          <nav aria-label="Main navigation" className={styles.nav}>
            <a href="#guardian">Guardian</a>
            <a href="#taskmaster">TaskMaster</a>
            <a href="#contact">Contact</a>
          <Link href="/guides">Guides</Link></nav>
          <a className={`${styles.primary} ${styles.accountLink}`} href={signupUrl}>Sign In / Sign Up</a>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Property Care &amp; Local Assistance</p>
            <h1 id="hero-heading">Your Trusted Presence Back Home.</h1>
            <p>Our Kottayam team checks your home, cleans the rooms and tends the garden. Review photos and inspection notes or request help with everyday tasks in the Homevoi app.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#guardian">Explore Guardian <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className={styles.secondary} href="#taskmaster">Explore TaskMaster</a>
              <PlayStoreButton />
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image src="/images/homevoi-porch-at-twilight.webp" alt="A Homevoi wizard watches over a warmly lit home as an older couple relaxes on the porch" fill sizes="(max-width: 900px) 100vw, (max-width: 1228px) 57vw, 672px" priority />
          </div>
        </section>

        <section id="guardian" className={styles.section} aria-labelledby="guardian-heading">
          <div className={`${styles.sectionHeading} ${styles.guardianHeading}`}>
            <div>
              <h2 id="guardian-heading">Homevoi Guardian</h2>
              <p>Monthly home maintenance for NRIs and families living away from Kottayam.</p>
            </div>
          </div>
          <div className={styles.guardianGrid}>
            <div className={styles.serviceGrid}>
              {guardianServices.map(({ pose, title, description }) => (
                <article className={styles.service} key={title}>
                  <ServiceCharacter pose={pose} />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
            <aside className={styles.priceCard} aria-label="Guardian subscription price">
              <h3>Guardian Subscription</h3>
              <p className={styles.price}>₹7,999 <span>/ month</span></p>
              <p>Covers homes up to 1,800 sq ft, up to 3 bedrooms, and plots up to 10 cents. Larger homes and plots are quoted separately.</p>
              <a className={styles.primary} href={signupUrl}>Sign up for Homevoi Guardian <ArrowUpRight size={17} aria-hidden="true" /></a>
              <Link className={styles.detailLink} href="/guardian">View Guardian coverage and pricing →</Link>
            </aside>
          </div>
        </section>

        <section aria-labelledby="how-heading">
          <div className={styles.sectionHeading}>
            <div><h2 id="how-heading">How Guardian Works</h2></div>
          </div>
          <ol className={styles.steps}>
            <li><h3>Tell Us About Your Home</h3><p>Share its location, size and what needs attention. We’ll confirm coverage and agree on access and the scope of our visits.</p></li>
            <li><h3>We Take Care Of The Visits</h3><p>Our local team handles routine cleaning, garden upkeep and the scheduled property inspection.</p></li>
            <li><h3>See What Happened</h3><p>Review inspection photos and findings in the Homevoi app. If there’s a repair to consider, you decide whether it goes ahead.</p></li>
          </ol>
        </section>

        <section id="taskmaster" className={styles.taskmaster} aria-labelledby="taskmaster-heading">
          <div>
            <ServiceCharacter pose="taskmaster" />
            <p className={styles.kicker}>Local assistance in Kottayam</p>
            <h2 id="taskmaster-heading">Homevoi TaskMaster</h2>
            <p>Request a one-off task in the Homevoi app. A local representative handles the work, and you can track progress from wherever you are.</p>
            <ul className={styles.taskExamples}>
              <li>Pick up and deliver groceries</li>
              <li>Collect medicines from a pharmacy</li>
              <li>Help book a hospital appointment (non-medical assistance)</li>
              <li>Arrange a technician for home repairs</li>
            </ul>
          </div>
          <div className={styles.taskmasterBooking}>
            <p className={styles.price}>From ₹299 <span>/ task</span></p>
            <p>We confirm the scope and price before booking.</p>
            <a className={styles.secondary} href={signupUrl}>Request a TaskMaster <ArrowUpRight size={17} aria-hidden="true" /></a>
              <Link className={styles.detailLink} href="/taskmaster">See TaskMaster errands and booking details →</Link>
          </div>
        </section>

        <section className={styles.contact}>
          <div><h2>Homevoi Guides</h2><p>Plan a home visit, estimate annual costs or prepare for the Kerala monsoon.</p></div>
          <Link className={styles.primary} href="/guides">Explore the guides →</Link>
        </section>

        <section aria-labelledby="questions-heading">
          <div className={styles.sectionHeading}>
            <div><h2 id="questions-heading">Common Questions</h2></div>
          </div>
          <div className={styles.questions}>
            <details>
              <summary>Where can I download the Homevoi app for Android?</summary>
              <p>Download <a className="underline" href={playStoreUrl}>{playStoreName} on Google Play</a> for free. You can review Guardian inspection photos and request TaskMaster errands in Kottayam. Services are priced separately. You can also <a className="underline" href={signupUrl}>use Homevoi in your browser</a>.</p>
            </details>
            <details><summary>Can you look after a locked house in Kottayam?</summary><p>Yes. Share the location and size of your home so we can confirm coverage and agree on access before the first visit. With Guardian, you can review photos of the property and approve repair estimates from wherever you live.</p></details>
            <details><summary>Which service should I use for a one-off errand?</summary><p>Choose TaskMaster for requests such as a pharmacy pickup or arranging a plumber. Tasks start at ₹299. We confirm the work and price before you book.</p></details>
            <details>
              <summary>What’s the story behind Homevoi?</summary>
              <p>Our name was inspired by the Domovoi, a guardian spirit said to watch over the home in Russian folklore. We started Homevoi with that idea in mind. When you live far away, it helps to have someone nearby who can check on your home, take care of it, and keep you in the loop.</p>
            </details>
            <details><summary>Can I arrange property care from abroad?</summary><p>Yes. Share your property details with us and we’ll discuss how the team can access the home. You can review inspection updates in the app from wherever you are.</p></details>
            <details><summary>What if my property is larger or needs extra work?</summary><p>We’ll confirm the scope and quote for larger properties, additional visits, heavy garden clearance or more extensive cleaning separately.</p></details>
            <details><summary>How are repairs handled?</summary><p>We coordinate an estimate for the work. You can review the scope and price before deciding whether to proceed.</p></details>
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading">Contact Us</h2>
            <p>Talk to our team about your property or a task you need help with.</p>
            <address className={styles.officeAddress}>
              <strong>Homevoi Services Pvt Ltd</strong><br />
              R2, Centerspace Coworking, Annankunnu Road<br />
              Kottayam, Kerala 686001
            </address>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href={`tel:${phone}`}><Phone size={16} aria-hidden="true" /> +91 94952 54399</a>
            <a className={styles.secondary} href={`mailto:${email}?subject=Homevoi%20enquiry`}><Mail size={17} aria-hidden="true" /> {email}</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Homevoi Services Pvt Ltd</span>
        <Link href="/guides">Homevoi Guides</Link> <Link href="/privacypolicy">Privacy Policy</Link>
        <Link href="/accountdeletion">Account Deletion</Link>
        <PlayStoreButton />
      </footer>
    </div>
  );
}
