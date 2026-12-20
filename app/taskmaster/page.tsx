import { ServicePage, serviceMetadata } from "../service";

const taskmaster = {
  path: "/taskmaster" as const,
  name: "Homevoi TaskMaster",
  title: "Local Assistance & Errand Services in Kottayam | Homevoi",
  description: "Book one-off errands in Kottayam from ₹299. Request grocery delivery, pharmacy pickup, hospital appointment booking or help arranging a home repair technician.",
  headline: "Local assistance and errands in Kottayam",
  intro: "Need someone to pick up groceries for your family or find a plumber while you’re away? Send a one-off request through Homevoi TaskMaster and track its progress in the app.",
  terms: "We confirm the work and price before you book. Share the locality, timing and any pickup or delivery details with your request.",
  section: "What can you request?",
  items: [
    ["Grocery pickup and delivery", "Send your shopping list, quantities and delivery location. Mention any brands you prefer and whether a substitute is acceptable if something is out of stock."],
    ["Medicine pickup", "Ask a local representative to collect medicines from a pharmacy. Include the pharmacy location and where the order needs to go."],
    ["Hospital appointment booking", "Tell us the hospital, department and preferred dates. We can help arrange the appointment. This is a non-medical booking service."],
    ["Technician coordination", "Describe the issue and when someone can give the technician access. For a leaking tap, for example, ask us to arrange a plumber and include your preferred visit time."],
  ],
  questions: [
    ["Can I request a task from outside Kerala?", "Yes. Enter the Kottayam location where the task needs to happen. If someone else will receive a delivery, agree on a convenient time with them first."],
    ["What does the ₹299 starting price cover?", "₹299 is the starting price for a task. The final quote depends on the work involved. Confirm the cost of purchases, parts or technician fees with the team before booking."],
    ["How should I describe my request?", "For example, “Please collect two bags of groceries from the shop near my home in Kottayam and deliver them to my parents on Saturday morning. Please confirm the cost and timing first.”"],
  ],
};
export const metadata = serviceMetadata(taskmaster);
export default function TaskMaster() { return <ServicePage service={taskmaster} />; }
