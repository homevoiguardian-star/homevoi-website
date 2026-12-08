"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./request.module.css";

export default function DeletionForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const submitting = useRef(false);
  const success = useRef<HTMLDivElement>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true); setError("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/accountdeletion", {
        method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), phone: data.get("phone"), reason: data.get("reason"), website: data.get("website"), confirm: data.get("confirm") === "yes" }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || !result?.reference) throw new Error(result?.error || "We could not confirm your request was sent. Please contact guardian@homevoi.in before trying again.");
      setReference(result.reference);
      requestAnimationFrame(() => { success.current?.focus(); success.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    } catch (failure) {
      setError(failure instanceof Error && failure.name !== "TimeoutError" && failure.name !== "TypeError" ? failure.message : "We could not confirm your request was sent. Please contact guardian@homevoi.in before trying again.");
    } finally { submitting.current = false; setPending(false); }
  }

  if (reference) return <div className={styles.success} ref={success} tabIndex={-1} role="status">
    <CheckCircle2 size={36} aria-hidden="true" /><h2>Request Sent</h2>
    <p>Your request has been sent to Homevoi for manual review. Our team will contact you to verify account ownership before proceeding.</p>
    <div className={styles.reference}><span>Your Reference</span><strong>{reference}</strong></div>
    <p>Your account is still available while the request is reviewed.</p>
    <Link className={styles.return} href="/">Return to Homevoi <ArrowRight size={17} aria-hidden="true" /></Link>
  </div>;

  return <form onSubmit={submit} className={styles.form}>
    <div className={styles.formHeading}><h2>Account Details</h2><p>Use the email address associated with your Homevoi account.</p></div>
    <fieldset disabled={pending}>
      <label htmlFor="deletion-name">Full Name <span aria-hidden="true">*</span></label>
      <input id="deletion-name" name="name" required autoComplete="name" maxLength={150} />
      <label htmlFor="deletion-email">Account Email Address <span aria-hidden="true">*</span></label>
      <input id="deletion-email" name="email" type="email" required autoComplete="email" maxLength={254} inputMode="email" />
      <label htmlFor="deletion-phone">Phone Number <small>Optional</small></label>
      <input id="deletion-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Include country code" aria-describedby="deletion-phone-help" />
      <p id="deletion-phone-help" className={styles.help}>A contact number can help our team follow up.</p>
      <label htmlFor="deletion-reason">Additional Details <small>Optional</small></label>
      <textarea id="deletion-reason" name="reason" maxLength={2000} rows={3} placeholder="Anything you would like our team to know" aria-describedby="deletion-details-help" />
      <p id="deletion-details-help" className={styles.help}>Do not include passwords, verification codes or payment details.</p>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor="deletion-website">Website</label><input id="deletion-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className={styles.confirm}><input name="confirm" type="checkbox" value="yes" required /><span>I request deletion of my Homevoi account and associated personal data. I understand Homevoi will verify this request before processing it.</span></label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" className={styles.submit} aria-busy={pending}>{pending ? "Sending Request…" : "Send Deletion Request"}<ArrowRight size={17} aria-hidden="true" /></button>
    </fieldset>
    <p className={styles.delivery}>Sent securely to <a href="mailto:guardian@homevoi.in">guardian@homevoi.in</a> for manual review.<br /><Link href="/privacypolicy">Read Our Privacy Policy</Link></p>
  </form>;
}
