export interface Step {
  step: number;
  title: string;
  subtitle: string;
  organisation: string;
  dates: string;
  content: string;
  color: string;
  icon: string;
}

export const journeyMeta = {
  label: "My Journey So Far",
  subtitle: "A journey of curiosity, learning and impact.",
  description:
    "I didn't follow a traditional path. Each chapter added something unexpected and shaped how I think, build and solve problems today.",
};

export const journeyFooter = {
  quote:
    "This isn't a straight line. It's a series of experiences that continue to shape where I'm going next.",
  cta: "What's next?",
};

export const steps: Step[] = [
  {
    step: 1,
    title: "The Beginning",
    subtitle: "Economics Degree",
    organisation: "University of Plymouth",
    dates: "2009–2012",
    content:
      "University was my first opportunity to explore what interested me and begin shaping my future. I chose Economics because it was broad, practical and opened up a wide range of possibilities. It developed analytical thinking, problem solving and gave me a strong foundation for everything that followed.",
    color: "#1e3a5f",
    icon: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5",
  },
  {
    step: 2,
    title: "Understanding People",
    subtitle: "Consumer & Market Research",
    organisation: "Which? Magazine",
    dates: "2013–2018",
    content:
      "My early career focused on understanding people. Through consumer research, focus groups and market studies I learned how to uncover genuine customer needs using evidence rather than assumptions. During this period I also stepped into social care, wanting to do something that made a direct difference to people's lives. Looking back, that experience taught me empathy, communication and the importance of understanding people before trying to solve their problems.",
    color: "#2563eb",
    icon: "M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z",
  },
  {
    step: 3,
    title: "Discovering Data",
    subtitle: "Analytics",
    organisation: "BT Group",
    dates: "2019–2021",
    content:
      "My curiosity shifted towards understanding the technology behind the insights. I learned SQL, explored large datasets and began understanding how information flowed through complex organisations. This was my first real step into the technical world and sparked a fascination with data, systems and how businesses operate behind the scenes.",
    color: "#166534",
    icon: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z",
  },
  {
    step: 4,
    title: "Building the Foundations",
    subtitle: "Data Architecture & Data Products",
    organisation: "BT Group",
    dates: "2021–2023",
    content:
      "I moved beyond analysing data and into designing the platforms that made analysis possible. As a Data Product Owner I helped shape data architecture, reporting platforms and visualisation pipelines relied upon by analysts, business stakeholders and machine learning models. This was where I started thinking in platforms rather than reports.",
    color: "#0d9488",
    icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125",
  },
  {
    step: 5,
    title: "Building Better Software",
    subtitle: "Technical Product Management",
    organisation: "Molo Finance",
    dates: "2023–2025",
    content:
      "Joining Molo expanded my focus beyond data into software engineering, operational systems and product development. I worked across APIs, automation, mortgage journeys, decision engines and business processes, bringing together technology, operations and commercial thinking to deliver better software and better customer experiences.",
    color: "#ea580c",
    icon: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
  },
  {
    step: 6,
    title: "Building Things Myself",
    subtitle: "Software, AI & Local Businesses",
    organisation: "FolkAI",
    dates: "2025–Present",
    content:
      "After years of improving other organisations' products, I wanted to build solutions myself. I began creating custom software, AI tools and workflow automation for local businesses, helping them simplify operations, automate repetitive tasks and solve practical business problems.",
    color: "#7c3aed",
    icon: "M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.049.58.025 1.194-.14 1.743",
  },
  {
    step: 7,
    title: "Building a SaaS Business",
    subtitle: "Creating Products That Scale",
    organisation: "Current",
    dates: "Present",
    content:
      "My focus is now evolving from bespoke software towards scalable SaaS products. I'm building platforms that solve repeatable problems across entire industries, combining everything I've learned about research, technology, product management, AI and software engineering into products that can grow beyond a single customer.",
    color: "#dc2626",
    icon: "M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  },
  {
    step: 8,
    title: "The Next Adventure",
    subtitle: "Exploration, Learning & Contribution",
    organisation: "",
    dates: "Future",
    content:
      "This is where everything comes together. My ambition is to combine technology, product thinking and entrepreneurship with a life of exploration. I want to experience as much of the world as possible through meaningful work—helping organisations solve interesting problems while learning from different cultures, industries and people along the way.",
    color: "#64748b",
    icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418",
  },
];
