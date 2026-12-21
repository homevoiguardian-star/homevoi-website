import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl, logo } from "../../site";
import { guides } from "../content";
import Budget from "../budget";
import g from "../guides.module.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({slug})=>({slug}));
async function findGuide({params}: Props){
  const {slug}=await params;
  return guides.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props: Props){
  const item=await findGuide(props);
  const title=item.title+" | Homevoi";
  const description=item.intro;
  const url="/guides/"+item.slug;
  return {title,description,alternates:{canonical:url},
    openGraph:{images:[logo],title,description,url,type:"article",siteName:"Homevoi"},
    twitter:{images:[logo],title,description,card:"summary"}};
}
export default async function Article(props: Props){
  const item=await findGuide(props);
  const next=guides.find(other=>other.slug===item.next)!;
  const schema={"@context":"https://schema.org","@type":"Article",headline:item.title,description:item.intro,
    mainEntityOfPage:siteUrl+"/guides/"+item.slug,author:{"@type":"Organization",name:"Homevoi",url:siteUrl,logo:siteUrl+logo}};
  return <article className={g.article}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <span><Link href="/guides">Homevoi Guides</Link> / {item.topic}</span>
    <h1>{item.title}</h1><p className={g.intro}>{item.intro}</p>
    {item.sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
    <aside><h2>{item.label}</h2><p>{item.example}</p></aside>
    {item.slug==="vacant-house-maintenance-cost-kerala" && <Budget/>}
    <div className={g.links}>
      <Link href={item.task?"/taskmaster":"/guardian"}>{item.task?"Explore TaskMaster local assistance":"See Guardian’s monthly property care plan"} →</Link>
      <Link href={"/guides/"+next.slug}>Read next · {next.title} →</Link>
    </div>
  </article>;
}
