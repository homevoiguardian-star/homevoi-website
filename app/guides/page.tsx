import { logo } from "../site";
import Link from "next/link";
import { guides } from "./content";
import g from "./guides.module.css";
const title = "Kerala Home Care Guides for NRIs & Families | Homevoi";
const description = "Plan a visit to a locked house, estimate annual maintenance costs and arrange errands for family in Kottayam with practical guides from Homevoi.";
export const metadata = {
  title, description, alternates: { canonical: "/guides" },
  openGraph: { images: [logo], title, description, url: "/guides", type: "website" },
  twitter: { images: [logo], title, description, card: "summary" },
};
export default function Guides() {
  return <>
    <div className={g.hero}>
      <span>Homevoi Guides</span>
      <h1>Caring for your Kerala home from afar</h1>
      <p>Plan a monthly visit, budget for repairs or arrange a little help for family in Kottayam.</p>
    </div>
    <div className={g.grid}>{guides.map(item =>
      <Link key={item.slug} href={"/guides/"+item.slug}>
        <span>{item.topic}</span><h2>{item.title}</h2><p>{item.intro}</p>
        <strong>Read guide →</strong>
      </Link>)}</div>
  </>;
}
