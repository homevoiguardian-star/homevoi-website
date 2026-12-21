import PlayStoreButton from "../play-store-button";
import type { Metadata } from "next";
import { logo } from "../site";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import brand from "../accountdeletion/request.module.css";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Homevoi",
  description: "How Homevoi collects, uses and protects information across our website, app, Guardian and TaskMaster services, and how to contact us about your data.",
  twitter: { card: "summary", images: [logo], title: "Privacy Policy | Homevoi" },
  alternates: { canonical: "/privacypolicy" },
  openGraph: { images: [logo], title: "Privacy Policy | Homevoi", url: "/privacypolicy", description: "Learn how Homevoi handles your personal information and how to make a privacy request." },
};

const sections = [
  ["information", "Information We Collect"], ["use", "How We Use Information"],
  ["sharing", "Sharing And Service Providers"], ["choices", "Your Choices And Requests"],
  ["contact", "Contact Us"],
];

export default function PrivacyPolicy() {
  return <div className={styles.page}>
    <header className={brand.header}><div className={brand.headerInner}>
      <Link className={brand.brand} href="/" aria-label="Homevoi home"><Image src={logo} unoptimized loading="eager" alt="" width={40} height={44} /><span><strong>Homevoi</strong><small>Your trusted presence back home</small></span></Link>
      <Link className={brand.back} href="/"><ArrowLeft size={16} aria-hidden="true" /><span>Back to Home</span></Link>
    </div></header>
    <main className={styles.main}>
      <div className={styles.heading}><span className={styles.icon}><ShieldCheck size={25} aria-hidden="true" /></span><p className={styles.eyebrow}>Your Information. Handled With Care.</p><h1>Privacy Policy</h1><p className={styles.updated}>Effective 8 December 2026 · Updated 20 December 2026</p><p className={styles.lead}>This policy explains how Homevoi Services Pvt Ltd (&ldquo;Homevoi&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information when you use homevoi.in, app.homevoi.in, our mobile app, and our Guardian and TaskMaster services.</p></div>
      <div className={styles.layout}>
        <aside className={styles.sidebar}><nav aria-label="Privacy policy sections"><h2>On This Page</h2>{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className={styles.help}><Mail size={19} aria-hidden="true" /><strong>A Privacy Question?</strong><a href="mailto:guardian@homevoi.in?subject=Privacy%20request">guardian@homevoi.in</a></div></aside>
        <article className={styles.policy}>
          <section id="information"><h2>1. Information We Collect</h2><p>The information we handle depends on the account, service or request involved. It may include:</p><ul>
            <li><strong>Account and contact details:</strong> your name, email address, phone number, district and locality, and account verification information.</li>
            <li><strong>Property details:</strong> property name, address, size, access instructions and other information needed to arrange visits and care.</li>
            <li><strong>Service records:</strong> inspection findings, property photographs, repair proposals, task instructions, appointment preferences, feedback and communications. These may include details about another person if you ask us to assist them.</li>
            <li><strong>Payment records:</strong> agreed amounts, payment requests, transaction references, payment or refund status and receipts. Payment details entered in Razorpay checkout are handled by Razorpay; Homevoi does not store your full card number, CVV or UPI PIN.</li>
            <li><strong>Technical and security information:</strong> device and browser information, IP addresses, sign-in and activity records, and notification subscription identifiers where you enable notifications. Some anti-abuse checks use hashed email or IP identifiers.</li>
            <li><strong>Support and privacy requests:</strong> information you send by email or through forms, including account-deletion requests.</li>
          </ul><p>Please share only what is needed. Do not include passwords, verification codes, payment credentials or unnecessary medical or identity documents in task notes or support forms. Share another person&apos;s information only when you have their permission or appropriate authority.</p></section>
          <section id="use"><h2>2. How We Use Information</h2><p>We use information to create and manage accounts, verify access, link properties, arrange and deliver requested services, publish reports, coordinate repairs and tasks, process and reconcile payments, respond to requests, and send relevant service updates. We also use it to maintain security, prevent misuse, investigate problems, keep business records and meet applicable obligations.</p><p>Details required to create an account or deliver a service are identified in the relevant form. If you do not provide necessary details, we may be unable to provide that account or service.</p></section>
          <section id="sharing"><h2>3. Sharing And Service Providers</h2><p>Homevoi does not sell personal information. We share relevant information with authorised Homevoi staff and representatives, and with technicians or other service providers where needed to carry out your request.</p><p>Our technology providers include:</p><ul>
            <li><strong><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Google Firebase and Google Cloud</a></strong> for account authentication, database and photo storage.</li>
            <li><strong><a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Vercel</a></strong> for website and app hosting and related operational information.</li>
            <li><strong><a href="https://www.zoho.com/privacy.html" target="_blank" rel="noopener noreferrer">Zoho Mail</a></strong> for emails, support correspondence and form submissions.</li>
            <li><strong><a href="https://razorpay.com/privacy-policy/" target="_blank" rel="noopener noreferrer">Razorpay</a></strong> when you use online checkout, for payment processing and related verification.</li>
            <li><strong>Your browser or device notification provider</strong> to deliver notifications you enable, where supported.</li>
          </ul><p>These providers process information under their own terms and privacy policies. We may also disclose information when required by a lawful request or to protect people, accounts and our services. Hosting and service providers may process or store information outside India.</p></section>
          <section id="storage"><h2>4. Cookies And Device Storage</h2><p>On our public website, we save your analytics choice in this browser. If you allow analytics, Google Analytics uses cookies to measure visits, referral sources, device information and clicks on service, app, phone and email links. We do not send calculator entries or contact details as click event values. We do not use these events for personalised advertising. You can decline without affecting our services or change your choice using Analytics preferences at the bottom of this page. Declining stops future website measurement in this browser. <a href="https://policies.google.com/privacy">Read Google’s privacy policy</a>.</p><p>The app uses browser or device storage to maintain sign-in, remember preferences and temporarily save information you enter during account setup. Our hosting, authentication and payment providers may use cookies or similar technologies for their services. Blocking or clearing storage may sign you out or affect how features work.</p></section>
          <section id="notifications"><h2>5. Communications And Permissions</h2><p>We send account, security, booking, payment and service-related communications using the contact details you provide. You can turn optional push notifications off in the app or your device settings. Turning them off does not cancel services or stop essential account and service emails.</p><p>If you choose to upload photographs, the app accesses the photos or files you select, using permissions or system pickers where needed. Property locations are provided through account or property forms; the current app does not request continuous background location tracking.</p></section>
          <section id="retention"><h2>6. How Long We Keep Information</h2><p>Retention depends on the type of record and why it is needed, including account and service administration, support, accounting, security, disputes and legal requirements. We do not promise a single retention period for every record.</p><p>Deletion requests are reviewed manually. Some transaction, correspondence or security records may need to be retained after an account is closed. We will explain the scope of deletion and any information that needs to be retained when handling your request. Copies in provider recovery systems may take additional time to be removed.</p></section>
          <section id="choices"><h2>7. Your Choices And Requests</h2><p>You can contact us to ask about your personal information, request access or corrections, raise a privacy concern, or ask to withdraw permission for an optional use. If a request affects information needed to provide a service, we will explain the effect on that service.</p><p>To request deletion of your account and associated personal data, use our public form or email us. You do not need to sign in to submit the form. We verify account ownership before processing requests; submitting a request does not immediately delete an account, cancel a service or issue a refund.</p><Link className={styles.deletionLink} href="/accountdeletion">Request Account Deletion <ArrowUpRight size={17} aria-hidden="true" /></Link></section>
          <section id="security"><h2>8. Keeping Information Secure</h2><p>We use HTTPS, authenticated access and role-based restrictions to help protect information. Access is limited according to account roles and assigned work. No internet service or device can be guaranteed completely secure. Keep your sign-in details private and contact us if you suspect unauthorised access.</p></section>
          <section id="children"><h2>9. Children And Family Information</h2><p>Homevoi accounts and service bookings are intended for adults. If you share family information for a requested service, provide only what is necessary and make sure you have appropriate authority. Contact us if you believe a child&apos;s information has been submitted without appropriate permission.</p></section>
          <section id="updates"><h2>10. Changes To This Policy</h2><p>We may update this policy as our services or practices change. We will publish the updated version here with a revised date and provide additional notice where required.</p></section>
          <section id="contact"><h2>11. Contact Us</h2><p>For privacy questions, access or correction requests, deletion requests or complaints, contact the Homevoi team:</p><address><strong>Homevoi Services Pvt Ltd</strong><br />R2, Centerspace Coworking, Annankunnu Road<br />Kottayam, Kerala 686001<br /><a href="mailto:guardian@homevoi.in?subject=Privacy%20request">guardian@homevoi.in</a><br /><a href="tel:+919495254399">+91 94952 54399</a></address><p>Please include enough information to identify your account and explain your request, but do not send passwords or payment credentials.</p></section>
        </article>
      </div>
    </main>
    <footer className={styles.footer}><span>© {new Date().getFullYear()} Homevoi Services Pvt Ltd</span><Link href="/">Home</Link><Link href="/accountdeletion">Account Deletion</Link><PlayStoreButton /></footer>
  </div>;
}
