/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Shivam Sharma | Data Integration & Digital Manufacturing",
  description:
    "Shivam Sharma: data integration and digital manufacturing specialist building Microsoft Fabric data platforms, machine monitoring and Power BI analytics for precision engineering.",
  og: {
    title: "Shivam Sharma Portfolio",
    type: "website",
    url: "https://shiv-sharma-data.github.io/",
  },
};

//Home Page
const greeting = {
  title: "Shivam Sharma",
  logo_name: "Shivam Sharma",
  nickname: "Shivam",
  availability: "Data & Digital Manufacturing · Liverpool, UK",
  role: "Data Integration & Digital Manufacturing Specialist",
  subTitle:
    "I turn shop-floor and business data into decisions, building Microsoft Fabric data platforms, machine monitoring and Power BI analytics that drive digital transformation in precision engineering.",
  highlights: [
    "🏆 Best Paper Award · IARIA 2026",
    "⭐ Finalist · Liverpool Innovation Awards",
    "🎖️ Finalist · LJMU VC Awards, Knowledge Exchange",
    "🤝 LJMU × Bryken KTP",
  ],
  emailLink: "mailto:shivamsharma0399@gmail.com",
  portfolio_repository:
    "https://github.com/shiv-sharma-data/shiv-sharma-data.github.io",
  githubProfile: "https://github.com/shiv-sharma-data",
};

const socialMediaLinks = [
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/shivam-sharma-1a40b0197/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "Github",
    link: "https://github.com/shiv-sharma-data",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "Email",
    link: "mailto:shivamsharma0399@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
];

const skills = {
  data: [
    {
      title: "Data Engineering & Analytics",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Design and run end-to-end Microsoft Fabric environments: lakehouses, pipelines, dataflows and semantic models",
        "⚡ Integrate ERP, machine and quality data with SQL into a single, governed source of truth",
        "⚡ Build Power BI dashboards for KPIs, OEE, utilisation, scrap and on-time delivery that teams use every day",
        "⚡ Clean, model and analyse complex datasets with SQL, Python and Excel to find trends, root causes and opportunities",
        "⚡ Communicate insights as clear stories for both the shop floor and the boardroom",
      ],
      softwareSkills: [
        {
          skillName: "Microsoft Fabric",
          fontAwesomeClassname: "thesvg-color:microsoft-fabric",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Power BI",
          fontAwesomeClassname: "logos:microsoft-power-bi",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "SQL",
          fontAwesomeClassname: "devicon:microsoftsqlserver",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "logos:python",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Excel",
          fontAwesomeClassname: "vscode-icons:file-type-excel",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "logos:microsoft-azure",
          style: {
            backgroundColor: "transparent",
          },
        },
      ],
    },
    {
      title: "Digital Manufacturing & Industry 4.0",
      fileName: "ManufacturingImg",
      skills: [
        "⚡ Machine monitoring and analysis with CIMCO: spindle time, cycle times, downtime reasons and bottlenecks across CNC machines",
        "⚡ WinMan ERP data integration covering orders, routings, stock and costing, for visibility from quote to dispatch",
        "⚡ Power Apps and Power Automate solutions that replace paper and spreadsheets on the shop floor",
        "⚡ Data-driven continuous improvement through capacity, scheduling and maintenance analytics",
        "⚡ Project management of digital transformation: scoping, stakeholder engagement, delivery, training and adoption",
      ],
      softwareSkills: [
        {
          skillName: "Power Apps",
          fontAwesomeClassname: "simple-icons:powerapps",
          style: {
            backgroundColor: "transparent",
            color: "#C86FC9",
          },
        },
        {
          skillName: "Power Automate",
          fontAwesomeClassname: "simple-icons:powerautomate",
          style: {
            backgroundColor: "transparent",
            color: "#2D8CFF",
          },
        },
        {
          skillName: "CIMCO Machine Monitoring",
          fontAwesomeClassname: "mdi:gauge",
          style: {
            backgroundColor: "transparent",
            color: "#22D3EE",
          },
        },
        {
          skillName: "WinMan ERP",
          fontAwesomeClassname: "mdi:database-cog",
          style: {
            backgroundColor: "transparent",
            color: "#A78BFA",
          },
        },
        {
          skillName: "CNC & Industry 4.0",
          fontAwesomeClassname: "mdi:robot-industrial",
          style: {
            backgroundColor: "transparent",
            color: "#F472B6",
          },
        },
        {
          skillName: "Project Management",
          fontAwesomeClassname: "mdi:clipboard-check-outline",
          style: {
            backgroundColor: "transparent",
            color: "#FBBF24",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    // {
    //   siteName: "LeetCode",
    //   iconifyClassname: "simple-icons:leetcode",
    //   style: {
    //     color: "#F79F1B",
    //   },
    //   profileLink: "https://leetcode.com/layman_brother/",
    // },
    // {
    //   siteName: "HackerRank",
    //   iconifyClassname: "simple-icons:hackerrank",
    //   style: {
    //     color: "#2EC866",
    //   },
    //   profileLink: "https://www.hackerrank.com/layman_brother",
    // },
    // {
    //   siteName: "Codechef",
    //   iconifyClassname: "simple-icons:codechef",
    //   style: {
    //     color: "#5B4638",
    //   },
    //   profileLink: "https://www.codechef.com/users/ashutosh_1919",
    // },
    // {
    //   siteName: "Codeforces",
    //   iconifyClassname: "simple-icons:codeforces",
    //   style: {
    //     color: "#1F8ACB",
    //   },
    //   profileLink: "http://codeforces.com/profile/layman_brother",
    // },
    // {
    //   siteName: "Hackerearth",
    //   iconifyClassname: "simple-icons:hackerearth",
    //   style: {
    //     color: "#323754",
    //   },
    //   profileLink: "https://www.hackerearth.com/@ashutosh391",
    // },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Ashorne Hill Management College",
      subtitle: "Professional Qualification · CMI Level 5 in Management & Leadership",
      logo_path: "ASHORNE_logo.png",
      alt_name: "Ashorne Hill Management College, Warwickshire",
      duration: "Awarded Dec 2024",
      descriptions: [
        "⚡ Awarded the Chartered Management Institute (CMI) Level 5 qualification in Management & Leadership, delivered at Ashorne Hill Management College.",
        "⚡ Developed professional skills in leading teams, managing projects and stakeholders, and making data-informed decisions in an organisational setting.",
      ],
      website_link: "https://www.ashornehill.co.uk/",
    },
    {
      title: "University of Liverpool",
      subtitle: "MSc in Big Data Analytics & High Performance Computing",
      logo_path: "UOL_logo.png",
      alt_name: "University of Liverpool, United Kingdom",
      duration: "Sep 2021 - Dec 2022",
      descriptions: [
        "⚡ Studied a wide range of modules across big data analytics and high performance computing, including Multi-Core and Multi-Processor Programming, Linear Programming, Applied Algorithmics, Data Mining and Visualisation, Machine Learning and Bio-inspired Optimisation.",
        "⚡ Worked as a Research Assistant, developing an AI player for the Connect 4 board game.",
      ],
      website_link: "https://www.liverpool.ac.uk/",
    },
    {
      title: "The Oxford College of Engineering",
      subtitle: "BTech in Information Science & Engineering",
      logo_path: "TOCE_logo.png",
      alt_name: "The Oxford College of Engineering, Bengaluru",
      duration: "Aug 2017 - Jul 2021",
      descriptions: [
        "⚡ Built strong foundations in core computer science, including Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Architecture and Artificial Intelligence.",
        "⚡ Completed additional courses in Deep Learning, Data Science, Cloud Computing and Full Stack Development.",
        "⚡ Received an award from the college Director for consistently outstanding academic performance.",
      ],
      website_link: "http://www.theoxfordengg.org/",
    },
  ],
};

const certifications = {
  certifications: [
    // {
    //   title: "Machine Learning",
    //   subtitle: "- Andrew Ng",
    //   logo_path: "stanford_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/22MTSSC5WDTM",
    //   alt_name: "Stanford University",
    //   color_code: "#8C151599",
    // },
    // {
    //   title: "Deep Learning",
    //   subtitle: "- Andrew Ng",
    //   logo_path: "deeplearning_ai_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/specialization/H8CPSFXAJD2G",
    //   alt_name: "deeplearning.ai",
    //   color_code: "#00000099",
    // },
    // {
    //   title: "ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    // {
    //   title: "Data Science",
    //   subtitle: "- Alex Aklson",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/specialization/PLEAPCSJBZT5",
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Big Data",
    //   subtitle: "- Kim Akers",
    //   logo_path: "microsoft_logo.png",
    //   certificate_link:
    //     "https://drive.google.com/file/d/164zKCFOsI4vGqokc-Qj-e_D00kLDHIrG/view",
    //   alt_name: "Microsoft",
    //   color_code: "#D83B0199",
    // },
    // {
    //   title: "Advanced Data Science",
    //   subtitle: "- Romeo Kienzler",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/BH2T9BRU87BH",
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Advanced ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/5JZZM7TNQ2AV",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    // {
    //   title: "DL on Tensorflow",
    //   subtitle: "- Laurence Moroney",
    //   logo_path: "deeplearning_ai_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/6T4DCUGNK8J8",
    //   alt_name: "deeplearning.ai",
    //   color_code: "#00000099",
    // },
    // {
    //   title: "Fullstack Development",
    //   subtitle: "- Jogesh Muppala",
    //   logo_path: "coursera_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/certificate/NRANJA66Y2YA",
    //   alt_name: "Coursera",
    //   color_code: "#2A73CC",
    // },
    // {
    //   title: "Kuberenetes on GCP",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/e4d5a92b-faf6-4679-a70b-a9047c0cd750",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
    // {
    //   title: "Cryptography",
    //   subtitle: "- Saurabh Mukhopadhyay",
    //   logo_path: "nptel_logo.png",
    //   certificate_link:
    //     "https://drive.google.com/open?id=1z5ExD_QJVdU0slLkp8CBqSF3-C3g-ro_",
    //   alt_name: "NPTEL",
    //   color_code: "#FFBB0099",
    // },
    // {
    //   title: "Cloud Architecture",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/5fab4b2d-be6f-408c-8dcb-6d3b58ecb4a2",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work and Internship",
  description:
    "I work at the intersection of data and manufacturing: building data platforms, machine monitoring and analytics that turn shop-floor data into decisions. Before that I worked with healthcare and evolving startups as a Data Analyst and Data Engineer.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      experiences: [
        {
          title: "Data & Digital Manufacturing Specialist",
          company: "Bryken Precision Engineering",
          company_url: "https://www.bryken.com/",
          logo_path: "BRYKEN.webp",
          duration: "Jun 2026 - Present",
          location: "United Kingdom",
          description: [
            "⚡ Leading the company's manufacturing data strategy, building on the digital foundations delivered through the LJMU Knowledge Transfer Partnership.",
            "⚡ Own and run the full Microsoft Fabric environment: lakehouses, dataflows, pipelines and semantic models that unify ERP, machine and quality data into a single source of truth.",
            "⚡ Integrate WinMan ERP (orders, routings, stock, costing) with CIMCO machine and DNC data using SQL to give end-to-end visibility from quote to dispatch.",
            "⚡ Deliver Power BI dashboards for production, OEE, utilisation, scrap, on-time delivery and cost, used daily by the shop floor and the leadership team.",
            "⚡ Build Power Apps for shop-floor data capture, job tracking and quality and downtime reporting, replacing paper and spreadsheet processes.",
            "⚡ Run machine analysis and monitoring projects: tracking spindle time, cycle times, downtime reasons and bottlenecks across CNC machines to drive continuous improvement.",
            "⚡ Apply data analytics, including trend analysis, root-cause and capacity analysis, to support scheduling, maintenance and investment decisions.",
            "⚡ Project-manage digital initiatives end to end: scoping, stakeholder engagement, delivery planning, user training and adoption.",
          ],
          color: "#0879bf",
        },
        {
          title: "Data Integration Specialist (KTP Associate)",
          company: "Liverpool John Moores University",
          company_url: "https://www.ljmu.ac.uk/",
          logo_path: "LJMU.gif",
          duration: "Jun 2024 - Jun 2026",
          location: "Liverpool",
          description: [
            "⚡ KTP Associate on a Knowledge Transfer Partnership between Liverpool John Moores University and Bryken Precision, leading the company's digital transformation in precision manufacturing.",
            "⚡ Designed and implemented a data integration architecture connecting WinMan ERP, CIMCO machine monitoring and DNC, and production systems into a centralised Microsoft Fabric platform.",
            "⚡ Built ETL/ELT pipelines and SQL data models to clean, transform and integrate operational, machine and quality data, establishing data governance and data quality standards.",
            "⚡ Developed real-time and historical Power BI dashboards for machine utilisation, OEE, production performance and KPIs, giving management live visibility of the shop floor.",
            "⚡ Delivered Power Apps solutions to digitise shop-floor workflows and data capture, improving accuracy and reducing manual entry.",
            "⚡ Led machine monitoring and analysis projects to identify downtime causes, bottlenecks and capacity constraints, supporting data-driven process improvement.",
            "⚡ Managed the KTP project plan, milestones and reporting, working with academic supervisors, company directors and Innovate UK.",
            '⚡ Published "Driving Digital Transformation in Precision Engineering: A Tooling Management Case Study", winning the Best Paper Award at an IARIA conference in Nice, France (2026).',
          ],
          color: "#0879bf",
        },
        {
          title: "Data Administrator",
          company: "NHS Liverpool CCG",
          company_url: "https://www.cheshireandmerseyside.nhs.uk/",
          logo_path: "NHS.png",
          duration: "Jan 2024 - Jun 2024",
          location: "Liverpool",
          description: [
            "⚡ Proficiently involved in clinical coding, screening medical letters, and ensuring accurate data entry for GP attention.",
            "⚡ Actively contributing to the development of Encoder Software at NHS for efficient medical information encoding.",
            "⚡ Driving enhanced patient care by strategically spearheading initiatives for growth in the healthcare technology sector through effective utilisation of EMIS software and patient administration systems.",
            "⚡ Orchestrating streamlined processes for medicines management, optimizing healthcare workflows, ensuring accuracy, and enhancing patient care.",
            "⚡ Cultivating and nurturing collaborative partnerships with key businesses in the healthcare domain to drive mutual engagements and contribute to overall enterprise success.",
            "⚡ Elevating patient-facing services by implementing initiatives for a seamless and patient-centric healthcare experience, prioritizing user satisfaction.",
            "⚡ Taking charge of comprehensive data and analytics processes, leveraging insights for strategic decision-making.",
            "⚡ Playing a pivotal role in advancing research and life sciences initiatives, aligning technology solutions with healthcare innovation.",
          ],
          color: "#0879bf",
        },
        {
          title: "Data Analyst",
          company: "Merasha Shaper",
          company_url: "https://merashagroup.com/",
          logo_path: "logo.png",
          duration: "Sept 2021 - Dec 2023",
          location: "Remote",
          description: [
            "⚡ Led the end-to-end development of multiple distinct and high-quality Power BI dashboards such as Commercial, KPI, Sustainability,Schedule, Design Horizon, Change Management etc catering to stakeholder requirements gathering, development, deployment, and maintenance and streamlined the process to automate on periodic basis.",
            "⚡ Spearheaded the introduction of PowerBI into the company's analytics workflow, driving a 30% increase in the speed of deriving actionable insights from various datasets.",
            "⚡ My proficiency in advanced Excel functions and data modeling techniques has streamlined the data preparation process. This includes using PivotTables and VLOOKUP formulae to manipulate and structure data for analysis",
            "⚡ Utilised PowerBI's Power Query and advanced SQL scripting to aggregate, clean, and transform raw data from Merasha's multiple business units, resulting in a unified and reliable source of truth..",
            "⚡ Cultivating and nurturing collaborative partnerships with key businesses in the healthcare domain to drive mutual engagements and contribute to overall enterprise success.",
            "⚡ Conducted deep-dive analyses on market trends, customer preferences, and competitive positioning,assisting Merasha's marketing and sales teams in refining their strategies, leading to a 20% growth in quarterly revenue",
            "⚡ Organised regular training sessions for Merasha team members, boosting company-wide proficiency with PowerBI by 50% and ensuring sustainable, long-term adoption of data-driven practices.",
            "⚡ contributed to the expansion of the company's portfolio through innovative ventures like Anveet Arts, showcasing a commitment in the industry during 1 year and 6 months of employment. ",
          ],
          color: "#0879bf",
        },
        {
          title: "Junior Software Developer",
          company: "Cortex Solution",
          company_url: "https://www.cortexsolutions.in/",
          logo_path: "CORT.PNG",
          duration: "Aug 2020 - July 2021",
          location: "Mumbai, Maharastra",
          description: [
            "⚡Developed and maintained high-performance Cortex platforms for diverse clientele, incorporating custom PHP, JavaScript, and JSON functionalities. Collaborated with cross-functional teams to optimize Cortex solutions, integrating third-party APIs and ensuring seamless user experiences. Provided technical support, troubleshooting, and implemented SEO strategies for WordPress websites, enhancing functionality and user engagement..",
          ],
          color: "#0879bf",
        },
        {
          title: "Data Engineer (Web Scrapping)",
          company: "ORGMACHINE PVT LTD",
          company_url: "https://www.orgmachine.com/",
          logo_path: "ORG.PNG",
          duration: "March 2020 - May 2020",
          location: "New Delhi, Delhi",
          description: [
            "⚡Worked as a web scrapping-focused Data Engineer; was responsible for extracting and ingesting data from equestrian business website throughout in India using web crawling tools.",
            "⚡Developed scalable code using python programming language.",
            "⚡Used different techniques and tools for crawling, extracting, and processing data (e.g., Scrapy, Pandas,MapReduce, SQL, etc).",
            "⚡Worked with version control, open-source practices, and code review.",
            "⚡Developed an application designed to display archived web content.",
          ],

          color: "#9b1578",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Information Technology Internship",
          company: "C.E.A., Ministry of Power, Govt. of India",
          company_url: "https://cea.nic.in/?lang=en",
          logo_path: "CEA.PNG",
          duration: "Oct 2019 - Nov 2019",
          location: "New Delhi, Delhi",
          description: [
            "Worked under the Chief Engineer of CEA on their ongoing project, Technical Standards for Communication in PowerSystems.",
            "Specified users and user access levels for each database segment.",
            "Coordinated with project teams on database development timelines.",
            "Planned and implemented security measures into CEA database systems and application servers.",
            "Provided support and assistance to the operations team in the design, development, testing, tuning, and implementation stages of enterprise applications and system.",
          ],
          color: "#000000",
        },
      ],
    },
    {
      title: "Awards & Recognition",
      experiences: [
        {
          title: "Best Paper Award",
          company: "IARIA Conference, Nice, France",
          company_url:
            "https://www.researchgate.net/publication/413985472_Driving_Digital_Transformation_in_Precision_Engineering_A_Tooling_Management_Case_Study",
          logo_path: "AWARD.svg",
          duration: "2026",
          location: "Nice, France",
          description: [
            '⚡ Awarded Best Paper for "Driving Digital Transformation in Precision Engineering: A Tooling Management Case Study", based on the LJMU and Bryken Precision Knowledge Transfer Partnership.',
          ],
          color: "#d4a017",
        },
        {
          title: "Finalist, Digital Excellence Award",
          company: "Liverpool Innovation Awards, Liverpool City Region",
          company_url: "https://liverpoolawards.com/awards/digital-excellence",
          logo_path: "AWARD.svg",
          duration: "2026",
          location: "Liverpool",
          description: [
            "⚡ Selected as a finalist in the Digital Excellence category of the Liverpool Innovation Awards, run by the Liverpool City Region, for the digital transformation work at Bryken Precision.",
          ],
          color: "#d4a017",
        },
        {
          title: "Finalist, Knowledge Exchange Award",
          company: "LJMU Vice-Chancellor's Awards",
          company_url: "https://www.ljmu.ac.uk/",
          logo_path: "AWARD.svg",
          duration: "2026",
          location: "Liverpool",
          description: [
            "⚡ Finalist in the Knowledge Exchange category of the LJMU Vice-Chancellor's Awards, recognising the impact of the LJMU and Bryken Precision Knowledge Transfer Partnership.",
          ],
          color: "#d4a017",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "A selection of my data analytics, machine learning and AI projects, from reinforcement learning experiments to network analysis.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description:
    "Research from my work on digital transformation in precision manufacturing.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "iaria-2026-tooling-management",
      name:
        "Driving Digital Transformation in Precision Engineering: A Tooling Management Case Study",
      createdAt: "2026",
      description:
        "🏆 Best Paper Award, IARIA conference, Nice, France. A case study from the LJMU and Bryken Precision Knowledge Transfer Partnership on digitalising tooling management in precision engineering.",
      url:
        "https://www.researchgate.net/publication/413985472_Driving_Digital_Transformation_in_Precision_Engineering_A_Tooling_Management_Case_Study",
    },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzQ=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzi=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNze=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzt=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzb=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Let's Connect",
    profile_image_path: "shivam_profile.jpg",
    description:
      "Whether it's a data platform, a manufacturing digitalisation project or a collaboration on research, I'd love to hear from you. The quickest way to reach me is by email or LinkedIn, and I usually reply within 24 hours.",
  },
  emailSection: {
    title: "Email",
    subtitle: "shivamsharma0399@gmail.com",
    link: "mailto:shivamsharma0399@gmail.com",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
