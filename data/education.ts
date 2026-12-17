export type Degree = {
  title: string;
  school: string;
  location: string;
  /** e.g. "2019 – 2023" */
  years: string;
};

export type Recognition = { title: string; year: string };

export type Certification = { title: string; issuer: string; date: string };

export const education: readonly Degree[] = [
  {
    title: "BSc in Computer Science",
    school: 'University of Prizren "Ukshin Hoti"',
    location: "Prizren, Kosovo",
    years: "2021 – 2024",
  },
];

export const recognition: readonly Recognition[] = [
  {
    title: "Top ~2.5% of Gjirafa's software engineering program (selected from 1,200+ applicants)",
    year: "2025",
  },
  {
    title: "Makerspace Fullstack program: selected from 300+ applicants, graduated as a top-performing developer",
    year: "2023",
  },
];

export const certifications: readonly Certification[] = [
  {
    title: "Fullstack Web Development",
    issuer: "PowerUp Digital Career, Makerspace Innovation Center Prizren",
    date: "Feb 2024",
  },
  { title: "Full-stack Web Developer", issuer: "PerProgramera", date: "Jun 2023" },
  {
    title: "Fundamentals of Java Programming (3-month training)",
    issuer: "OMES, supported by the Ministry of Culture, Youth and Sport",
    date: "Feb 2024",
  },
];
