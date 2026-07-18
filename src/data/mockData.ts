import type { LucideIcon } from "lucide-react";
import {
  Activity, Bone, Brain, Dumbbell, HeartPulse, Home, Baby, Zap,
  Stethoscope, Syringe, Users, Waves,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  slug: string;
  icon: LucideIcon;
  short: string;
  description: string;
  price: number;
  duration: string;
};

export const services: Service[] = [
  { id: "s1", slug: "sports-injury", title: "Sports Injury Rehabilitation", icon: Dumbbell, short: "Return to peak performance safely.", description: "Comprehensive assessment and progressive rehab for athletes recovering from ligament, tendon and muscle injuries.", price: 80, duration: "45 min" },
  { id: "s2", slug: "neck-pain", title: "Neck Pain Therapy", icon: Activity, short: "Relieve stiffness and restore mobility.", description: "Manual therapy, postural correction and targeted exercise for chronic and acute cervical pain.", price: 60, duration: "40 min" },
  { id: "s3", slug: "back-pain", title: "Back Pain Treatment", icon: Bone, short: "Long-term relief for lower & upper back.", description: "Evidence-based treatment combining mobilisation, dry needling and core stabilisation.", price: 65, duration: "45 min" },
  { id: "s4", slug: "shoulder-rehab", title: "Shoulder Rehabilitation", icon: Activity, short: "Restore range and strength.", description: "Post-injury and post-surgical shoulder programs including rotator cuff and frozen shoulder care.", price: 70, duration: "45 min" },
  { id: "s5", slug: "knee-pain", title: "Knee Pain Therapy", icon: Bone, short: "Reduce pain, rebuild function.", description: "Targeted programs for meniscus, ACL, osteoarthritis and patellofemoral pain.", price: 70, duration: "45 min" },
  { id: "s6", slug: "post-surgery", title: "Post-Surgery Recovery", icon: HeartPulse, short: "Guided recovery after any procedure.", description: "Structured post-operative rehabilitation coordinated with your surgeon's protocol.", price: 90, duration: "60 min" },
  { id: "s7", slug: "stroke-rehab", title: "Stroke Rehabilitation", icon: Brain, short: "Regain independence and movement.", description: "Neuro-rehab focused on motor control, balance and functional independence.", price: 95, duration: "60 min" },
  { id: "s8", slug: "dry-needling", title: "Dry Needling", icon: Syringe, short: "Target deep trigger points.", description: "Precise needling to release myofascial trigger points and reduce chronic pain.", price: 55, duration: "30 min" },
  { id: "s9", slug: "electrotherapy", title: "Electrotherapy", icon: Zap, short: "Modern modalities for faster healing.", description: "TENS, ultrasound and interferential therapy to accelerate tissue repair.", price: 45, duration: "30 min" },
  { id: "s10", slug: "pediatric", title: "Pediatric Physiotherapy", icon: Baby, short: "Gentle care for growing bodies.", description: "Developmental support and rehabilitation for infants, children and adolescents.", price: 75, duration: "45 min" },
  { id: "s11", slug: "womens-health", title: "Women's Health Physiotherapy", icon: Users, short: "Pelvic health & postnatal care.", description: "Pelvic floor rehab, postnatal recovery and continence care in a private setting.", price: 85, duration: "50 min" },
  { id: "s12", slug: "home-visit", title: "Home Visit Physiotherapy", icon: Home, short: "Expert care in your living room.", description: "Full clinical treatment delivered at your home for mobility-limited patients.", price: 110, duration: "60 min" },
];

export type Therapist = {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: number;
  rating: number;
  availableDays: string[];
  photo: string;
  bio: string;
};

const photo = (seed: string) => `https://i.pravatar.cc/400?u=${seed}`;

export const therapists: Therapist[] = [
  { id: "t1", name: "Dr. Ayesha Rahman", qualification: "DPT, MSc Sports Physio", specialization: "Sports Injury", experience: 12, rating: 4.9, availableDays: ["Mon","Tue","Thu","Fri"], photo: photo("ayesha"), bio: "Former national team physio with a decade of pitch-side experience." },
  { id: "t2", name: "Dr. Marcus Chen", qualification: "DPT, OMT Cert.", specialization: "Spine & Manual Therapy", experience: 15, rating: 4.8, availableDays: ["Mon","Wed","Fri","Sat"], photo: photo("marcus"), bio: "Manual therapy specialist focused on complex spinal conditions." },
  { id: "t3", name: "Dr. Priya Nair", qualification: "MPT Neurology", specialization: "Stroke & Neuro Rehab", experience: 10, rating: 4.9, availableDays: ["Tue","Wed","Thu"], photo: photo("priya"), bio: "Neuro-rehab lead with published research in stroke recovery." },
  { id: "t4", name: "Dr. James O'Connor", qualification: "DPT, CSCS", specialization: "Post-Surgery Recovery", experience: 8, rating: 4.7, availableDays: ["Mon","Tue","Wed","Fri"], photo: photo("james"), bio: "Orthopedic post-op rehab and strength reconditioning." },
  { id: "t5", name: "Dr. Sofia Martinez", qualification: "MPT Women's Health", specialization: "Pelvic & Postnatal", experience: 9, rating: 4.9, availableDays: ["Wed","Thu","Fri","Sat"], photo: photo("sofia"), bio: "Compassionate women's health physio and mother of two." },
  { id: "t6", name: "Dr. Ravi Kapoor", qualification: "MPT Pediatrics", specialization: "Pediatric Physio", experience: 11, rating: 4.8, availableDays: ["Mon","Tue","Thu","Sat"], photo: photo("ravi"), bio: "Gentle, playful approach to pediatric developmental care." },
];

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  bloodGroup: string;
  condition: string;
  therapistId: string;
  progress: number;
  photo: string;
  history: string;
  exercises: string[];
  sessions: { date: string; note: string }[];
};

const conditions = [
  "Lower back pain", "ACL recovery", "Frozen shoulder", "Rotator cuff tear",
  "Post-stroke rehab", "Sciatica", "Tennis elbow", "Plantar fasciitis",
  "Cervical spondylosis", "Knee osteoarthritis",
];
const bloods = ["A+","B+","O+","AB+","A-","O-"];

export const patients: Patient[] = Array.from({ length: 20 }, (_, i) => ({
  id: `P-${1001 + i}`,
  name: [
    "Emma Wilson","Liam Patel","Noah Kim","Olivia Garcia","Ava Johnson",
    "Ethan Brown","Sophia Lee","Mason Davis","Isabella Lopez","Lucas Wright",
    "Mia Hernandez","Logan Clark","Charlotte Lewis","Elijah Young","Amelia Hall",
    "James Allen","Harper Scott","Benjamin King","Evelyn Green","Henry Baker",
  ][i],
  age: 22 + ((i * 3) % 45),
  gender: i % 2 === 0 ? "Female" : "Male",
  bloodGroup: bloods[i % bloods.length],
  condition: conditions[i % conditions.length],
  therapistId: therapists[i % therapists.length].id,
  progress: 20 + ((i * 7) % 75),
  photo: photo(`patient-${i}`),
  history: "No significant prior injuries. Symptom onset 6-8 weeks ago, gradual worsening with activity.",
  exercises: ["McKenzie extensions x10", "Glute bridges 3x12", "Bird-dog holds 3x30s", "Wall angels 3x10"],
  sessions: [
    { date: "2026-06-28", note: "Initial assessment, baseline ROM measured." },
    { date: "2026-07-02", note: "Manual therapy + home exercise progression." },
    { date: "2026-07-08", note: "Reports 40% pain reduction, continuing program." },
  ],
}));

export type Appointment = {
  id: string;
  patientId: string;
  therapistId: string;
  serviceId: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
};

export const appointments: Appointment[] = Array.from({ length: 30 }, (_, i) => ({
  id: `A-${2001 + i}`,
  patientId: patients[i % patients.length].id,
  therapistId: therapists[i % therapists.length].id,
  serviceId: services[i % services.length].id,
  date: `2026-07-${String(10 + (i % 20)).padStart(2, "0")}`,
  time: ["09:00","10:30","12:00","14:00","15:30","17:00"][i % 6],
  status: (["Scheduled","Completed","Scheduled","Scheduled","Completed","Cancelled"] as const)[i % 6],
}));

export const testimonials = [
  { id: 1, name: "Rooban", role: "Member · 2 years", text: "Deva always ensures to bring great output from his clients and gives great motivation and proper feasible diets according to personal lifestyle. He always makes sure workout posture to avoid any injuries. Reliable and punctual — always set up ready to start training ahead of time, with an exercise routine planned.", rating: 5, photo: photo("rooban") },
  { id: 2, name: "Chethu Sarathi K G", role: "Local Guide · 1 year", text: "I've been training with Mr. Devaraj for the past 4 months. He understood my goals and provided custom-made workout schedules that suit my needs. Great knowledge of fitness and diet habits — I noticed visible results quickly.", rating: 5, photo: photo("chethu") },
  { id: 3, name: "Anurada Sridharan", role: "Member · 2 years", text: "Mr. Deva is an excellent fitness trainer. His effort for making me fit is awesome. He put together a personalized and comprehensive workout plan for my unique goals AND helped me stay motivated and accountable. He also shares a nutrition diet plan for good health.", rating: 5, photo: photo("anurada") },
  { id: 4, name: "Karthik", role: "Member", text: "I'm Karthik and I'm sharing my experience here — Devraj is a fantastic trainer who tailors workouts to individual needs. Genuinely invested in every client's progress.", rating: 5, photo: photo("karthik") },
  { id: 5, name: "Priya R.", role: "Recovery Client", text: "Came in for post-injury physio recovery and left with better posture and daily strength routines. Care that feels personal.", rating: 5, photo: photo("priyar") },
  { id: 6, name: "Vignesh M.", role: "Muscle Building", text: "Structured plan, measurable gains, and a coach who actually watches your form. Best decision I made this year.", rating: 5, photo: photo("vignesh") },
];

export const faqs = [
  { q: "Do I need a referral to book?", a: "No — you can book directly with any of our therapists. If you have a referral or imaging, bring it along." },
  { q: "How long is a typical session?", a: "Most sessions run 40–60 minutes depending on the service. Initial assessments are always 60 minutes." },
  { q: "Do you accept insurance?", a: "Yes, we work with all major private health insurers and can process claims on the spot." },
  { q: "What should I wear?", a: "Comfortable, loose clothing that allows movement. We provide shorts and gowns if needed." },
  { q: "Do you offer home visits?", a: "Yes, our Home Visit Physiotherapy service brings full clinical care to your door." },
  { q: "How many sessions will I need?", a: "It varies by condition. Most patients see meaningful improvement within 4–8 sessions." },
];

export const dashboardStats = {
  totalPatients: 248,
  todayAppointments: 14,
  activeTherapists: 6,
  revenue: 42800,
  recoveryRate: 92,
};

export const weeklyChart = [
  { day: "Mon", sessions: 18, revenue: 1420 },
  { day: "Tue", sessions: 22, revenue: 1780 },
  { day: "Wed", sessions: 19, revenue: 1510 },
  { day: "Thu", sessions: 25, revenue: 2050 },
  { day: "Fri", sessions: 28, revenue: 2340 },
  { day: "Sat", sessions: 16, revenue: 1290 },
  { day: "Sun", sessions: 8, revenue: 640 },
];