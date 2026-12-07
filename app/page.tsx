import Image from "next/image";
import {
  ArrowUpRight, BrushCleaning, ClipboardCheck, Leaf, Mail, Phone, Wrench,
} from "lucide-react";
import styles from "./home.module.css";

const guardianServices = [
  { icon: ClipboardCheck, title: "Monthly property inspection", description: "A local Homevoi representative checks the property and shares photographs and observations in the app, so you can spot issues and decide what needs attention." },
  { icon: BrushCleaning, title: "Monthly interior clean", description: "Sweeping or vacuuming, mopping, reachable dusting and cobweb removal, plus a light wipe-down of kitchen and bathroom surfaces." },
  { icon: Leaf, title: "Monthly garden upkeep", description: "Grass cutting, light weeding and pruning, and clearing routine cuttings within your plan’s plot limit." },
  { icon: Wrench, title: "Repair quotes and coordination", description: "If a visit flags an issue, we can coordinate a repair quote. You review the scope and estimate before approving the work." },
];

const phone = "+917012069145";
const email = "guardian@homevoi.in";
const signupUrl = "https://app.homevoi.in/";

// Match the Guardian plan and TaskMaster sign-up artwork in Homevoi V2.
const serviceIconPaths = {
  guardian: "M3 10l9-7 9 7v10H3z M9 20v-7h6v7",
  taskmaster: "M3 8h18v12H3z M8 8V4h8v4 M3 13h18 M10 13v2h4v-2",
};

function ServiceIcon({ service }: { service: keyof typeof serviceIconPaths }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={serviceIconPaths[service]} />
    </svg>
  );
}

export default function HomevoiLanding() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#" aria-label="Homevoi home">
            <Image src="/logo.png" alt="" width={38} height={38} />
            Homevoi
          </a>
          <nav aria-label="Main navigation" className={styles.nav}>
            <a href="#guardian">Guardian</a>
            <a href="#taskmaster">TaskMaster</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className={styles.accountActions}>
            <a className={styles.signIn} href={`${signupUrl}#sign-in`}>Sign in</a>
            <a className={styles.primary} href={signupUrl}>Sign up</a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Home care in Kottayam, Kerala</p>
            <h1 id="hero-heading">Your trusted presence back home.</h1>
            <p>A home you can come back to, even when life takes you far away. Our team checks, cleans and maintains your property, and shares updates you can review from wherever you live.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#guardian">Explore Guardian <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className={styles.secondary} href="#taskmaster">Explore TaskMaster</a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image src="/images/homevoi-porch-at-twilight.webp" alt="A Homevoi wizard watches over a warmly lit home as an older couple relaxes on the porch" fill sizes="(max-width: 900px) 100vw, (max-width: 1228px) 57vw, 672px" priority />
          </div>
        </section>

        <section id="guardian" className={styles.section} aria-labelledby="guardian-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.icon}><ServiceIcon service="guardian" /></span>
            <div><h2 id="guardian-heading">Homevoi Guardian</h2><p>Ongoing care for your property, with updates you can follow from anywhere.</p></div>
          </div>
          <div className={styles.guardianGrid}>
            <div className={styles.serviceGrid}>
              {guardianServices.map(({ icon: Icon, title, description }) => (
                <article className={styles.service} key={title}>
                  <span className={styles.icon}><Icon size={21} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
            <aside className={styles.priceCard} aria-label="Guardian subscription price">
              <h3>Guardian subscription</h3>
              <p className={styles.price}>₹7,999 <span>/ month</span></p>
              <p>Covers homes up to 1,800 sq ft, up to 3 bedrooms, and plots up to 10 cents. Larger homes and plots are quoted separately.</p>
              <a className={styles.primary} href={signupUrl}>Sign up for Homevoi Guardian <ArrowUpRight size={17} aria-hidden="true" /></a>
            </aside>
          </div>
        </section>

        <section aria-labelledby="how-heading">
          <div className={styles.sectionHeading}>
            <div><h2 id="how-heading">How Guardian works</h2></div>
          </div>
          <ol className={styles.steps}>
            <li><h3>Tell us about your home</h3><p>Share its location, size and what needs attention. We’ll confirm coverage and agree on access and the scope of your visits.</p></li>
            <li><h3>We take care of the visits</h3><p>Your local team handles routine cleaning, garden upkeep and the scheduled property inspection.</p></li>
            <li><h3>See what happened</h3><p>Review inspection photos and findings in the Homevoi app. If there’s a repair to consider, you decide whether it goes ahead.</p></li>
          </ol>
        </section>

        <section id="taskmaster" className={styles.taskmaster} aria-labelledby="taskmaster-heading">
          <div>
            <span className={styles.icon}><ServiceIcon service="taskmaster" /></span>
            <p className={styles.kicker}>On-demand assistance</p>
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
          </div>
        </section>

        <section aria-labelledby="questions-heading">
          <div className={styles.sectionHeading}>
            <div><h2 id="questions-heading">Common questions</h2></div>
          </div>
          <div className={styles.questions}>
            <details>
              <summary>What’s the story behind Homevoi?</summary>
              <p>Our name was inspired by the Domovoi, a guardian spirit said to watch over the home in Russian folklore. We started Homevoi with that idea in mind. When you live far away, it helps to have someone nearby who can check on your home, take care of it, and keep you in the loop.</p>
            </details>
            <details><summary>Can I arrange this from outside Kerala?</summary><p>Yes. Share your property details with us and we’ll discuss how the team can access the home. You can review inspection updates in the app from wherever you are.</p></details>
            <details><summary>What if my property is larger or needs extra work?</summary><p>We’ll confirm the scope and quote for larger properties, additional visits, heavy garden clearance or more extensive cleaning separately.</p></details>
            <details><summary>How are repairs handled?</summary><p>We coordinate an estimate for the work. You can review the scope and price before deciding whether to proceed.</p></details>
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading">Contact us</h2>
            <p>Talk to our team about your property or a task you need help with.</p>
            <address className={styles.officeAddress}>
              <strong>Homevoi Services Pvt Ltd</strong><br />
              R2, Centerspace Coworking, Annankunnu Road<br />
              Kottayam, Kerala 686001
            </address>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href={`tel:${phone}`}><Phone size={16} aria-hidden="true" /> +91 70120 69145</a>
            <a className={styles.secondary} href={`mailto:${email}?subject=Homevoi%20enquiry`}><Mail size={17} aria-hidden="true" /> {email}</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Homevoi Services Pvt Ltd</span>
      </footer>
    </div>
  );
}
