export type UserRole = 'superadmin' | 'editor' | 'author' | 'moderator';

export interface AdminUser {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  professionalHeadline: string;
  heroStatement: string;
  email: string;
  phone?: string;
  location: string;
  scholarUrl: string;
  linkedinUrl: string;
  orcidUrl: string;
  researchGateUrl: string;
  githubUrl: string;
  cvPdfUrl: string;
  defaultOgImage?: string;
  allowComments: boolean;
  metaDescription: string;
  metaKeywords: string[];
}

export interface Biography {
  fullName: string;
  academicTitle: string;
  heroSubtitle: string;
  shortBio: string;
  fullBio: string[];
  researchPhilosophy: string;
  currentInstitution: string;
  currentDepartment: string;
  currentProgram: string;
  scholarshipDetails: string;
  doctoralPeriod: string;
  doctoralGpa: string;
  examPassedDate: string;
  examScope: string[];
  masterInstitution: string;
  masterDegree: string;
  masterPeriod: string;
  masterGpa: string;
  masterThesisTitle: string;
  bachelorInstitution: string;
  bachelorDegree: string;
  bachelorPeriod: string;
  portraitUrl: string;
  cvDownloadUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  funding?: string;
  status: 'In Progress' | 'Completed';
  thesisTitle?: string;
  thesisSupervisor?: string;
  thesisAbstract?: string;
  thesisMethodology?: string;
  grantInfo?: string;
  examDetails?: string;
  highlights: string[];
  order: number;
  isPublished: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  period: string;
  type: 'Academic Teaching' | 'Research & Analytics' | 'Consulting & Freelance' | 'Industry & Financial';
  description: string;
  subjectsOrFocus?: string[];
  evaluationNotes?: string;
  responsibilities: string[];
  order: number;
  isPublished: boolean;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  articleNumber?: string;
  indexing: string[]; // e.g. ["JCR Q2", "Scopus"]
  subjectArea: string;
  citationsCount: number;
  doi?: string;
  abstract: string;
  externalLink?: string;
  pdfUrl?: string;
  status: 'published' | 'forthcoming';
  order: number;
  isPublished: boolean;
}

export interface ResearchProjectItem {
  id: string;
  title: string;
  collaborators?: string[];
  status: 'working_paper' | 'in_progress' | 'completed';
  statusLabel: string;
  methodology: string[];
  abstract: string;
  targetJournal?: string;
  context: string;
  pendingWork?: string;
  order: number;
  isPublished: boolean;
}

export interface DoctoralAgendaItem {
  id: string;
  theme: string;
  description: string;
  keywords: string[];
  status: 'Formulating' | 'Active Exploration' | 'Simulation Design';
  order: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Statistical Analysis' | 'Programming & Data Analytics' | 'Business Intelligence' | 'Analytical Software' | 'AI & Emerging Technologies' | 'Professional Competencies';
  proficiencyLabel: 'Advanced' | 'Intermediate' | 'Developing / Learning' | 'Foundational / Academic Focus';
  description?: string;
  tools?: string[];
  order: number;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  description: string;
  level: string;
  verified: boolean;
  certificateUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  problemStatement: string;
  objectives: string[];
  myRole: string;
  methodology: string;
  tools: string[];
  analyticalProcess: string[];
  verifiedResults?: string;
  practicalImplications: string;
  featured: boolean;
  status: 'published' | 'draft';
  coverImageUrl?: string;
  pdfReportUrl?: string;
  order: number;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  excerpt: string;
  content: string; // Markdown or rich text
  coverImageUrl?: string;
  readingTimeMinutes: number;
  categories: string[];
  tags: string[];
  author: string;
  status: 'published' | 'draft';
  publishedAt: string;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface CommentItem {
  id: string;
  postId: string;
  postTitle: string;
  authorName: string;
  authorEmail: string;
  content: string;
  status: 'pending' | 'approved' | 'spam' | 'rejected';
  adminReply?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  title: string;
  altText: string;
  caption?: string;
  category: 'Image' | 'Document' | 'Video' | 'Presentation';
  album?: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  category: 'Academic Collaboration' | 'Research Collaboration' | 'Teaching Opportunities' | 'Professional Opportunities' | 'Consulting' | 'General Inquiry';
  message: string;
  createdAt: string;
  isRead: boolean;
  notes?: string;
}

export interface DatabaseSchema {
  adminUsers: AdminUser[];
  siteSettings: SiteSettings;
  biography: Biography;
  education: EducationItem[];
  experience: ExperienceItem[];
  publications: PublicationItem[];
  researchProjects: ResearchProjectItem[];
  doctoralAgenda: DoctoralAgendaItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  blogPosts: BlogPostItem[];
  comments: CommentItem[];
  media: MediaItem[];
  inquiries: ContactInquiry[];
}
