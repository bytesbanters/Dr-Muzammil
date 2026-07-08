import type { ContentSectionName } from "@/models/ContentSection";
import {
  SITE_NAME,
  SITE_TAGLINE,
  NAV_LINKS,
  DOCTOR_NOTIFICATION_EMAIL,
} from "@/lib/constants";

export const defaultContent: Record<ContentSectionName, Record<string, unknown>> = {
  siteSettings: {
    siteName: SITE_NAME,
    siteTagline: SITE_TAGLINE,
    notificationEmail: DOCTOR_NOTIFICATION_EMAIL,
    navLinks: NAV_LINKS.map((link) => ({ label: link.label, href: link.href })),
  },

  hero: {
    badge: "Now Accepting Online Consultations",
    headline: "Expert ENT & General Care, Whenever You Need It",
    subheadline:
      "Dr. Muzammil Sarab brings compassionate, evidence-based care for ear, nose & throat conditions — with convenient in-person and secure video consultations.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Learn More",
    image: "/images/doctor/doctor-profile.jpg",
    stats: [
      { label: "Years of Practice", value: "6+" },
      { label: "Patients Cared For", value: "5,000+" },
      { label: "Patient Satisfaction", value: "98%" },
    ],
  },

  about: {
    heading: "Meet Dr. Muzammil Sarab",
    subheading: "MBBS · ENT Specialist (in training) · General Hospital, Lahore",
    image: "/images/doctor/doctor-profile-coat.jpg",
    bio: [
      "Dr. Muzammil Sarab is a dedicated physician who completed his MBBS at General Hospital, Lahore, one of Pakistan's leading teaching hospitals. He is currently undergoing specialized training in Otorhinolaryngology (ENT) at the same institution, deepening his expertise in the diagnosis and management of ear, nose, and throat conditions.",
      "With a patient-first philosophy, Dr. Sarab combines rigorous clinical training with a warm, attentive bedside manner. He believes healthcare should be accessible — which is why his practice offers both in-person consultations and secure online video appointments for patients who cannot visit in person.",
      "Outside the clinic, Dr. Sarab is committed to continuing medical education and regularly participates in workshops and case discussions to stay current with the latest advances in ENT and general medicine.",
    ],
    credentials: [
      "MBBS — General Hospital, Lahore",
      "ENT Specialization (Ongoing) — General Hospital, Lahore",
      "Registered Medical Practitioner, PM&DC",
      "Member, Pakistan Society of Otolaryngology (dummy)",
    ],
    philosophy:
      "\"Every patient deserves to be heard, examined thoroughly, and treated with a clear, honest plan of care.\"",
  },

  services: {
    heading: "How I Can Help You",
    subheading:
      "Comprehensive ear, nose, and throat care alongside general medical consultations — in-clinic or online.",
    items: [
      {
        icon: "Ear",
        title: "Ear Conditions",
        description:
          "Diagnosis and treatment of ear infections, hearing loss, tinnitus, wax impaction, and balance disorders.",
      },
      {
        icon: "Stethoscope",
        title: "Nose & Sinus Care",
        description:
          "Management of sinusitis, allergic rhinitis, nasal obstruction, and nosebleeds.",
      },
      {
        icon: "Activity",
        title: "Throat & Voice Disorders",
        description:
          "Evaluation of sore throat, tonsillitis, hoarseness, swallowing difficulties, and voice concerns.",
      },
      {
        icon: "HeartPulse",
        title: "General Consultations",
        description:
          "Routine check-ups, common illness management, and referrals for conditions outside ENT.",
      },
      {
        icon: "Video",
        title: "Online Video Consultations",
        description:
          "Secure, convenient video appointments for follow-ups, minor concerns, and second opinions.",
      },
      {
        icon: "ClipboardList",
        title: "Pre & Post-Operative Care",
        description:
          "Guidance before and after ENT procedures, including recovery monitoring and advice.",
      },
    ],
  },

  experience: {
    heading: "Education & Experience",
    subheading: "A timeline of training and clinical experience.",
    items: [
      {
        year: "Ongoing",
        title: "ENT Specialization (Otorhinolaryngology)",
        place: "General Hospital, Lahore",
        description:
          "Undergoing postgraduate specialty training in the diagnosis and surgical/non-surgical management of ear, nose, and throat conditions.",
      },
      {
        year: "2020 – 2023",
        title: "House Officer & Medical Officer",
        place: "General Hospital, Lahore",
        description:
          "Rotated through internal medicine, surgery, and emergency departments, building broad clinical experience prior to ENT specialization.",
      },
      {
        year: "2014 – 2020",
        title: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
        place: "General Hospital, Lahore",
        description:
          "Completed undergraduate medical training with distinction in clinical rotations.",
      },
    ],
  },

  stats: {
    heading: "Trusted Care, By the Numbers",
    items: [
      { icon: "Users", label: "Patients Treated", value: "5,000+" },
      { icon: "Award", label: "Years in Practice", value: "6+" },
      { icon: "Star", label: "Average Rating", value: "4.9/5" },
      { icon: "ThumbsUp", label: "Patient Satisfaction", value: "98%" },
    ],
  },

  faqs: {
    heading: "Frequently Asked Questions",
    subheading: "Answers to common questions about consultations and appointments.",
    items: [
      {
        question: "How do I book an online video consultation?",
        answer:
          "Sign in with your Google account, go to the Book Appointment page, choose an available time slot, and submit your reason for the visit. You'll receive an email once the doctor approves your request, including a secure video link.",
      },
      {
        question: "Is my information kept private?",
        answer:
          "Yes. Appointment and query details are stored securely and are only accessible to the doctor and authorized admins. Please avoid sharing highly sensitive medical records through the booking form — use it for scheduling purposes.",
      },
      {
        question: "What happens after I request an appointment?",
        answer:
          "Your request is marked as pending until the doctor reviews and approves it. Once approved, you'll receive a confirmation email with the date, time, and video consultation link (for online visits).",
      },
      {
        question: "Can I cancel or reschedule an appointment?",
        answer:
          "Yes, you can cancel a pending appointment from your dashboard. To reschedule, please cancel and submit a new request for your preferred time.",
      },
      {
        question: "Do you offer in-person visits?",
        answer:
          "Yes, in-person consultations are available at General Hospital, Lahore. Please mention your preference in the appointment reason field.",
      },
      {
        question: "What conditions do you treat?",
        answer:
          "Dr. Sarab treats a wide range of ear, nose, and throat conditions, as well as general medical concerns. See the Services page for a full list.",
      },
    ],
  },

  contactInfo: {
    address: "General Hospital, Lahore, Punjab, Pakistan",
    phone: "+92 300 1234567",
    email: "contact@drmuzammilsarab.com",
    hoursNote: "See live availability on the Book Appointment page.",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "",
  },

  seo: {
    title: "Dr. Muzammil Sarab — ENT Specialist & General Physician",
    description:
      "Book in-person or online video consultations with Dr. Muzammil Sarab, MBBS, ENT specialist in training at General Hospital, Lahore.",
    keywords: "ENT doctor Lahore, ear nose throat specialist, online doctor consultation Pakistan",
  },
};

export const defaultTestimonials = [
  {
    _id: "default-1",
    patientName: "Ayesha K.",
    patientImage: "",
    rating: 5,
    quote:
      "Dr. Sarab was incredibly thorough with my ear infection diagnosis. The online consultation was smooth and he followed up personally to check on my recovery.",
    isPublished: true,
    order: 1,
  },
  {
    _id: "default-2",
    patientName: "Bilal M.",
    patientImage: "",
    rating: 5,
    quote:
      "Booking was simple and I got a video appointment the same week. He explained my sinus issue clearly and the treatment worked within days.",
    isPublished: true,
    order: 2,
  },
  {
    _id: "default-3",
    patientName: "Sana R.",
    patientImage: "",
    rating: 4,
    quote:
      "Very professional and patient. Answered all my questions about my son's recurring throat infections without rushing.",
    isPublished: true,
    order: 3,
  },
  {
    _id: "default-4",
    patientName: "Hamza T.",
    patientImage: "",
    rating: 5,
    quote:
      "The video consultation link worked perfectly and felt just as thorough as an in-person visit. Highly recommend for busy schedules.",
    isPublished: true,
    order: 4,
  },
];

export const defaultBlogPosts = [
  {
    _id: "default-1",
    title: "5 Warning Signs of a Sinus Infection You Shouldn't Ignore",
    slug: "warning-signs-sinus-infection",
    excerpt:
      "Sinus infections are common, but certain symptoms mean it's time to see a specialist. Here's what to watch for.",
    content:
      "## Understanding Sinusitis\n\nSinus infections (sinusitis) affect millions of people every year. While many cases resolve on their own, some signs indicate you should seek professional care.\n\n### 1. Symptoms Lasting Over 10 Days\nA cold usually improves within a week. If congestion, facial pain, or discharge persists beyond 10 days, it may be a bacterial sinus infection.\n\n### 2. Severe Facial Pain or Pressure\nPain around the eyes, forehead, or cheeks that worsens when bending forward can indicate significant sinus involvement.\n\n### 3. High Fever\nA fever above 102°F (38.9°C) alongside sinus symptoms warrants evaluation.\n\n### 4. Thick, Discolored Discharge\nGreen or yellow discharge, especially with a foul odor, can suggest a bacterial infection.\n\n### 5. Vision Changes or Severe Headache\nThese are red flags that require urgent medical attention, as complications can affect nearby structures.\n\nIf you're experiencing these symptoms, book a consultation — in-person or online — for an accurate diagnosis and treatment plan.",
    coverImage:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
    tags: ["Sinus", "ENT", "Patient Education"],
    isPublished: true,
    publishedAt: new Date("2026-05-12").toISOString(),
    author: "Dr. Muzammil Sarab",
  },
  {
    _id: "default-2",
    title: "Hearing Loss in Children: When to See an ENT Specialist",
    slug: "hearing-loss-children-ent",
    excerpt:
      "Early detection of hearing issues in children can make a major difference in speech and development.",
    content:
      "## Why Early Detection Matters\n\nChildren rely on hearing to develop speech and language skills. Undetected hearing loss can delay communication development.\n\n### Signs to Watch For\n- Not responding to their name\n- Delayed speech milestones\n- Turning up the TV volume unusually high\n- Frequent ear infections\n\n### When to Book a Visit\nIf you notice any of these signs, an ENT evaluation can identify the cause — whether it's fluid buildup, infection, or something requiring further testing.\n\nEarly intervention leads to better outcomes, so don't hesitate to schedule a consultation.",
    coverImage:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1200&auto=format&fit=crop",
    tags: ["Pediatric ENT", "Hearing"],
    isPublished: true,
    publishedAt: new Date("2026-04-02").toISOString(),
    author: "Dr. Muzammil Sarab",
  },
  {
    _id: "default-3",
    title: "Managing Seasonal Allergies: A Practical Guide",
    slug: "managing-seasonal-allergies-guide",
    excerpt:
      "Sneezing, itchy eyes, and congestion don't have to control your life. Here's how to manage allergy season effectively.",
    content:
      "## Understanding Allergic Rhinitis\n\nSeasonal allergies occur when your immune system overreacts to pollen, dust, or other airborne particles.\n\n### Practical Tips\n1. **Monitor pollen counts** and stay indoors on high days\n2. **Keep windows closed** during peak season\n3. **Shower after outdoor activities** to remove pollen\n4. **Consider antihistamines** for symptom relief\n\n### When to See a Doctor\nIf over-the-counter remedies aren't enough, or symptoms interfere with daily life, a consultation can help identify triggers and appropriate treatment, including prescription options.",
    coverImage:
      "https://images.unsplash.com/photo-1626202157933-f19a3a6c9d6c?q=80&w=1200&auto=format&fit=crop",
    tags: ["Allergies", "General Health"],
    isPublished: true,
    publishedAt: new Date("2026-03-18").toISOString(),
    author: "Dr. Muzammil Sarab",
  },
];
