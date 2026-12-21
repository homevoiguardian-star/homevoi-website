import PlayStoreButton from "../play-store-button";
import type { Metadata } from "next";
import { logo } from "../site";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import DeletionForm from "./request-form";
import styles from "./request.module.css";

export const metadata: Metadata = {
  title: "Request Account Deletion | Homevoi",
  description: "Request deletion of your Homevoi account and associated personal data. Our team reviews requests and verifies account ownership before processing.",
  twitter: { card: "summary", images: [logo], title: "Request Account Deletion | Homevoi" },
  alternates: { canonical: "/accountdeletion" },
  openGraph: { images: [logo], title: "Request Account Deletion | Homevoi", url: "/accountdeletion", description: "Send an account deletion request to Homevoi for manual review." },
  robots: { index: true, follow: true },
};

export default function AccountDeletion() {
  return <div className={styles.page}>
    <header className={styles.header}><div className={styles.headerInner}>
      <Link className={styles.brand} href="/" aria-label="Homevoi home"><Image src={logo} unoptimized loading="eager" alt="" width={40} height={44} /><span><strong>Homevoi</strong><small>Your trusted presence back home</small></span></Link>
      <Link className={styles.back} href="/"><ArrowLeft size={16} aria-hidden="true" /><span>Back to Home</span></Link>
    </div></header>
    <main className={styles.main}>
      <section className={styles.intro} aria-labelledby="deletion-title">
        <div className={styles.icon}><ShieldCheck size={25} aria-hidden="true" /></div>
        <p className={styles.eyebrow}>Your Homevoi Account</p>
        <h1 id="deletion-title">Request Account Deletion</h1>
        <p>To request deletion of your Homevoi account and associated personal data, send your details to our team below. You do not need to sign in.</p>
        <div className={styles.next}><h2>What Happens Next</h2><ol>
          <li><strong>Send Your Request</strong><span>Your request goes to guardian@homevoi.in.</span></li>
          <li><strong>Verify Your Account</strong><span>Our team will contact you to confirm account ownership and the scope of deletion.</span></li>
          <li><strong>Receive Confirmation</strong><span>We will confirm what can be deleted, explain any records that need to be retained, and notify you when processing is complete.</span></li>
        </ol></div>
        <p className={styles.note}>Submitting this form does not immediately delete your account, cancel an active service or issue a refund. Our team handles each request manually.</p>
      </section>
      <section className={styles.card} aria-label="Account deletion request form"><DeletionForm /></section>
    </main>
    <footer className={styles.footer}><Mail size={15} aria-hidden="true" /><span>Need help? <a href="mailto:guardian@homevoi.in">guardian@homevoi.in</a></span><PlayStoreButton /></footer>
  </div>;
}
