export interface Value {
  num: string;
  title: string;
  desc: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const values: Value[] = [
  { num: "01", title: "Results over deliverables", desc: "A pretty website that doesn't bring bookings is a failure. Everything we make has a job." },
  { num: "02", title: "Plain language", desc: "No jargon, no mystery reports. You'll always know what we're doing and why." },
  { num: "03", title: "Long-term partners", desc: "We'd rather grow with you for years than disappear after launch." },
];

export const stats: Stat[] = [
  { value: "40+", label: "projects shipped" },
  { value: "92%", label: "clients stay past year one" },
  { value: "6", label: "industries served" },
  { value: "1", label: "point of contact — always" },
];
