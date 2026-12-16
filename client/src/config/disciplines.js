import { writerPhones } from './contact';

export const disciplines = [
  {
    id: 9,
    field: "Engineering",
    phone: writerPhones.technical,
    specialties: ["Mechanical Engineering", "Electrical Engineering", "Civil Engineering", "Energy Systems", "Technical Reports", "Design Documentation"],
  },
  {
    id: 6,
    field: "Computer Science & Technology",
    phone: writerPhones.technical,
    specialties: ["Computer Science", "Programming", "Software Engineering", "Technical Writing", "Web Development", "Database Design", "Algorithms", "Data Structures", "Networking", "Cybersecurity", "AI & Machine Learning", "Mobile Apps"],
    alternateSpecialties: ["Computer Science", "Programming", "Software Engineering", "Technical Writing", "Web Development", "Database Design", "Algorithms", "Data Structures", "Networking", "Cybersecurity", "AI & Machine Learning", "Cloud Computing"],
  },
  {
    id: 1,
    field: "Humanities & Literature",
    phone: writerPhones.humanities,
    specialties: ["History", "Philosophy", "Essay Writing", "Literary Analysis", "Creative Writing", "Research Papers", "Poetry Analysis", "Book Reviews", "Comparative Literature", "Critical Essays", "Thesis Writing", "Dissertations", "Annotated Bibliography", "Rhetorical Analysis"],
    alternateSpecialties: ["History", "Philosophy", "Essay Writing", "Literary Analysis", "Creative Writing", "Research Papers", "Poetry Analysis", "Book Reviews", "Comparative Literature", "Critical Essays", "Thesis Writing", "Grammar & Punctuation", "Academic Writing", "Dissertation Support"],
  },
  {
    id: 2,
    field: "Science & Research",
    phone: writerPhones.technical,
    specialties: ["Biology", "Chemistry", "Physics", "Lab Reports", "Biochemistry", "Microbiology", "Genetics", "Organic Chemistry", "Environmental Science", "Anatomy", "Physiology", "Research Proposals", "Scientific Papers"],
    alternateSpecialties: ["Biology", "Chemistry", "Physics", "Lab Reports", "Biochemistry", "Microbiology", "Genetics", "Organic Chemistry", "Environmental Science", "Anatomy", "Physiology", "Research Papers"],
  },
  {
    id: 3,
    field: "Mathematics & Statistics",
    phone: writerPhones.general,
    specialties: ["Calculus", "Statistics", "Data Analysis", "Problem Solving", "Algebra", "Geometry", "Trigonometry", "Linear Algebra", "Differential Equations", "Probability", "SPSS", "Excel Analysis", "Mathematical Modeling"],
    alternateSpecialties: ["Calculus", "Statistics", "Data Analysis", "Problem Solving", "Algebra", "Geometry", "Trigonometry", "Linear Algebra", "Differential Equations", "Probability", "SPSS", "Excel Analysis"],
  },
  {
    id: 4,
    field: "Social Sciences",
    phone: writerPhones.general,
    specialties: ["Psychology", "Sociology", "Political Science", "Anthropology", "Social Work", "Criminology", "Human Geography", "International Relations", "Public Policy", "Cultural Studies", "Gender Studies", "Case Studies"],
    alternateSpecialties: ["Psychology", "Sociology", "Political Science", "Anthropology", "Social Work", "Criminology", "Human Geography", "International Relations", "Public Policy", "Cultural Studies", "Ethics", "Philosophy"],
  },
  {
    id: 5,
    field: "Arts & Design",
    phone: writerPhones.humanities,
    specialties: ["Art History", "Graphic Design", "Fine Arts", "Creative Projects", "Visual Arts", "Photography", "Film Studies", "Architecture", "Fashion Design", "Interior Design", "Digital Art", "Art Criticism"],
    alternateSpecialties: ["Art History", "Graphic Design", "Fine Arts", "Creative Projects", "Visual Arts", "Photography", "Film Studies", "Architecture", "Fashion Design", "Interior Design", "Digital Art", "Sculpture"],
  },
  {
    id: 7,
    field: "Business & Economics",
    phone: writerPhones.general,
    specialties: ["Business Analysis", "Economics", "Finance", "Marketing", "Accounting", "Management", "Entrepreneurship", "Strategic Planning", "Business Plans", "Financial Analysis", "Market Research", "MBA Essays"],
    alternateSpecialties: ["Business Analysis", "Economics", "Finance", "Marketing", "Accounting", "Management", "Entrepreneurship", "Strategic Planning", "Business Plans", "Financial Analysis", "Market Research", "MBA Assignments"],
  },
  {
    id: 8,
    field: "Music & Performing Arts",
    phone: writerPhones.general,
    specialties: ["Music Theory", "Composition", "Performance Analysis", "Music History", "Theatre Studies", "Dance", "Opera", "Jazz Studies", "Ethnomusicology", "Sound Design", "Music Education", "Concert Reviews"],
    alternateSpecialties: ["Music Theory", "Composition", "Performance Analysis", "Music History", "Theatre Studies", "Dance", "Opera", "Jazz Studies", "Ethnomusicology", "Sound Design", "Music Education", "Audio Production"],
  },
  {
    id: 10,
    field: "Health & Medical Research",
    phone: writerPhones.technical,
    specialties: ["Public Health", "Literature Reviews", "Study Protocols", "Scientific Manuscripts", "Evidence Synthesis", "Research Presentations"],
  },
];
