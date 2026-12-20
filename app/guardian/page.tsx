import { ServicePage, serviceMetadata } from "../service";

const guardian = {
  path: "/guardian" as const,
  name: "Homevoi Guardian",
  title: "NRI Property Care in Kottayam | Homevoi Guardian",
  description: "Arrange monthly care for a vacant house in Kottayam. Get inspection photos, interior cleaning and garden upkeep for ₹7,999 per month with Homevoi Guardian.",
  headline: "Property care for your home in Kottayam",
  intro: "When your house sits empty between trips to Kerala, it can be hard to tell what needs attention. Our local team visits each month. You can review inspection photos and decide on repairs from wherever you live.",
  terms: "For homes up to 1,800 sq ft with up to 3 bedrooms on plots up to 10 cents. Ask us for a quote if your property exceeds any of these limits.",
  section: "What your monthly plan covers",
  items: [
    ["A property inspection", "Tell us about areas you’re concerned about before the visit. Your representative shares photographs and observations in the Homevoi app so you can see what they found."],
    ["Interior cleaning", "We sweep or vacuum, mop floors, dust reachable surfaces and remove cobwebs. We also give kitchen and bathroom surfaces a light wipe-down."],
    ["Garden upkeep", "We cut grass, do light weeding and pruning, and clear routine cuttings. If the garden has become overgrown, we quote separately for heavy clearance."],
    ["Repair coordination", "If the team spots a damp patch, for example, you can review the photo and ask for a repair estimate. You decide whether to approve the proposed work and cost."],
  ],
  questions: [
    ["How do I arrange access to a locked house from abroad?", "Share your locality, floor area, bedroom count and plot size. Before the first visit, we’ll confirm coverage and agree with you on how the team can enter the property."],
    ["Does a 2,000 sq ft house qualify for the standard price?", "A 2,000 sq ft house exceeds the floor area limit even if it has only two bedrooms. Contact us for a separate quote."],
    ["What if I need extra cleaning before I return to Kerala?", "Tell us your expected arrival date and which rooms need attention. We’ll confirm availability and quote separately for extra visits or more extensive cleaning."],
  ],
};
export const metadata = serviceMetadata(guardian);
export default function Guardian() { return <ServicePage service={guardian} />; }
