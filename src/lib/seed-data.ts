import { DatabaseSchema } from './types';

export const initialSeedData: DatabaseSchema = {
  adminUsers: [
    {
      id: 'admin-1',
      email: 'admin@zohrehamiri.com',
      // Configured securely via ADMIN_INITIAL_PASSWORD environment variable (or bcrypt hash)
      passwordHash: '',
      name: 'Zohreh Amiri Sardari',
      role: 'superadmin',
      createdAt: '2026-11-01T10:00:00Z',
    },
  ],
  siteSettings: {
    siteName: 'Zohreh Amiri Sardari | Academic & Research Portfolio',
    professionalHeadline: 'Business Administration Researcher | Business Analytics | AI in Business | Marketing & Innovation',
    heroStatement: 'Exploring the intersection of business management, data analytics, artificial intelligence, and innovation through research-driven and evidence-based approaches.',
    email: 'zohreh.amiri@email.com',
    location: 'Antalya, Türkiye',
    scholarUrl: 'https://scholar.google.com',
    linkedinUrl: 'https://linkedin.com',
    orcidUrl: 'https://orcid.org',
    researchGateUrl: 'https://researchgate.net',
    githubUrl: 'https://github.com/Zohreh-Amiri',
    cvPdfUrl: '/downloads/Zohreh_Amiri_Sardari_CV.pdf',
    defaultOgImage: '/images/profile-portrait.svg',
    allowComments: true,
    metaDescription: 'Official academic and professional portfolio of Zohreh Amiri Sardari, Ph.D. Researcher in Business Administration at Akdeniz University focusing on Business Analytics, AI in Business, and Strategic Management.',
    metaKeywords: [
      'Zohreh Amiri Sardari',
      'Business Administration Researcher',
      'Business Analytics',
      'AI in Business',
      'Akdeniz University',
      'Quantitative Research',
      'Structural Equation Modeling',
      'Digital Transformation',
      'Sustainability',
    ],
  },
  biography: {
    fullName: 'Zohreh Amiri Sardari',
    academicTitle: 'Ph.D. Researcher in Business Administration & Business Analytics Professional',
    heroSubtitle: 'Interdisciplinary researcher bridging management science, quantitative analytics, and artificial intelligence.',
    shortBio: 'Zohreh Amiri Sardari is a business administration researcher and analytics professional with an interdisciplinary background in entrepreneurship, marketing, management, quantitative research, and data analytics.',
    fullBio: [
      'Zohreh Amiri Sardari is a business administration researcher and analytics professional with an interdisciplinary background in entrepreneurship, marketing, management, quantitative research, and data analytics. Her academic and professional interests focus on understanding complex business environments through analytical methods, data-driven decision-making, emerging artificial intelligence technologies, and innovative management approaches.',
      'Her experience includes university teaching, academic research, quantitative data analysis, statistical modeling, market research, data mining, and analytical consulting. She has worked with academic researchers and organizations on research projects involving statistical analysis, research design, machine learning, text-based data, and business-related analytical problems.',
      'Her research agenda spans AI-enabled business transformation, business analytics, marketing intelligence, consumer behavior, innovation, entrepreneurship, sustainability, and intelligent business systems. She is currently pursuing doctoral studies at Akdeniz University under the Türkiye Scholarships (YTB) program, having passed her doctoral comprehensive examination in AI, Big Data, Data Mining, and Business Administration.',
    ],
    researchPhilosophy: 'I approach business research through a rigorously empirical, evidence-based lens. Management decisions and strategic frameworks must be anchored in structured data, validated statistical models, and an understanding of human behavioral dynamics alongside technological evolution.',
    currentInstitution: 'Akdeniz University (AU)',
    currentDepartment: 'Department of Business Administration',
    currentProgram: 'Ph.D. in Business Administration',
    scholarshipDetails: 'Türkiye Scholarships (YTB) Full Ph.D. Scholarship (tuition, research stipend, accommodation support)',
    doctoralPeriod: 'August 2023 – 2027 (expected)',
    doctoralGpa: '3.95 / 4.00',
    examPassedDate: 'October 5, 2026',
    examScope: [
      'Artificial Intelligence in Business',
      'Big Data Analytics',
      'Data Mining & Predictive Modeling',
      'Advanced Business Administration & Management Science',
    ],
    masterInstitution: 'University of Sistan and Baluchestan, Iran',
    masterDegree: 'Master of Arts in Entrepreneurship',
    masterPeriod: 'September 2016 – September 2018',
    masterGpa: '3.77 / 4.00',
    masterThesisTitle: 'Identifying and Prioritizing Innovative Marketing Strategies for the Sistan Carpet Industry',
    bachelorInstitution: 'Payame Noor University, Iran',
    bachelorDegree: 'Bachelor of Arts in Business Management',
    bachelorPeriod: 'September 2008 – July 2012',
    portraitUrl: '/images/profile-portrait.svg',
    cvDownloadUrl: '/downloads/Zohreh_Amiri_Sardari_CV.pdf',
  },
  education: [
    {
      id: 'edu-1',
      degree: 'Ph.D. in Business Administration',
      institution: 'Akdeniz University (AU)',
      location: 'Antalya, Türkiye',
      period: 'August 2023 – 2027 (Expected)',
      gpa: '3.95 / 4.00',
      funding: 'Türkiye Scholarships (YTB) Full Ph.D. Scholarship',
      status: 'In Progress',
      examDetails: 'Doctoral Comprehensive Examination passed on October 5, 2026 (Written and oral components in Artificial Intelligence, Big Data, Data Mining, and Business Administration).',
      highlights: [
        'Recipient of prestigious Türkiye Scholarships (YTB) Full Ph.D. Scholarship',
        'Academic cumulative GPA: 3.95',
        'Doctoral comprehensive examination successfully passed on October 5, 2026',
        'Specialization in AI applications in business, predictive analytics, and digital transformation',
      ],
      order: 1,
      isPublished: true,
    },
    {
      id: 'edu-2',
      degree: 'Master of Arts in Entrepreneurship',
      institution: 'University of Sistan and Baluchestan',
      location: 'Zahedan, Iran',
      period: 'September 2016 – September 2018',
      gpa: '3.77 / 4.00',
      status: 'Completed',
      thesisTitle: 'Identifying and Prioritizing Innovative Marketing Strategies for the Sistan Carpet Industry',
      grantInfo: 'Sole master candidate selected to receive a competitive funded industry research grant from ISIPO. Received formal institutional satisfaction letter upon completion.',
      thesisMethodology: 'Multi-criteria decision modeling and empirical quantitative analysis',
      highlights: [
        'Master’s Thesis: Identifying and Prioritizing Innovative Marketing Strategies for the Sistan Carpet Industry',
        'Sole candidate awarded the competitive industry research grant from ISIPO',
        'Recipient of an official satisfaction letter associated with the funded research project',
        'Graduated with cumulative GPA 3.77 / 4.00',
      ],
      order: 2,
      isPublished: true,
    },
    {
      id: 'edu-3',
      degree: 'Bachelor of Arts in Business Management',
      institution: 'Payame Noor University',
      location: 'Iran',
      period: 'September 2008 – July 2012',
      status: 'Completed',
      highlights: [
        'Core curriculum in organizational management, business economics, financial analysis, and commercial law',
        'Foundation for interdisciplinary research combining management theory with empirical business analysis',
      ],
      order: 3,
      isPublished: true,
    },
    {
      id: 'edu-4',
      degree: 'National Academic Examination Milestone',
      institution: 'National Ph.D. Entrance Examination (Iran)',
      location: 'Iran',
      period: 'Competitive Examination',
      status: 'Completed',
      highlights: [
        'National Examination Rank: 123 nationwide',
        'Among 14 candidates accepted into tuition-free Ph.D. Business Administration / Entrepreneurship positions at Razi University',
        'Elected to pursue an international doctoral scholarship and education opportunity at Akdeniz University',
      ],
      order: 4,
      isPublished: true,
    },
  ],
  experience: [
    {
      id: 'exp-1',
      title: 'University Lecturer',
      organization: 'University of Sistan and Baluchestan',
      period: 'February 2020 – August 2023',
      type: 'Academic Teaching',
      description: 'Instructed undergraduate courses in entrepreneurship, decision-making, and research methodology with rigorous syllabus design and pedagogical commitment.',
      subjectsOrFocus: ['Entrepreneurship', 'Decision-Making', 'Research Methods'],
      evaluationNotes: 'Evaluated teaching performance across student feedback records covering over 100 students, including reported evaluation scores of 17.30 (compared with reference benchmarks of 17.5 and 18.5).',
      responsibilities: [
        'Delivered lectures and guided practical workshops in Research Methods, Decision-Making, and Entrepreneurship.',
        'Mentored students in quantitative methodology, research framing, and statistical analysis.',
        'Administered structured student evaluations with positive feedback from more than 100 students.',
      ],
      order: 1,
      isPublished: true,
    },
    {
      id: 'exp-2',
      title: 'Freelance Research & Data Analytics Consultant',
      organization: 'Independent Analytical Consulting',
      period: '2018 – Present',
      type: 'Consulting & Freelance',
      description: 'Providing comprehensive quantitative analytical support, research methodology design, and statistical modeling for academic and organizational projects.',
      subjectsOrFocus: ['SPSS', 'SmartPLS', 'SEM', 'Market Research', 'Data Processing', 'Analytical Reporting'],
      responsibilities: [
        'Conducting statistical analyses including Structural Equation Modeling (PLS-SEM and CB-SEM) and multivariate techniques.',
        'Advising on research design, questionnaire structuring, sampling logic, and construct validation.',
        'Generating quantitative reports, analytical visualizations, and structured data tables in Excel and R.',
        'Assisting researchers in data cleaning, hypothesis testing, and empirical interpretation.',
      ],
      order: 2,
      isPublished: true,
    },
    {
      id: 'exp-3',
      title: 'AI Data Annotation & Research Data Modeling',
      organization: 'Academic Research Projects',
      period: '6–12 Months Reported Period',
      type: 'Research & Analytics',
      description: 'Engaged in text-based data annotation, human-response simulation for academic research, and developing coding frameworks to structure research datasets for analytical models.',
      responsibilities: [
        'Designed rigorous coding frameworks and categorization schemes for unstructured text-based research data.',
        'Simulated human responses for academic research experiments and model formulation.',
        'Annotated and curated textual datasets to support empirical model construction.',
        'Structured raw data into clean, machine-interpretable formats for subsequent statistical evaluation.',
      ],
      order: 3,
      isPublished: true,
    },
    {
      id: 'exp-4',
      title: 'Academic Research Adviser (Analytical Support)',
      organization: 'University of Sistan and Baluchestan',
      period: 'Academic Sessions',
      type: 'Academic Teaching',
      description: 'Served as an analytical research adviser providing quantitative methodology and statistical assistance to three Master’s thesis candidates.',
      responsibilities: [
        'Guided graduate candidates through quantitative research methodologies and measurement scales.',
        'Provided hands-on analytical assistance with SmartPLS and SPSS for empirical hypothesis testing.',
        'Assisted with data validation, normality tests, and measurement model assessment.',
      ],
      order: 4,
      isPublished: true,
    },
    {
      id: 'exp-5',
      title: 'Teaching Assistant',
      organization: 'University of Tabriz – Farabi Campus',
      period: 'October 2021 – February 2022',
      type: 'Academic Teaching',
      description: 'Assisted faculty with instructional delivery, student grading, and academic coordination.',
      responsibilities: [
        'Supported instructional activities and coursework administration.',
        'Assisted students with course materials and examination preparation.',
      ],
      order: 5,
      isPublished: true,
    },
    {
      id: 'exp-6',
      title: 'Research and Statistical Analysis Trainer',
      organization: 'Razi University',
      period: '2019',
      type: 'Academic Teaching',
      description: 'Delivered an intensive four-day specialized training program on statistical software and analytical methodologies.',
      subjectsOrFocus: ['SPSS', 'SmartPLS', 'Statistical Analysis', 'Structural Equation Modeling'],
      responsibilities: [
        'Conducted hands-on training sessions covering data entry, screening, regression, and factor analysis in SPSS.',
        'Taught structural equation modeling (SEM) concepts, path analysis, and model evaluation using SmartPLS.',
      ],
      order: 6,
      isPublished: true,
    },
    {
      id: 'exp-7',
      title: 'Data Analyst',
      organization: 'Arnika ICT',
      period: '2018',
      type: 'Research & Analytics',
      description: 'Executed data analysis and data mining tasks to extract actionable business patterns from organizational datasets.',
      responsibilities: [
        'Performed exploratory data analysis and data mining on commercial datasets.',
        'Assisted in data cleaning, anomaly detection, and segmentation.',
      ],
      order: 7,
      isPublished: true,
    },
    {
      id: 'exp-8',
      title: 'Accountant & Financial Administrator',
      organization: 'Mahan Afra Nirou',
      period: '2013 – 2016',
      type: 'Industry & Financial',
      description: 'Managed accounting operations, ledger reconciliations, and financial documentation across a portfolio of over 100 commercial clients.',
      responsibilities: [
        'Handled accounting records, tax filings, and ledger accounts for 100+ corporate clients.',
        'Conducted bank reconciliations, expense tracking, and periodic financial reporting.',
      ],
      order: 8,
      isPublished: true,
    },
  ],
  publications: [
    {
      id: 'pub-1',
      title: 'Smart Experience and Green Health Tourism...',
      authors: ['Zohreh Amiri Sardari', 'Co-Authors (Record verified from CV)'],
      journal: 'Sustainability',
      year: 2024,
      volume: '16',
      issue: '11',
      articleNumber: '4546',
      indexing: ['JCR Q2', 'Scopus'],
      subjectArea: 'Smart Experience, Green Health Tourism, Sustainability, and Business Management',
      citationsCount: 100, // Over 100 Google Scholar citations reported on August 18, 2026
      abstract: 'An empirical investigation examining the role of smart technological experiences in fostering green health tourism and sustainable consumer behaviors. The study evaluates the structural relationships between smart destination attributes, perceived sustainability, and tourist decision-making.',
      status: 'published',
      order: 1,
      isPublished: true,
    },
  ],
  researchProjects: [
    {
      id: 'rp-1',
      title: 'AI-Augmented Budgetary Participation in Smart Organizations',
      collaborators: ['Zohreh Amiri Sardari', 'A. Dönmez'],
      status: 'working_paper',
      statusLabel: 'Working Paper / Research in Progress',
      methodology: ['PRISMA-Based Systematic Review', 'Meta-Synthesis', 'Fuzzy FUCOM Methodology'],
      abstract: 'Investigates how artificial intelligence systems augment budgetary participation and managerial decision-making within smart organizations. The study synthesizes existing literature through a rigorous PRISMA framework and utilizes Fuzzy FUCOM to prioritize multi-criteria factors influencing AI integration in managerial accounting and budgetary workflows.',
      targetJournal: 'JCR-Indexed Journal (Under Active Preparation)',
      context: 'Smart Organizations and AI-Enabled Management',
      pendingWork: 'Final fuzzy analysis section is currently pending completion prior to submission.',
      order: 1,
      isPublished: true,
    },
    {
      id: 'rp-2',
      title: 'Big Data Analysis of Strategies for Replacing Hybrid/Hydrogen Vehicles with Electric Vehicles in Turkey',
      collaborators: ['Zohreh Amiri Sardari', 'Research Team'],
      status: 'working_paper',
      statusLabel: 'Working Paper / Research Project',
      methodology: ['Big Data Analysis', 'Machine Learning', 'LLM-Assisted Analytical Workflows'],
      abstract: 'An analytical investigation into the strategic feasibility and adoption dynamics of electric vehicles as replacements for hybrid and hydrogen alternatives within the Turkish mobility and automotive sector. Incorporates big data analytics and machine learning classification algorithms to evaluate policy incentives, infrastructure readiness, and consumer adoption sentiment.',
      targetJournal: 'Energy & Transportation Management Journal Target',
      context: 'Turkish Automotive & Mobility Sector, Green Transition',
      pendingWork: 'Empirical model validation and comparative scenario modeling in progress.',
      order: 2,
      isPublished: true,
    },
  ],
  doctoralAgenda: [
    {
      id: 'doc-1',
      theme: 'Digital Twin Applications in Business Forecasting & Strategic Simulation',
      description: 'Investigating how digital twin architectures can model organizational processes to forecast business outcomes, simulate market disruptions, and enhance strategic agility.',
      keywords: ['Digital Twin', 'Business Simulation', 'Predictive Forecasting', 'Strategic Management'],
      status: 'Active Exploration',
      order: 1,
    },
    {
      id: 'doc-2',
      theme: 'Simulation of Business Failure Under Excessive AI Assistant Dependence',
      description: 'Developing simulation frameworks to analyze systemic organizational vulnerabilities, cognitive offloading risks, and strategic blind spots when management relies excessively on autonomous AI assistants without critical human governance.',
      keywords: ['AI Dependence', 'Organizational Resilience', 'System Dynamics', 'Risk Governance'],
      status: 'Simulation Design',
      order: 2,
    },
    {
      id: 'doc-3',
      theme: 'AI-Driven Product Development & Innovation Dynamics',
      description: 'Examining the impact of generative and predictive AI tools on new product development cycles, customer co-creation, and agile commercialization pathways.',
      keywords: ['AI Innovation', 'Product Development', 'Entrepreneurship', 'Market Validation'],
      status: 'Formulating',
      order: 3,
    },
    {
      id: 'doc-4',
      theme: 'Intelligent Business Systems & Decision Support Architectures',
      description: 'Exploring how data mining, predictive analytics, and large language models integrate into executive dashboards to support real-time decision-making in turbulent international markets.',
      keywords: ['Intelligent Systems', 'Decision Support', 'Data Mining', 'Predictive Analytics'],
      status: 'Active Exploration',
      order: 4,
    },
  ],
  skills: [
    {
      id: 'sk-1',
      name: 'Statistical Analysis & Quantitative Research',
      category: 'Statistical Analysis',
      proficiencyLabel: 'Advanced',
      tools: ['SPSS', 'SmartPLS', 'Structural Equation Modeling (SEM)', 'PLS-SEM', 'Survey Design', 'Research Design', 'Normality & Factor Analysis'],
      description: 'Extensive expertise in quantitative methodology, hypothesis testing, survey scale development, and structural equation modeling for business research.',
      order: 1,
    },
    {
      id: 'sk-2',
      name: 'Programming & Data Analytics',
      category: 'Programming & Data Analytics',
      proficiencyLabel: 'Intermediate',
      tools: ['R (dplyr, ggplot2, readr, randomForest)', 'SQL (Intermediate level)', 'Python (Developing / learning level)', 'Data Cleaning', 'Data Mining', 'Machine Learning Applications'],
      description: 'Data manipulation, statistical graphics, and machine learning research applications in R. Actively expanding SQL database querying and Python analytical workflows.',
      order: 2,
    },
    {
      id: 'sk-3',
      name: 'Business Intelligence & Reporting',
      category: 'Business Intelligence',
      proficiencyLabel: 'Developing / Learning',
      tools: ['Power BI (Beginner level)', 'DAX (Learning)', 'Tableau (Learning)', 'Advanced Excel', 'Executive Analytical Dashboards'],
      description: 'Transforming raw business data into structured reports and visual analytical insights. Building foundational competency in Power BI and DAX measures.',
      order: 3,
    },
    {
      id: 'sk-4',
      name: 'Analytical & Research Platforms',
      category: 'Analytical Software',
      proficiencyLabel: 'Advanced',
      tools: ['VOSviewer', 'MAXQDA', 'ATLAS.ti', 'Expert Choice (AHP)', 'Web of Science', 'Scopus', 'Google Scholar'],
      description: 'Proficient in bibliometric mapping (VOSviewer), qualitative data coding (MAXQDA, ATLAS.ti), and multi-criteria decision making (AHP / Expert Choice).',
      order: 4,
    },
    {
      id: 'sk-5',
      name: 'AI & Emerging Technologies',
      category: 'AI & Emerging Technologies',
      proficiencyLabel: 'Foundational / Academic Focus',
      tools: ['AI Data Annotation', 'Human-Response Simulation', 'LLM Research Workflows', 'AI Coding Frameworks', 'Digital Twin Simulation Concepts'],
      description: 'Experience in designing text coding frameworks, simulating human responses for academic experiments, and integrating AI into managerial research paradigms.',
      order: 5,
    },
    {
      id: 'sk-6',
      name: 'Academic & Professional Competencies',
      category: 'Professional Competencies',
      proficiencyLabel: 'Advanced',
      tools: ['Academic Writing', 'Systematic Literature Reviews (PRISMA)', 'University Teaching', 'Strategic Analysis', 'Entrepreneurship Mentoring'],
      description: 'Demonstrated university teaching, conference presentations, academic peer-review comprehension, and interdisciplinary research collaboration.',
      order: 6,
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'Power BI Fundamentals & Analytics Training',
      issuer: 'Professional Learning Platform',
      year: 'Reported Learning',
      level: 'Beginner / Foundational',
      description: 'Foundational coursework in Microsoft Power BI covering data import, relationship modeling, and dashboard construction.',
      verified: true,
    },
    {
      id: 'cert-2',
      title: 'Intermediate SQL Course & Certificate',
      issuer: 'DataCamp',
      year: 'Reported Learning',
      level: 'Intermediate',
      description: 'Hands-on practical training covering SQL joins, subqueries, aggregations, and window functions for data analysis.',
      verified: true,
    },
    {
      id: 'cert-3',
      title: 'Power BI Professional Development',
      issuer: 'LinkedIn Learning',
      year: 'Reported Learning',
      level: 'Professional Development',
      description: 'Coursework focusing on business intelligence visualization principles and data storytelling with Power BI.',
      verified: true,
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Innovative Marketing Strategies for the Sistan Carpet Industry',
      slug: 'sistan-carpet-industry-marketing-strategies',
      category: 'Entrepreneurship & Strategic Marketing',
      problemStatement: 'The traditional hand-woven carpet cluster in the Sistan region faced market contraction, distribution inefficiencies, and lack of modern brand differentiation.',
      objectives: [
        'Identify core competitive challenges facing artisanal manufacturers.',
        'Formulate innovative marketing and digital commercialization strategies.',
        'Prioritize strategic interventions using quantitative multi-criteria decision modeling.',
      ],
      myRole: 'Principal Master’s Researcher & Grant Recipient (Funded by ISIPO)',
      methodology: 'Empirical survey design, multi-criteria decision analysis, and expert prioritization frameworks.',
      tools: ['SPSS', 'Expert Decision Models', 'Structured Interviews', 'Survey Instruments'],
      analyticalProcess: [
        'Collected primary field data from carpet producers, cooperative managers, and trade experts.',
        'Conducted statistical reliability and factor analysis on marketing dimensions.',
        'Prioritized strategic marketing alternatives based on feasibility, capital intensity, and international outreach potential.',
      ],
      verifiedResults: 'Successfully completed as a funded industry research project under ISIPO grant, receiving a formal institutional satisfaction letter and leading to Master’s thesis defense.',
      practicalImplications: 'Provided regional industrial policymakers with actionable recommendations on cooperative branding, export facilitation, and e-commerce adoption.',
      featured: true,
      status: 'published',
      order: 1,
    },
    {
      id: 'proj-2',
      title: 'Smart Experience and Green Health Tourism Modeling',
      slug: 'smart-experience-green-health-tourism',
      category: 'Sustainability & Business Analytics',
      problemStatement: 'Understanding how smart technological touchpoints influence visitor perceptions of environmental sustainability and health tourism engagement.',
      objectives: [
        'Model the structural pathways linking smart destination services to eco-friendly health tourism choices.',
        'Assess the mediating role of customer experience quality and environmental consciousness.',
      ],
      myRole: 'Co-Author & Quantitative Methodologist',
      methodology: 'Structural Equation Modeling (SEM) and multivariate regression analysis.',
      tools: ['SmartPLS', 'SPSS', 'Survey Research Design'],
      analyticalProcess: [
        'Constructed measurement models and tested construct validity, convergent validity, and discriminant validity.',
        'Evaluated structural paths, effect sizes, and predictive relevance using bootstrapping algorithms.',
      ],
      verifiedResults: 'Published in Sustainability (Vol. 16, Issue 11, Art. 4546; JCR Q2, Scopus-indexed). Over 100 Google Scholar citations recorded.',
      practicalImplications: 'Offers health tourism destination managers an evidence-based roadmap for investing in smart infrastructure that reinforces green health credentials.',
      featured: true,
      status: 'published',
      order: 2,
    },
    {
      id: 'proj-3',
      title: 'AI-Augmented Budgetary Participation in Smart Organizations',
      slug: 'ai-augmented-budgetary-participation',
      category: 'AI in Business & Management Accounting',
      problemStatement: 'Traditional budgetary participation suffers from cognitive biases, informational silos, and delayed forecasting cycles in dynamic market environments.',
      objectives: [
        'Synthesize existing academic knowledge regarding AI integration into organizational budgeting.',
        'Establish a multi-criteria hierarchy to evaluate technological, behavioral, and organizational determinants using Fuzzy FUCOM.',
      ],
      myRole: 'Co-Researcher (with A. Dönmez)',
      methodology: 'PRISMA systematic review, meta-synthesis, and Fuzzy Full Consistency Method (Fuzzy FUCOM).',
      tools: ['PRISMA Protocols', 'Fuzzy FUCOM Algorithm', 'Systematic Literature Search Engines'],
      analyticalProcess: [
        'Executed systematic literature search and rigorous PRISMA screening across international databases.',
        'Formulated multi-criteria decision matrices for expert weight determination.',
      ],
      verifiedResults: 'Working paper currently in finalization stage, with target submission to a JCR-indexed management journal.',
      practicalImplications: 'Outlines governance guidelines for introducing predictive AI assistants into managerial budgeting without alienating stakeholder trust.',
      featured: true,
      status: 'published',
      order: 3,
    },
  ],
  blogPosts: [
    {
      id: 'post-1',
      title: 'Rethinking AI in Management: Beyond Automation Toward Cognitive Augmentation',
      slug: 'rethinking-ai-in-management-cognitive-augmentation',
      subtitle: 'Why executive leadership requires a balanced synergy between predictive algorithms and human strategic intuition.',
      excerpt: 'As artificial intelligence permeates corporate planning and operational workflows, the primary challenge for modern managers is not replacing human labor, but architecting resilient decision-support ecosystems.',
      content: `### Introduction: The Paradigm Shift in Business Administration

The integration of artificial intelligence (AI) into managerial decision-making represents one of the most profound shifts in organizational science since the advent of enterprise computing. However, prevailing industry discourse often oscillates between two flawed extremes: either treating AI as an autonomous replacement for human executives, or dismissing it as an overhyped statistical novelty.

In business administration and strategic management research, evidence points toward a more nuanced reality: **cognitive augmentation**.

### The Anatomy of AI-Augmented Decision-Making

AI systems excel at processing high-volume, multi-dimensional quantitative datasets, identifying subtle nonlinear correlations, and generating probabilistic forecasts. Conversely, human decision-makers bring:

1. **Contextual & Cultural Nuance:** Interpreting unquantifiable stakeholder emotions, organizational culture, and sociopolitical shifts.
2. **Ethical Judgment & Governance:** Evaluating long-term social, environmental, and reputational ramifications.
3. **Strategic Creativity:** Imagining novel market categories and business models where historical training data does not yet exist.

When business organizations construct workflows that couple algorithmic speed with human discernment, decision latency decreases while strategic resilience increases.

### Risks of Uncontrolled Algorithmic Dependence

An emerging theme in my doctoral research investigates what occurs when management systems surrender excessive analytical autonomy to AI assistants without rigorous oversight. Organizations risk:

- **Cognitive Offloading:** Deterioration of internal critical thinking and loss of domain expertise among junior analysts.
- **Model Drift & Hallucinated Correlation:** Blindly accepting spurious predictive signals during unprecedented macro shocks.
- **Opacity in Accountability:** Difficulty assigning managerial responsibility when an automated forecast leads to catastrophic capital misallocation.

### Conclusion

The future of business analytics is not about eliminating human management, but establishing evidence-based governance frameworks where AI acts as a transparent, verifiable partner in strategic decision-making.`,
      readingTimeMinutes: 5,
      categories: ['AI in Business', 'Strategic Management', 'Business Analytics'],
      tags: ['Artificial Intelligence', 'Decision Support', 'Management Science', 'Governance'],
      author: 'Zohreh Amiri Sardari',
      status: 'published',
      publishedAt: '2026-10-20T09:00:00Z',
      seoTitle: 'Rethinking AI in Management: Beyond Automation Toward Cognitive Augmentation | Zohreh Amiri Sardari',
      seoDescription: 'An academic perspective on how modern organizations can leverage AI for cognitive augmentation while safeguarding strategic decision-making and human oversight.',
    },
    {
      id: 'post-2',
      title: 'Structural Equation Modeling in Business Research: A Methodological Perspective',
      slug: 'structural-equation-modeling-in-business-research',
      subtitle: 'Comparing PLS-SEM and CB-SEM for exploratory and confirmatory business analytics studies.',
      excerpt: 'Structural Equation Modeling (SEM) is a cornerstone of empirical management and marketing research. Understanding when to deploy PLS-SEM versus CB-SEM ensures robust, defensible findings.',
      content: `### Methodological Rigor in Quantitative Business Research

Structural Equation Modeling (SEM) has transformed empirical business research by allowing scholars to simultaneously test complex networks of relationships between observed indicators and latent constructs. Whether evaluating consumer adoption of green technologies or assessing entrepreneurial orientation, SEM provides methodological clarity that traditional regression techniques cannot achieve.

### Choosing Between PLS-SEM and CB-SEM

A frequent question in research methodology workshops is whether to employ Covariance-Based SEM (CB-SEM) or Partial Least Squares SEM (PLS-SEM):

#### When to Choose PLS-SEM (e.g., SmartPLS):
- **Exploratory Research & Theory Development:** When the theoretical framework is emerging and predictive accuracy is paramount.
- **Complex Hierarchical Models:** When the model includes numerous constructs, formative indicators, and multi-stage mediation pathways.
- **Sample Distribution Considerations:** When normality assumptions are violated or sample sizes are modest relative to model complexity.

#### When to Choose CB-SEM (e.g., AMOS, Mplus):
- **Confirmatory Testing:** When existing established theory is being tested for goodness-of-fit against empirical covariance matrices.
- **Strict Normality Compliance:** When large, normally distributed datasets are available and parameter consistency is prioritized.

### Best Practices for Empirical Reporting

When publishing in high-impact journals (such as JCR-indexed publications), researchers must report:
1. **Indicator Reliability & Internal Consistency:** Composite Reliability and Cronbach's Alpha thresholds.
2. **Convergent Validity:** Average Variance Extracted (AVE > 0.50).
3. **Discriminant Validity:** Fornell-Larcker criterion and the increasingly favored Heterotrait-Monotrait (HTMT) ratio of correlations.

Methodological transparency is the bedrock of academic credibility.`,
      readingTimeMinutes: 6,
      categories: ['Research Methodology', 'Business Analytics'],
      tags: ['SEM', 'SmartPLS', 'SPSS', 'Quantitative Research', 'Methodology'],
      author: 'Zohreh Amiri Sardari',
      status: 'published',
      publishedAt: '2026-09-15T11:30:00Z',
      seoTitle: 'Structural Equation Modeling in Business Research: A Methodological Perspective | Zohreh Amiri Sardari',
      seoDescription: 'Methodological comparison of PLS-SEM and CB-SEM, covering measurement validation, discriminant validity, and best practices for empirical business publications.',
    },
    {
      id: 'post-3',
      title: 'Digital Twins in Business Forecasting: The Next Horizon for Analytics',
      slug: 'digital-twins-in-business-forecasting',
      subtitle: 'Translating engineering concepts into dynamic virtual representations of enterprise operations and market systems.',
      excerpt: 'Digital twin technology is expanding beyond aerospace and smart manufacturing into business process simulation, predictive forecasting, and stress-testing corporate strategies.',
      content: `### From Mechanical Systems to Enterprise Ecosystems

Historically originating in aeronautics and industrial engineering, a "Digital Twin" is a synchronized virtual representation of a physical asset, process, or system. In recent years, management science has recognized the immense potential of applying digital twin architectures to organizational and economic systems.

### What is a Business Digital Twin?

A Business Digital Twin simulates the interconnected flows of capital, human resources, supply chains, customer sentiments, and regulatory constraints in a real-time software environment. By coupling big data ingestion with machine learning algorithms, executives can:

- **Simulate Scenario Shocks:** Test what happens to liquidity and customer retention if supply chains face sudden disruption.
- **Optimize Pricing & Product Mix:** Run thousands of automated market simulations prior to capital commitment.
- **Monitor Strategic Drift:** Detect early divergence between stated strategic objectives and operational realities.

### Methodological Frontiers in My Doctoral Agenda

As part of my ongoing doctoral exploration at Akdeniz University, I am examining the theoretical frameworks necessary to bridge multi-criteria decision analysis (MCDM) and digital twin simulations for enterprise resilience. By integrating empirical survey data with dynamic simulation models, we can move closer to proactive, evidence-based business intelligence.`,
      readingTimeMinutes: 4,
      categories: ['Business Analytics', 'Digital Transformation', 'AI in Business'],
      tags: ['Digital Twin', 'Predictive Modeling', 'Simulation', 'Enterprise Strategy'],
      author: 'Zohreh Amiri Sardari',
      status: 'published',
      publishedAt: '2026-08-01T14:00:00Z',
      seoTitle: 'Digital Twins in Business Forecasting: The Next Horizon for Analytics | Zohreh Amiri Sardari',
      seoDescription: 'Exploration of how digital twin simulations are transforming enterprise forecasting, scenario planning, and business analytics.',
    },
  ],
  comments: [
    {
      id: 'comm-1',
      postId: 'post-1',
      postTitle: 'Rethinking AI in Management: Beyond Automation Toward Cognitive Augmentation',
      authorName: 'Dr. Marcus Vance',
      authorEmail: 'marcus.vance@university.edu',
      content: 'A thoroughly well-argued perspective on cognitive augmentation versus blind automation. The point regarding model drift during macro shocks is particularly critical for financial institutions.',
      status: 'approved',
      adminReply: 'Thank you, Dr. Vance. Indeed, model drift combined with cognitive complacency remains one of the most under-researched governance vulnerabilities in contemporary management.',
      createdAt: '2026-10-22T14:15:00Z',
    },
    {
      id: 'comm-2',
      postId: 'post-2',
      postTitle: 'Structural Equation Modeling in Business Research: A Methodological Perspective',
      authorName: 'Eleni Papadopoulou',
      authorEmail: 'eleni.p@analytics-inst.org',
      content: 'Excellent summary of the HTMT criterion. Many early-stage researchers still rely exclusively on Fornell-Larcker without realizing HTMT’s superior sensitivity in detecting discriminant validity violations.',
      status: 'approved',
      createdAt: '2026-09-18T09:20:00Z',
    },
  ],
  media: [
    {
      id: 'med-1',
      filename: 'academic-portrait.svg',
      originalName: 'Zohreh_Amiri_Sardari_Portrait.svg',
      mimeType: 'image/svg+xml',
      sizeBytes: 12400,
      url: '/images/profile-portrait.svg',
      title: 'Zohreh Amiri Sardari Academic Portrait',
      altText: 'Professional academic portrait of Zohreh Amiri Sardari',
      caption: 'Zohreh Amiri Sardari, Ph.D. Researcher in Business Administration',
      category: 'Image',
      album: 'Profile & Identity',
      createdAt: '2026-11-01T12:00:00Z',
    },
    {
      id: 'med-2',
      filename: 'sem-structural-model.svg',
      originalName: 'SEM_Research_Framework.svg',
      mimeType: 'image/svg+xml',
      sizeBytes: 24500,
      url: '/images/diagram-sem.svg',
      title: 'Structural Equation Modeling Analytical Framework',
      altText: 'Conceptual diagram illustrating structural equation modeling latent constructs and path relationships',
      caption: 'Analytical framework illustrating structural paths and measurement indicators',
      category: 'Image',
      album: 'Research Diagrams',
      createdAt: '2026-10-15T15:00:00Z',
    },
    {
      id: 'med-3',
      filename: 'ai-budgetary-prisma.svg',
      originalName: 'PRISMA_Workflow_Diagram.svg',
      mimeType: 'image/svg+xml',
      sizeBytes: 31200,
      url: '/images/diagram-prisma.svg',
      title: 'PRISMA Systematic Review Workflow for AI Budgetary Research',
      altText: 'PRISMA four-phase flow diagram for systematic literature synthesis',
      caption: 'PRISMA systematic review screening and inclusion stages for AI in budgetary participation',
      category: 'Image',
      album: 'Research Diagrams',
      createdAt: '2026-10-10T11:00:00Z',
    },
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: 'Prof. Henrik Lindqvist',
      email: 'h.lindqvist@nordic-mgmt.se',
      subject: 'Inquiry regarding collaborative research on AI in budgetary systems',
      category: 'Research Collaboration',
      message: 'Dear Zohreh, I reviewed your working paper outline on AI-augmented budgetary participation. Our department in Sweden is currently preparing an EU Horizon consortium on algorithmic management. Would you be open to discussing potential research synergy?',
      createdAt: '2026-10-28T16:45:00Z',
      isRead: true,
      notes: 'Potential EU consortium collaboration. Replied on Oct 30.',
    },
  ],
};
