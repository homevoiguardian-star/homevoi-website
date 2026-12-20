"use client";
import { useState } from "react";
import g from "./guides.module.css";
const format = (n: number) => "₹"+n.toLocaleString("en-IN",{maximumFractionDigits:2});
export default function Budget(){
  const [base,setBase]=useState("7999");
  const [extras,setExtras]=useState("0");
  const total=Number(base)*12+Number(extras);
  return <section className={g.budget}>
    <h2>Estimate your annual cost</h2>
    <label>Monthly plan (₹)<input type="number" min="0" step="any" value={base} onChange={e=>setBase(e.target.value)}/></label>
    <label>Extra work for the year (₹)<input type="number" min="0" step="any" value={extras} onChange={e=>setExtras(e.target.value)}/></label>
    <output aria-live="polite">{base && extras && Number(base)>=0 && Number(extras)>=0 && Number.isFinite(total)
      ? format(total)+" per year · "+format(total/12)+" per month on average"
      : "Enter a value of zero or more in each field."}</output>
    <p>This estimate stays on your device. It is not a booking or quote.</p>
  </section>;
}
