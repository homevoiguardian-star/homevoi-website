import PlayStoreButton from "../play-store-button";
import { logo } from "../site";
import Image from "next/image";
import Link from "next/link";
import s from "../home.module.css";
import g from "./guides.module.css";

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return <div className={s.site}>
    <header className={s.header}><div className={s.headerInner}>
      <Link className={s.brand} href="/"><Image src={logo} unoptimized loading="eager" width={38} height={38} alt=""/>Homevoi</Link>
      <nav className={s.nav}><Link href="/guardian">Guardian</Link><Link href="/taskmaster">TaskMaster</Link><Link href="/#contact">Contact</Link></nav>
      <Link className={s.primary+" "+s.accountLink} href="/guides">All guides</Link>
    </div></header>
    <main className={g.main}>{children}</main>
    <footer className={s.footer}><Link href="/">Homevoi</Link><Link href="/privacypolicy">Privacy Policy</Link><PlayStoreButton /></footer>
  </div>;
}
