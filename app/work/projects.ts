export interface Project {
  slotId: string;
  placeholder: string;
  type: string;
  services: string;
  name: string;
  desc: string;
  stat1: string;
  stat1Label: string;
  stat2: string;
  stat2Label: string;
}

export const projects: Project[] = [
  {
    slotId: "work-clinic",
    placeholder: "Drop clinic project shot",
    type: "Dental clinic",
    services: "Website · Booking · Google Ads",
    name: "Bright Smile Dental",
    desc: "A new site with direct booking, plus search ads for high-intent local patients.",
    stat1: "3.2×",
    stat1Label: "more online bookings",
    stat2: "−40%",
    stat2Label: "cost per lead",
  },
  {
    slotId: "work-salon",
    placeholder: "Drop salon project shot",
    type: "Hair salon",
    services: "Brand · Social · Content",
    name: "Studio Marlowe",
    desc: "A full rebrand and a content engine that keeps the chairs full week after week.",
    stat1: "12k",
    stat1Label: "new followers in 6 months",
    stat2: "85%",
    stat2Label: "slots booked in advance",
  },
  {
    slotId: "work-physio",
    placeholder: "Drop physio project shot",
    type: "Physiotherapy",
    services: "Website · Automation",
    name: "Align Physio",
    desc: "Automated WhatsApp reminders and intake forms — no-shows nearly disappeared.",
    stat1: "−70%",
    stat1Label: "fewer no-shows",
    stat2: "6h/wk",
    stat2Label: "admin time saved",
  },
  {
    slotId: "work-cafe",
    placeholder: "Drop café project shot",
    type: "Café & bakery",
    services: "Meta Ads · Photography",
    name: "Fern & Flour",
    desc: "Product photography and Instagram ads that turned scrollers into regulars.",
    stat1: "2.4×",
    stat1Label: "return on ad spend",
    stat2: "+58%",
    stat2Label: "weekend foot traffic",
  },
];
