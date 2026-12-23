const projectData = [
  {
    id: "moocourses",
    title: "Transfrontières MooCourses Project",
    industry: "Education",
    industryIcon: "school",
    shortDescription:
      "Transfrontières' online learning platform with customised EdTech tools through which learners and tutors interact and share knowledge.",
    video: "/images/moocourses_proj_long.mp4",
    duration: "2 Months",
    launched: "April 2024",
    laptopImage: "/images/moocourses_laptop.mp4",
    projectOverview:
      "The Transfrontières MooCourses Project aimed to revolutionize online learning by providing a robust platform with customized EdTech tools. It facilitates interaction and knowledge sharing among learners and tutors, making the Education and Training service at Transfrontières Agencies Limited more accessible and effective. Through the platform, clients can now learn French Language for Professional Purposes, ICT, Music, and Research. I built a highly scalable system to allow for additional education and training modules which are due to be added over the next few months. MooCourses has been highly rated by users for its comprehensive approach to online learning and its innovative features.",
    features: [
      "Custom EdTech Tools",
      "Interactive Learning Modules",
      "Live User Chat",
      "Highly Scalable",
      "Secure User Authentication",
    ],
    challenges: [
      {
        heading: "Technical Constraints",
        description:
          "Implementing real-time collaboration features with low latency was a significant technical challenge that required careful optimization.",
      },
      {
        heading: "User Engagement",
        description:
          "Ensuring consistent user engagement in a virtual learning environment was a challenging aspect of the project.",
      },
    ],
    solutions: [
      {
        heading: "Optimization Techniques",
        description:
          "I used advanced optimization techniques and robust server architecture to minimize latency and ensure seamless real-time collaboration.",
      },
      {
        heading: "Interactive & Gamified Elements",
        description:
          "I integrated interactive and gamified elements such as quizzes, badges, and leaderboards to enhance user engagement and make learning more enjoyable.",
      },
    ],
    mobileImage: "/images/moocourses_mobile.webp",
    tabletImage: "/images/moocourses_tablet.webp",
    impact: [
      "The MooCourses platform has significantly improved the accessibility of education and training for individual students and businesses across Kenya and other parts of the world, allowing them to learn from anywhere. The real-time feedback and collaboration features have enabled more effective tutor-student interactions, thereby enhancing the overall learning experience. Including highly interactive modules in the platform has significantly increased user engagement, with more students completing their courses. Through this project Transfrontières Agencies Limited experienced a massive transformation in how they offer their Education and Training service to their clients. It perfectly aligned with their objective of full service digitalization.",
    ],
    techStackDescription:
      "For this project, I utilized a robust technology stack. I used HTML5 and CSS3 for front-end development to create a responsive and user-friendly interface. For the back-end I employed PHP, and it enabled me to handle server-side logic and operations efficiently. I chose MySQL as the database management system to efficiently store and manage user and course data.",
    techStack: [
      { name: "HTML5", logo: "/images/html.svg" },
      { name: "CSS", logo: "/images/css.svg" },
      { name: "PHP", logo: "/images/php.svg" },
      { name: "MySQL", logo: "/images/mysql_server.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "raasis",
    title: "The Ra'Asis Software React App",
    industry: "Software Engineering",
    industryIcon: "developer_board",
    shortDescription:
      "A dynamic React application through which Ra'Asis Software's clients can directly access Ra'Asis services and development teams for their projects.",
    video: "/images/raasis_proj_long.mp4",
    duration: "3 Months",
    launched: "May 2024",
    laptopImage: "/images/raasis_laptop.mp4",
    projectOverview:
      "This project involved the development of a dynamic platform designed to bridge the gap between Ra'Asis Software clients and their services and development teams. The application offers an intuitive and efficient way for the startup to showcase their services, products and portfolio, track their progress, and interact directtly with their clients. It ensures a seamless user experience, facilitating effective communication and efficient project management.",
    features: [
      "Interactive & User-Friendly Interface",
      "Dynamic Components",
      "Service Tracking & Client Management",
      "Interactive Blog",
      "User Management",
    ],
    challenges: [
      {
        heading: "Scalability",
        description:
          "Ensuring the application can handle increasing numbers of users and data without compromising performance.",
      },
      {
        heading: "User Engagement",
        description:
          "Creating an engaging user experience that encourages clients to actively use the platform and have a high likelihood of selecting Ra'Asis Software's development teams and services.",
      },
    ],
    solutions: [
      {
        heading: "Optimized Architecture",
        description:
          "Implemented a scalable architecture using MongoDB, Node.js & Express together with React, allowing the application to grow with the user base.",
      },
      {
        heading: "Interactive Features",
        description:
          "Developed interactive features and real-time updates to keep users engaged and informed throughout their project lifecycle.",
      },
    ],
    mobileImage: "/images/raasis_mobile.webp",
    tabletImage: "/images/raasis_tablet.webp",
    impact: [
      "The developed application has enhanced client satisfaction through direct and efficient communication with development teams, leading to better project outcomes. Ra'Asis Software now have improved project management and tracking capabilities, allowing clients and project managers alike to monitor progress and make informed decisions in real-time. The scalable nature of the application supports future growth, ensuring the platform remains robust and reliable as the service scope, user base and overall traffic expands.",
    ],
    techStackDescription:
      "I leveraged a modern technology stack to deliver a seamless and efficient user experience. Utilizing React, Vanilla JS and CSS for the frontend and Node.js with a MongoDB database for the backend, the platform is designed to be highly responsive and scalable, meeting the demands of a growing service scope, portfolio and user base.",
    techStack: [
      { name: "React", logo: "/images/react.svg" },
      { name: "Node.js", logo: "/images/node.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "MongoDB", logo: "/images/mongodb.svg" },
      { name: "CSS", logo: "/images/css.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "transfrontieres",
    title: "Transfrontières Agencies Website",
    industry: "Multi-Service",
    industryIcon: "link",
    shortDescription:
      "A comprehensive website for Transfrontières Agencies Limited to connect clients with a wide range of integrated services, including Communications, Education & Training, ICT, and Events Management.",
    video: "/images/transfro_proj_long.mp4",
    duration: "2 Months",
    launched: "July 2023",
    laptopImage: "/images/transfro_laptop.mp4",
    projectOverview:
      "The Transfrontières Agencies Website is an Integrated Services platform that was developed to streamline the connection between the agency and its clients, primarily businesses and brands. The website offers an easy-to-navigate interface where clients can book consultations and directly access digital solutions in Communications, Education & Training, ICT, and Events through secure links. I worked alone in the first stage of the project up to deployment. In recent times I have collaborated with a graphics designer and a front-end developer to redesign the website to what it is at the moment.",
    features: [
      "User-friendly Interface",
      "Online Booking System For Consultations",
      "Secure Access To Digital Solutions",
      "Live Chat Support",
      "Responsive Design For All Screen Sizes",
    ],
    challenges: [
      {
        heading: "Service Integration",
        description:
          "Integrating all the services including their sub-services into a single cohesive platform required a robust and flexible architecture.",
      },
      {
        heading: "User Experience",
        description:
          "Ensuring a seamless user experience across diverse services and client needs was a complex task, necessitating meticulous design and testing.",
      },
      {
        heading: "Security",
        description:
          "Implementing secure access to digital solutions and ensuring data protection across all services was also one of the main challenges in this project.",
      },
    ],
    solutions: [
      {
        heading: "Modular Architecture",
        description:
          "Initially, I developed a modular architecture that allows for flexible integration of various services, which has made it easy to manage and scale the platform as was evident when we redesigned it.",
      },
      {
        heading: "Enhanced UX Design",
        description:
          "Through user research and iterative design, I created an intuitive and seamless user experience that caters to individuals of all ages and businesses in different levels.",
      },
      {
        heading: "Advanced Security Measures",
        description:
          "I implemented secure links and robust authentication mechanisms to protect user data and ensure safe access to all the available digital solutions.",
      },
    ],
    mobileImage: "/images/transfro_mobile.webp",
    tabletImage: "/images/transfro_tablet.webp",
    impact: [
      "The integrated services on the website have significantly improved client engagement, providing a centralized platform for accessing all the offerings of Transfrontières Agencies Ltd. The online booking system has streamlined all consultation processes, making it more efficient and convenient for Transfrontières' clients. The secure linking to the available digital solutions per service have increased client trust and satisfaction, leading to positive feedback and higher retention rates.",
    ],
    techStackDescription:
      "We used WordPress for a flexible CMS, with HTML, CSS, and JavaScript for front-end development. I utilized PHP for the back-end processes, and MySQL for database management, ensuring a robust, scalable and secure platform.",
    techStack: [
      { name: "WordPress", logo: "/images/wordpress.svg" },
      { name: "HTML5", logo: "/images/html.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "PHP", logo: "/images/php.svg" },
      { name: "MySQL", logo: "/images/mysql_server.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "mwalimufred",
    title: "Mwalimu Fred Online Project",
    industry: "Education",
    industryIcon: "school",
    shortDescription:
      "An online platform that provides a secure learning environment and top quality learning materials and resources for Junior Secondary School students in Kenya.",
    video: "/images/mwalimufred_proj_long.mp4",
    duration: "2 Months",
    launched: "July 2024",
    laptopImage: "/images/mwalimufred_laptop.mp4",
    projectOverview:
      "Mwalimu Fred Online is a premier educational platform dedicated to providing top-quality learning, secure learning environment, materials and resources in line with the curriculum standards set by the Ministry of Education, Kenya National Examinations Council, and the Kenya Institute of Curriculum Development. The platform focuses on Junior School, Senior School, and College students, emphasizing the new Competency-Based Curriculum (CBC) and Digital Literacy as one of its core competencies. The system developed provides a remote and efficient way for students and teachers to enforce their mandate under CBC.",
    features: [
      "Intuitive UI/UX",
      "Comprehensive Assessment Tools",
      "Advanced Analytics & Reporting",
      "Interactive Learning Tools",
      "Mobile Accessibility",
      "User Live Chat",
      "Integrations & Interoperability",
    ],
    challenges: [
      {
        heading: "Custom Feature Development",
        description:
          "Adapting the available open-source frameworks to meet unique client requirements involved extensive custom development.",
      },
      {
        heading: "Data Migration",
        description:
          "Transferring existing data into the system required careful planning and execution to avoid data loss or inconsistencies.",
      },
      {
        heading: "Performance Optimization",
        description:
          "Ensuring the platform could handle high traffic and large numbers of concurrent users with different roles necessitated significant performance tuning and optimization.",
      },
      {
        heading: "User Training",
        description:
          "Providing adequate training and support for all users using the platform was crucial to ensure successful adoption.",
      },
    ],
    solutions: [
      {
        heading: "Custom Plugin Development",
        description:
          "I created custom plugins to extend the system's functionality to meet specific client requirements seamlessly.",
      },
      {
        heading: "Automated Data Migration Tools",
        description:
          "I configured and utilized automated tools for efficient and accurate data migration, which ensured data integrity and easened the process of managing the system.",
      },
      {
        heading: "Performance Tuning",
        description:
          "To meet the requirement of top notch performance, I implemented caching, load balancing, and a number performance optimization best practices. This enabled the system to handle high traffic while operating smoothly and seamlessly.",
      },
      {
        heading: "Comprehensive User Training",
        description:
          "I planned for and conducted extensive training sessions and provided detailed documentation that helped users become proficient with the platform.",
      },
    ],
    mobileImage: "/images/mwalimufred_mobile.webp",
    tabletImage: "/images/mwalimufred_tablet.webp",
    impact: [
      'The "Mwalimu Fred Online" platform has significantly transformed the educational landscape for Junior School, Senior School, and College students in Kenya. By aligning with the Ministry of Education, Kenya National Examinations Council, and the Kenya Institute of Curriculum Development standards, the platform ensures that students have access to high-quality, curriculum-compliant resources. The emphasis on the Competency-Based Curriculum (CBC) and Digital Literacy has empowered students to develop essential skills for the future. Teachers and students now have a remote, efficient, and secure way to engage with educational content, making learning more accessible and effective. This innovative approach has enhanced the overall learning experience, fostering academic excellence and digital proficiency among students and teachers alike.',
    ],
    techStackDescription:
      "I utilized HTML5, CSS, and JavaScript for front-end development, ensuring a responsive and engaging user interface. On the back end, I employed PHP to handle server-side processes, and MySQL for robust and scalable database management. This combination of technologies provided a solid foundation for developing a secure, efficient, and high-performing educational platform.",
    techStack: [
      { name: "HTML5", logo: "/images/html.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "PHP", logo: "/images/php.svg" },
      { name: "MySQL", logo: "/images/mysql_server.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "greatlakescrisis",
    title: "The Great Lakes Crisis Blog",
    industry: "Media",
    industryIcon: "media_link",
    shortDescription:
      "A blogging site for personal expression and professional expertise, focusing on the intricate conflicts and crises within the Great Lakes region of Africa.",
    video: "/images/greatlakescrisis_proj_long.mp4",
    duration: "1 Month",
    launched: "July 2024",
    laptopImage: "/images/greatlakescrisis_laptop.webp",
    projectOverview:
      "The Great Lakes Crisis project involved the creation of a blogging site designed to provide a platform for personal expression and professional expertise, shedding light on the complex conflicts and crises within the Great Lakes region of Africa. The site aims to inform, educate, and engage readers by offering in-depth analyses, personal narratives, and expert insights into the multifaceted issues affecting this region. Users can subscribe to the blog for regular updates and actively contribute through comments and discussions, fostering a community of informed and engaged readers. The site is available in English, French and Swahili which ensures inclusivity for all peoples within the region and even beyond. Through its comprehensive content, the platform seeks to raise awareness and foster a deeper understanding of the challenges and dynamics at play in the Great Lakes area so that collectively, permanent and sustainable solutions can be implemented.",
    features: [
      "Interactive User Interface",
      "Easy Subscription Options",
      "Comment & Discussion Features",
      "Membership Accounts",
      "Multi-Author Support",
      "Social Media Integration",
      "Multi-Lingual Support",
      "Admin & Editor Dashboards",
    ],
    challenges: [
      {
        heading: "Content Management",
        description:
          "Ensuring the smooth organization and categorization of diverse content types required meticulous planning and implementation.",
      },
      {
        heading: "User Engagement",
        description:
          "Encouraging active participation from readers through comments and discussions necessitated the development of user-friendly interaction features.",
      },
      {
        heading: "Security",
        description:
          "Implementing robust security measures to protect user data and prevent spam or malicious activity was a critical challenge.",
      },
      {
        heading: "Scalability",
        description:
          "Designing the platform to handle potential high traffic and increasing content volume while maintaining performance was essential.",
      },
    ],
    solutions: [
      {
        heading: "User Engagement Strategies",
        description:
          "I implemented features such as social media integration and interactive comment sections to foster active participation and community engagement.",
      },
      {
        heading: "Advanced Security Measures",
        description:
          "I deployed security plugins and setup best practices to protect user data, prevent spam, and safeguard the platform against malicious activities.",
      },
      {
        heading: "SEO Optimization Techniques",
        description:
          " Applied SEO best practices and configured SEO plugins to improve search engine visibility and increase the reach.",
      },
      {
        heading: "Scalability Solutions",
        description:
          "I optimized the site with performance enhancements specifically caching and content delivery networks (CDNs) to handle high traffic and ensure smooth operation.",
      },
      {
        heading: "Custom Plugin Development",
        description:
          "I developed custom plugins to enhance WordPress functionality, enabling seamless integration of subscription options, comment systems, and multi-author support.",
      },
    ],
    mobileImage: "/images/greatlakescrisis_mobile.webp",
    tabletImage: "/images/greatlakescrisis_tablet.webp",
    impact: [
      'The "Great Lakes Crisis" blog website has made a significant impact by providing a dedicated platform for both personal expression and professional expertise on the conflicts and crises in the Great Lakes region of Africa. The developed platform offers in-depth analyses, personal narratives, and expert insights, going a long way in raising awareness and fostering a deeper understanding of the complex issues affecting the region. The capability of users to subscribe and actively engage through comments and discussions has built a vibrant community of informed readers. This platform not only educates and informs but also encourages dialogue and collaboration, contributing to a more nuanced and comprehensive discourse on the Great Lakes crises. It has opened an avenue through which long lasting solutions to the problems affecting the people of the Great Lakes region can be sought',
    ],
    techStackDescription:
      "I utilized HTML5 and CSS, for front-end development, ensuring a responsive and engaging user interface. For the back end, I employed PHP to handle server-side processes, and MySQL for robust and scalable database management. WordPress served as the content management system, providing a flexible and user-friendly platform for blogging. This combination of technologies provided a solid foundation for developing a secure, efficient, and high-performing blogging site.",
    techStack: [
      { name: "HTML5", logo: "/images/html.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
      { name: "WordPress", logo: "/images/wordpress.svg" },
      { name: "PHP", logo: "/images/php.svg" },
      { name: "MySQL", logo: "/images/mysql_server.svg" },
    ],
  },
  {
    id: "katf-web",
    title: "The KATF Web Project",
    industry: "French Education",
    industryIcon: "school",
    shortDescription:
      "A React application that provides an informative online platform for members of The Kenya Association of Teachers of French(KATF) and other interested parties.",
    video: "/images/katf_proj_long.mp4",
    duration: "1 Month",
    launched: "September 2024",
    laptopImage: "/images/katf_laptop.mp4",
    projectOverview:
      "The KATF web project involved the creation of a React app to provide an online platform for The Kenya Association of Teachers of French. The main aim of the project was to increase the visibility and reach of the association online. The platform showcases information about KATF, provides updates on past and upcoming events, latest news, membership, available resources and all other relevant content in both French and English languages. The website will serve as a resource for teachers of French in Kenya and will also be accessible to the general public.",
    features: [
      "Interactive Dynamic Interfaces",
      "Language Toggling (French & English)",
      "15++ Pages",
      "Responsive Design",
    ],
    challenges: [
      {
        heading: "Complex Multilingual Content Management",
        description:
          "Managing and structuring content for multiple languages was a significant challenge. The website needed to support dynamic content changes across different sections in at least two languages (English and French). Ensuring that translations were consistent and the user interface adapted fluidly to language switches added complexity to both the frontend and content management.",
      },
      {
        heading: "Managing SEO & Analytics For Multiple Routes",
        description:
          "Ensuring effective SEO and tracking user behavior through Google Analytics across multiple routes posed difficulties. Each page, especially for news articles and case studies, needed distinct metadata and tracking events to accurately capture page views and interactions without duplication or loss of data.",
      },
      {
        heading: "Handling Dynamic Data & Efficient State Management",
        description:
          "Since the website included a news section with frequently updated content, managing dynamic data was a challenge. Additionally, the need to ensure that user selected category-specific data loaded efficiently, without causing delays or unnecessary re-renders, required careful planning for state management.",
      },
    ],
    solutions: [
      {
        heading: "Multilingual Support Using Context Switching",
        description:
          "I implemented a LanguageContext interface to manage and dynamically switch between languages across the site. This ensured that content rendered based on the selected language, and translations were centrally stored, making it easier to maintain consistency and scalability.",
      },
      {
        heading: "Implementing SEO & Analytics Best Practices",
        description:
          "To address the SEO and analytics issues, I utilized the react-helmet-async library for injecting dynamic meta tags per page, and ReactGA4 to track page views and user interactions across the app. This ensured each page had accurate metadata for search engines and user activity tracking was precise.",
      },
      {
        heading: "Optimizing State Management",
        description:
          "I addressed the state management challenges by using React's useEffect and useContext hooks to load data only when necessary, minimizing re-renders. This ensured efficient loading of news articles and events information with smooth transitions between different content categories without overwhelming the user experience.",
      },
    ],
    mobileImage: "/images/katf_mobile.webp",
    tabletImage: "/images/katf_tablet.webp",
    impact: [
      "The KATF Web Project has significantly amplified the online presence of The Kenya Association of Teachers of French (KATF), fostering better engagement with both its members and the general public. By providing essential information in both French and English, the platform has broadened its accessibility, enabling a wider audience to connect with the association’s resources and events. The seamless user experience allows teachers to access updates on important events, relevant news, and resources in real-time, fostering a more informed and active community. Furthermore, the site’s visibility promotes the learning and teaching of French in Kenya, supporting KATF's mission and empowering educators with a centralized platform for collaboration and growth. Overall, the project has modernized KATF’s outreach, enabling it to better serve its members and enhance the association’s relevance in this digital era.",
    ],
    techStackDescription:
      "For development, I utilized React as the primary JavaScript library, allowing me to create a dynamic and responsive user interface. React’s component-based architecture made it easier to manage and reuse code, enhancing development efficiency. JavaScript was the core language that I used to implement the logic and functionality across the site, ensuring seamless interaction and dynamic content updates. I also employed CSS3 to style the website, ensuring it was visually appealing and provided a smooth user experience on both desktop and mobile devices. This combination of technologies allowed me to build a fast, scalable, and modern platform for KATF.",
    techStack: [
      { name: "React", logo: "/images/react.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "ra-intern",
    title: "The Ra'Intern Web Application Project",
    industry: "Multi-Service, Careers",
    industryIcon: "business_center",
    shortDescription:
      "A MERN stack web application for dynamic internship listings, with features that cater to posting internship opportunities, tracking applications and sharing and contributing career tips.",
    video: "/images/ra-intern-proj-long.mp4",
    duration: "1 Month",
    launched: "February 2025 (MVP)",
    laptopImage: "/images/ra-intern-laptop.webp",
    projectOverview:
      "The second phase of the Ra'Intern Web Project resulted in the creation of an improved dynamic web platform for Ra'Intern. I worked hand in hand with the Product Owner and a Graphics and UI/UX Designer contributing my Full-Stack and Scrum Master expertise to build a full-featured MERN stack web application designed to streamline the internship experience for both organizations/employers and applicants. Built using MongoDB, Express.js, React, and Node.js, the platform allows administrators, authorized editors and employers to dynamically post and manage internship opportunities, while providing applicants with an intuitive interface to browse listings, submit applications, and track their application progress. Beyond listings and application tracking, the portal includes a collaborative space where users can share and contribute career development tips, creating a vibrant community focused on professional growth. This comprehensive system supports both administrative efficiency and user engagement, making it a valuable tool for Ra'Intern.Co’s talent development ecosystem. We just launched the MVP and the work continues to improve the platform continuously, applying strict Agile Scrum with efficient Continuous Integration/Continuous Development methods.",
    features: [
      "User Management",
      "Role-Based Access Control (RBAC)",
      "Dynamic Internship Listings",
      "Resume Upload & Application Tracking",
      "Interactive Career Tips Section",
      "LinkedIn & Third-Party Integrations",
      "Payment Gateway Integration",
    ],
    challenges: [
      {
        heading: "Complex Role-Based Access Control (RBAC)",
        description:
          "Designing and implementing flexible user permissions for admins, editors, employers, and applicants required careful planning to avoid privilege escalation and maintain a secure data environment.",
      },
      {
        heading: "Dynamic Content Management",
        description:
          "Ensuring internships and career tips could be created, updated, and deleted in real-time without breaking page consistency or UX flow demanded robust API and frontend-state synchronization.",
      },
      {
        heading: "Integration with External Services",
        description:
          "Incorporating email notifications, file uploads (e.g., resumes), and third-party APIs especially LinkedIn and Mailgun introduced dependencies that had to be securely and reliably managed.",
      },
      {
        heading: "Application Status Tracking",
        description:
          "Building an intuitive system to allow applicants to monitor their application progress required a scalable backend schema and clear UI logic to handle various stages like submitted, under review, shortlisted, or rejected.",
      },
      {
        heading: "Responsive UI/UX Collaboration",
        description:
          "Translating static UI/UX designs into dynamic, responsive React components involved constant communication with the designer to ensure alignment with product vision across multiple devices and screen sizes.",
      },
    ],
    solutions: [
      {
        heading: "Granular Role-Based Middleware",
        description:
          "I implemented a middleware-based RBAC system in Express.js, supported by token-based role checks in the frontend, to ensure access was securely segmented for each user role without code duplication or privilege leaks.",
      },
      {
        heading: "Robust CRUD APIs and State Sync",
        description:
          "I built scalable RESTful endpoints with MongoDB queries optimized for dynamic data, and used React state management alongside optimistic UI updates to maintain real-time consistency across content operations.",
      },
      {
        heading: "Secure and Modular API Integrations",
        description:
          "I modularized integration logic for services like Mailgun and LinkedIn OAuth, securely storing API keys in environment configs and isolating third-party failures from affecting core platform workflows.",
      },
      {
        heading: "Flexible Status Workflow System",
        description:
          "I designed a flexible status tracking model in MongoDB, mapping application stages to enums and creating visual UI indicators for applicants to track their progress easily and transparently.",
      },
      {
        heading: "Agile Design-Dev Feedback Loops",
        description:
          "We maintained a tight feedback loop with the designer and product owner using Figma and iterative previews, enabling smooth transitions from mockups to responsive, pixel-perfect React components compatible across screen sizes.",
      },
    ],
    mobileImage: "/images/ra-intern-mobile.webp",
    tabletImage: "/images/ra-intern-tablet.webp",
    impact: [
      "The second phase of the Ra'Intern Web Project deepened the platform’s real-world impact by transforming it from a static showcase into a dynamic, interactive ecosystem for opportunity and growth. For individuals, especially students and early-career professionals, the platform now offers a more empowering experience, enabling them not just to discover internships but to actively manage their applications and learn from community-contributed career insights. Employers and organizations benefit from a streamlined channel to attract and assess candidates, saving time and ensuring their opportunities reach the right audiences. At a broader level, the platform fosters a culture of knowledge-sharing and mentorship through its collaborative features, promoting professional development within the community. Overrall, this upgraded system plays a pivotal role in bridging the gap between talent and opportunity, by supporting structured workflows, inclusive access, and continuous engagement,  reinforcing Ra'Intern.Co’s commitment to youth empowerment and workforce readiness across the region.",
    ],
    techStackDescription:
      "The Ra'Intern Web App was built using the MERN stack: MongoDB, Express.js, React, and Node.js, providing a robust and scalable foundation for both frontend and backend development. React, bundled with Vite for faster build times and a more efficient development experience, powered the dynamic and responsive user interface, enabling smooth navigation and real-time updates across the platform. Express.js and Node.js handled the backend logic and RESTful APIs, ensuring secure data flow and seamless integration with the external services, Mailgun and LinkedIn. MongoDB served as the primary database, offering flexibility in managing complex user roles, application statuses, and dynamic content structures. On the design side, Figma was used by the UI/UX designer to craft high-fidelity prototypes, allowing for smooth handoff and close collaboration between design and development. This modern, full-stack architecture allows for rapid iteration, strong performance, and scalability as the platform evolves beyond its MVP.",
    techStack: [
      { name: "MongoDB", logo: "/images/mongodb.svg" },
      { name: "Express.js", logo: "/images/express.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "Node.js", logo: "/images/node.svg" },
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
    ],
  },
  {
    id: "savannah-movies",
    title: "Savannah Movies Prototype",
    industry: "Media & Entertainment",
    industryIcon: "movie_info",
    shortDescription:
      "Prototype for a modern web application built with React and TypeScript for discovering movies and exploring movie recommendations. It features user authentication, personalized recommendations, and seamless data fetching from The Movie Database (TMDB) API.",
    video: "/images/savannah_proj_long.mp4",
    duration: "1 Week",
    launched: "September 2025",
    laptopImage: "/images/savannah_laptop.mp4",
    projectOverview:
      "I developed this project as a prototype for a modern full-stack web application focused on movie discovery and recommendations. The goal of the prototype was to lay the foundation for a larger, more feature-rich platform by testing key ideas and validating the user experience. Built with React and TypeScript, the application delivers a fast, intuitive, and type-safe front-end that prioritizes performance and maintainability. The prototype integrates seamlessly with The Movie Database (TMDB) API, enabling real-time data fetching for movies, genres, and recommendations. Users can browse trending and popular titles, explore detailed movie information, and receive personalized suggestions based on their preferences. To support a tailored experience, the app also implements user authentication, allowing individuals to sign up, log in, and access customized features securely. Beyond showcasing technical feasibility, the prototype also provided a way to experiment with user interface design, responsiveness, and the flow of personalized recommendations. These early insights are critical in shaping the direction of the full-stack application I plan to develop in the near future, ensuring the final product will be scalable, user-centric, and capable of delivering an engaging movie discovery experience.",
    features: [
      "Movie Discovery",
      "Advanced Search",
      "Detailed Views",
      "User Authentication",
      "Personalized Interfaces",
      "Responsive Design",
    ],
    challenges: [
      {
        heading: "Integrating TMDB API",
        description:
          "Ensuring seamless data fetching from The Movie Database (TMDB) API while handling rate limits and large datasets was a significant technical hurdle I had to address.",
      },
      {
        heading: "Implementing User Authentication",
        description:
          "Designing a secure and smooth authentication system in a prototype environment required balancing simplicity with proper security practices.",
      },
      {
        heading: "Managing State & Data Flow",
        description:
          "Coordinating user preferences, search results, and recommendations in real time created challenges around state management and data consistency.",
      },
      {
        heading: "Ensuring Type Safety With TypeScript",
        description:
          "Leveraging TypeScript added robustness but also introduced complexity, particularly when dealing with external API responses and dynamic data structures.",
      },
      {
        heading: "Balancing Scope vs. Prototype Speed",
        description:
          "As this was a prototype, prioritizing essential features without overbuilding was a challenge to ensure quick validation while keeping a path open for future scalability.",
      },
    ],
    solutions: [
      {
        heading: "Integrating TMDB API",
        description:
          "I used Axios with a dedicated API service layer to handle requests efficiently. I also implemented pagination and request optimization to manage large datasets while staying within TMDB rate limits.",
      },
      {
        heading: "Implementing User Authentication",
        description:
          "I set up a mock JWT-based login and logout flow to simulate authentication. This provided a secure baseline for personalized features without overcomplicating the prototype stage.",
      },
      {
        heading: "Implemented Centralized State Management",
        description:
          "I adopted React Context API with useReducer to centralize state management. This allowed consistent handling of user preferences, search queries, and recommendations across the app.",
      },
      {
        heading: "Ensuring TypeScript Type Safety",
        description:
          "I created custom type definitions for TMDB API responses in a dedicated types/ directory. This reduced runtime errors and improved maintainability while working with dynamic external data.",
      },
      {
        heading: "Balancing Scope vs. Prototype Speed",
        description:
          "I first focused on core features: discovery, search, authentication, and recommendations, while leaving advanced functionality for future full-stack development. This kept the prototype lightweight yet effective.",
      },
    ],
    mobileImage: "/images/savannah_mobile.webp",
    tabletImage: "/images/savannah_tablet.webp",
    impact: [
      "The prototype successfully demonstrated the feasibility of building a modern, interactive movie discovery platform with React and TypeScript. By integrating TMDB’s API, it provided a rich catalog of movies and personalized recommendations, validating the core idea of delivering tailored content to users. The inclusion of user authentication and responsive design ensured a more realistic simulation of the final product, while also making the app accessible across devices. From a development perspective, the project proved valuable as a learning and experimentation ground. It helped refine approaches to type safety, state management, and modular architecture, ensuring the eventual full-stack implementation will be more robust and scalable. The deployment on platforms (Vercel and Netlify) made the prototype easily accessible for feedback and testing, accelerating the iteration cycle. Overall, the prototype had a strong impact as both a technical proof-of-concept and a user experience benchmark. It validated design decisions, revealed areas for improvement, and set a solid foundation for the future development of a full-featured movie recommendation web application.",
    ],
    techStackDescription:
      "This prototype was developed using a modern front-end stack centered on React 18, chosen for its component-driven architecture and performance benefits. I integrated TypeScript to enforce type safety, reduce errors, and improve maintainability, particularly when working with external API data. Vite served as the build tool, providing a fast development environment with hot module replacement. For data fetching, I used Axios within a dedicated service layer, ensuring clean and reusable API calls to The Movie Database (TMDB). The application was styled with responsive CSS and reusable components to provide a consistent experience across devices. Testing was supported by Jest, Vitest and React Testing Library, which helped validate behavior of key services and components and ensured reliability. I also configured the project with GitLab CI/CD pipelines to streamline testing and deployment workflows. Collectively, this tech stack not only ensured speed and scalability but also provided a maintainable foundation for transitioning the prototype into a full-stack web application in the future.",
    techStack: [
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "TypeScript", logo: "/images/typescript.svg" },
      { name: "CSS", logo: "/images/css.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "myriad",
    title: "Myriad Solutions Web Project",
    industry: "Technology",
    industryIcon: "cloud_sync",
    shortDescription:
      "Myriad Solution's online space to highlight their digital transformation services for offices and healthcare institutions to transition from paper-based processes to secure, cloud-driven digital systems that boost efficiency, compliance, and productivity.",
    video: "/images/myriad_proj_long.mp4",
    duration: "2 Weeks",
    launched: "November 2025",
    laptopImage: "/images/myriad_laptop.mp4",
    projectOverview:
      "The Myriad Solutions Web project focused on creating a modern, credible, and conversion-focused online presence for a company specializing in digital transformation for offices and healthcare institutions. The goal was to design and develop a WordPress-powered platform that clearly communicates Myriad’s ability to help organizations transition from paper-based processes to secure, cloud-driven digital systems. I combined a clean UI/UX design with strong messaging and an architecture optimized for service discovery, trust-building, and lead generation. The site showcases Myriad’s core offerings—including records digitization, workflow automation, cloud integration, and technical support, while emphasizing efficiency, compliance, and long-term operational improvement. Beyond aesthetics, I built the platform to strengthen credibility and simplify engagement. Visitors can easily learn about Myriad’s services, explore industry-specific solutions, and take action through strategically placed calls to action and an intuitive inquiry flow. The final result was a professional, scalable, and user-friendly website that positions Myriad Solutions as a forward-thinking partner in digital transformation.",
    features: [
      "Responsive Design",
      "CMS For Easy Content Updates",
      "Video & Image Integration",
      "SEO Best Practices",
      "Contact, & Consultation Booking Forms",
    ],
    challenges: [
      {
        heading: "Limited Branding Assets",
        description:
          "The client only had a logo without a defined color palette, typography, or brand guidelines, which made establishing a consistent design identity one of the challenges I had to deal with early on.",
      },
      {
        heading: "Complex Service Structure",
        description:
          "Myriad Solutions offers multiple digital transformation services across different industries, and organizing this information in a way that is easy for users to understand posed an architectural and navigation challenge.",
      },
    ],
    solutions: [
      {
        heading: "Developed A Simple Style Guide",
        description:
          "Using Canva, I created a clean and professional look by creating a complementary color palette and typography that aligned with the client’s logo. I then transfered this to my global theme variables on WordPress ensuring brand consistency across all pages.",
      },
      {
        heading: "Designed an Intuitive Information Architecture",
        description:
          "I structured the site using streamlined service categories and clear navigation pathways, ensuring users could easily explore solutions based on their needs. This improved user flow and made the site more intuitive and conversion-friendly.",
      },
    ],
    mobileImage: "/images/myriad_mobile.webp",
    tabletImage: "/images/myriad_tablet.webp",
    impact: [
      "The Myriad Solutions website delivered a significant boost to the company’s digital presence by transforming a previously minimal online footprint into a credible, modern, and conversion-ready platform. With a clear visual identity, structured messaging, and an intuitive site architecture, the new website positions Myriad as a trusted partner for organizations transitioning from paper-based processes to cloud-driven digital systems. The improved clarity of services has strengthened client confidence, while streamlined navigation and purposeful calls to action have made it easier for potential clients to engage, inquire, and book consultations. Internally, the platform now serves as a strong foundation for future marketing efforts, enabling the team to showcase case studies, highlight expertise, and scale their operations with a professional online identity that reflects the true value of their work.",
    ],
    techStackDescription:
      "The project was built using a modern and reliable WordPress ecosystem powered by a custom-coded foundation. WordPress served as the primary CMS, enabling flexible content management and smooth scalability for future site updates. The frontend structure was crafted with HTML5, CSS, and JavaScript, ensuring a responsive, accessible, and visually engaging user experience. On the backend, PHP was used to extend WordPress functionality and tailor the theme to the project’s unique requirements. MySQL powered the database layer, providing efficient data storage and retrieval for all site content. Together, these technologies created a fast, secure, and future-ready platform optimized for both performance and maintainability.",
    techStack: [
      { name: "WordPress", logo: "/images/wordpress.svg" },
      { name: "HTML5", logo: "/images/html.svg" },
      { name: "CSS", logo: "/images/css.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "PHP", logo: "/images/php.svg" },
      { name: "MySQL", logo: "/images/mysql_server.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "kigame",
    title: "Dr. Reuben Kigame Website Redesign Project",
    industry: "Education, Social Justice, Music",
    industryIcon: "school",
    shortDescription:
      "Redesign and upgrade of Dr. Reuben Kigame's personal website, including a full rework of color schemes and theme, along with improved structure, layout, and updated content for an improved interface and user experience.",
    video: "/images/kigame_proj_long.mp4",
    duration: "2 Weeks",
    launched: "November 2025",
    laptopImage: "/images/kigame_laptop.mp4",
    projectOverview:
      "This project focused on transforming Dr. Reuben Kigame’s personal website into a modern, accessible, and professionally branded platform that better reflects his work, values, and public profile. The redesign involved developing a new visual identity, restructuring the site architecture, and enhancing content presentation to support clearer navigation and improved user engagement. The result is a cohesive digital experience that strengthens his online presence and communicates his message more effectively across audiences.",
    features: [
      "Responsive Design",
      "CMS For Easy Content Updates",
      "Video & Image Integration",
      "SEO Best Practices",
      "Contact Forms",
    ],
    challenges: [
      {
        heading: "Fragmented Legacy Content",
        description:
          "Much of the existing content, spanning blog articles, scholarly publications, music, court petitions, and public engagements, was scattered across different pages and formats, requiring careful consolidation and restructuring for a cleaner user experience.",
      },
      {
        heading: "Content Organization Gaps",
        description:
          "With diverse content spanning music, writing, ministry, advocacy, and personal updates, restructuring and categorizing information in an intuitive way was a key challenge.",
      },
    ],
    solutions: [
      {
        heading: "Unified Content Architecture",
        description:
          "I reorganized all legacy materials into a streamlined structure, grouping related content and creating clear pathways for users to access music, publications, petitions, and ministry work without confusion.",
      },
      {
        heading: "Redesigned Navigation & Taxonomy",
        description:
          "Using a more intuitive menu, improved category groupings, and consistent content hierarchies, I ensured that visitors can easily explore Dr. Kigame’s diverse portfolio across writing, music, advocacy, and personal updates.",
      },
    ],
    mobileImage: "/images/kigame_mobile.webp",
    tabletImage: "/images/kigame_tablet.webp",
    impact: [
      "The redesign delivered a more coherent and engaging digital presence for Dr. Kigame, transforming his once fragmented website into a modern, accessible, and professionally structured platform. Visitors can now explore his music, writings, advocacy work, and public engagements with ease, thanks to streamlined navigation and clearer content organization. The refreshed branding strengthened his online identity, while improved layouts and readability enhanced user experience across devices. Overall, the project significantly improved discoverability, audience engagement, and the usability of a site that serves a wide range of followers, supporters, and researchers.",
    ],
    techStackDescription:
      "The project was built on a WordPress foundation, allowing for flexible content management and seamless integration of the various media-rich sections required for Dr. Kigame’s work. Custom CSS was used to refine the site’s visual identity, ensuring the new branding elements, colors, typography, and layout were reflected consistently across all pages. PHP powered the theme customization and functional enhancements, enabling tailored templates, dynamic content handling, and improved performance. Together, these technologies provided a stable, scalable, and easily maintainable platform suited to the client’s long-term needs.",
    techStack: [
      { name: "WordPress", logo: "/images/wordpress.svg" },
      { name: "CSS", logo: "/images/css.svg" },
      { name: "PHP", logo: "/images/php.svg" },
    ],
    hasVideoDisplay: true,
  },
  {
    id: "restored-minds",
    title: "REMAKE Web Project",
    industry: "Mental Health",
    industryIcon: "volunteer_activism",
    shortDescription:
      "A modern web application developed for Restored Minds Akili Care Kenya (REMAKE), an organization dedicated to creating safe, non-judgmental spaces for individuals and communities impacted by mental health challenges.",
    video: "/images/restored-minds-proj-long.mp4",
    duration: "2 Weeks",
    launched: "September 2025",
    laptopImage: "/images/restored-minds-laptop.webp",
    projectOverview:
      "The Restored Minds Akili Care Kenya (REMAKE) Web Application is an upcoming modern digital platform designed to strengthen the organization’s mission of promoting mental health awareness, providing psychosocial support, and connecting vulnerable individuals with compassionate care. The project began with the development of a high-performance React + Vite web application, currently deployed as a dynamic informational platform, with a clear roadmap toward evolving into a fully integrated full-stack system (MERN) as development progresses. At its current stage, the application functions as REMAKE’s public digital presence, presenting the organization’s mission, impact stories, programs, volunteer opportunities, and mental health initiatives in a clear, accessible, and engaging way. The platform was designed to reflect REMAKE’s values of compassion, dignity, faith-centered healing, and community support, ensuring that visitors can easily understand the organization’s work while also creating pathways for engagement, partnership, and support. My role in the project involves serving as a solo developer and system architect, responsible for designing the technical structure, implementing the frontend application, and planning the long-term system architecture. I am working closely with the organization’s vision and mission to ensure that the platform communicates their work authentically while also being technically robust and scalable. This included translating their mental health programs and community initiatives into clear digital experiences through thoughtful interface design, structured content organization, and responsive user interfaces. An important aspect of the development approach is continuous development and deployment. Instead of waiting for a fully completed system, I am building the platform iteratively, with new features and improvements released progressively. This approach allows REMAKE to benefit immediately from a professional online presence while the platform continues to grow into a more comprehensive digital service platform.",
    features: [
      "Informational Pages",
      "Inquiry & Volunteer Forms",
      "Automated Responses",
      "Real-Time Analytics",
      "Dynamic Interfaces",
      "Responsive Design",
    ],
    challenges: [
      {
        heading: "Translating A Sensitive Mission Into A Digital Experience",
        description:
          "One of the primary challenges I am experiencing early on is accurately translating REMAKE’s deeply human-centered and faith-grounded mental health mission into a digital platform. Mental health is a sensitive subject, and the platform needs to communicate compassion, safety, and trust while remaining informative and professional. Achieving this balance I have found requires careful content structuring, thoughtful interface design, and close alignment with the organization’s values so that the platform feels welcoming rather than clinical or impersonal.",
      },
      {
        heading: "Structuring A Scalable Architecture From The Beginning",
        description:
          "Although the project initially launched as a frontend-focused application, it was important to design the architecture with the future full MERN stack expansion in mind. This meant planning component structures, routing, and content organization in a way that would seamlessly integrate with future backend services such as databases, APIs, and administrative tools. Ensuring the current implementation would remain maintainable and scalable as the system grows required careful architectural decisions early in development.",
      },
      {
        heading: "Balancing Rapid Deployment With Long-Term Development",
        description:
          "Another challenge involved balancing the need for quick deployment of a functional public website with the long-term vision of building a more complex platform. Since the organization needed an immediate digital presence to showcase their programs and impact, the project adopted a continuous development and deployment approach. This required prioritizing essential features for the first release while planning a structured roadmap for future enhancements without disrupting the live system.",
      },
    ],
    solutions: [
      {
        heading: "Human-Centered & Faith-Aligned Design Approach",
        description:
          "To address the sensitivity of mental health communication, the platform was designed with a human-centered approach that prioritizes empathy, clarity, and accessibility. Careful attention was given to language, visual tone, and layout so that the site communicates compassion, hope, and trust while remaining professional and easy to navigate.",
      },
      {
        heading: "Modular & Scalable Application Structure",
        description:
          "The project was structured using modular React components and a scalable project architecture to ensure that future backend services can be integrated smoothly. This allows upcoming features such as user accounts, data management, and service platforms to be added without requiring major structural changes.",
      },
      {
        heading: "Iterative Development with Continuous Deployment",
        description:
          "To balance immediate needs with long-term goals, the project follows an iterative development strategy. A functional site was deployed early to establish REMAKE’s online presence, while additional features and backend capabilities will be introduced progressively through continuous development and deployment.",
      },
    ],
    mobileImage: "/images/restored-minds-mobile.webp",
    tabletImage: "/images/restored-minds-tablet.webp",
    impact: [
      "Although still in its early stages, the REMAKE web platform has already begun strengthening the organization’s digital presence and outreach capacity. By providing a clear, accessible, and thoughtfully designed online space, the website enables REMAKE to communicate its mission, share impact stories, and raise awareness about mental health support within communities. It serves as a foundation for connecting individuals in need with information about counseling, psychosocial support, and community programs. As the platform evolves into a full-stack application, it will further expand REMAKE’s ability to reach vulnerable populations, coordinate services, and scale its mental health initiatives across Kenya, ultimately supporting the organization’s mission of restoring hope, dignity, and emotional well-being.",
    ],
    techStackDescription:
      "The REMAKE web platform is currently built using React with Vite to deliver a fast, modern, and highly responsive user experience. The front-end architecture focuses on modular, reusable components and optimized performance to ensure the website remains accessible across a wide range of devices and network conditions. Styling and layout structures were implemented to maintain visual clarity, accessibility, and ease of navigation for diverse users, including community members, partners, and potential volunteers. As the project evolves, the platform is planned to expand into a full-stack application using the MERN stack (MongoDB, Express.js, React, and Node.js), enabling dynamic data management, content updates, and scalable backend services to support future features such as program management, volunteer engagement, AI integration and resource distribution.",
    techStack: [
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "JavaScript", logo: "/images/javascript.svg" },
      { name: "CSS", logo: "/images/css.svg" },
    ],
  },
  {
    id: "raanalytica",
    title: "The Ra'Analytica Web Application Project",
    industry: "Education (EdTech)",
    industryIcon: "school",
    shortDescription:
      "Ra'Analytica is a MERN-based Learning Progress Analytics web application designed to enhance learning experiences through real-time insights, personalized feedback, and efficient activity management. The platform supports learners, tutors and parents/guardians by providing role-based dashboards, assessments, analytics and communication tools to promote engagement and academic growth.",
    video: "/images/ra-analytica-proj-long.mp4",
    duration: "4 Months",
    launched: "March 2026 (MVP)",
    laptopImage: "/images/ra-analytica-laptop.webp",
    projectOverview:
      "The focus of this project is to build a platform to improve how learners, tutors, and parents monitor and support academic growth through data-driven insights. The application was designed to address a common challenge in modern learning environments: the lack of clear, real-time visibility into student progress, engagement, and performance. We are combining structured assessments, activity tracking, and interactive analytics dashboards, to empower educators and learners to make informed decisions that enhance the learning process. The project is being developed using the MERN stack (MongoDB, Express.js, React, and Node.js) and follows an Agile development approach using the Scrum framework. Development is iterative, with new features continuously delivered and deployed through an active CI/CD workflow, allowing the platform to evolve while remaining stable in production. We recently launched the Minimum Viable Product (MVP), which already includes several core features such as role-based dashboards, assessment management, and foundational analytics capabilities. Additional modules and enhancements continue to be added as the platform grows. My key contribution in this project is in a dual role as both Scrum Master and Full-Stack Developer, working closely with a cross-functional team consisting of another full-stack developer, two front-end developers (who contributed at different stages of the project), and a graphics/UI-UX designer. As Scrum Master, I facilitated sprint planning, task coordination, and team collaboration within the Scrum framework to ensure steady delivery of features while maintaining development momentum. On the technical side, I actively participated in both front-end and back-end development, helping implement core application features, integrate APIs, manage database interactions, and ensure smooth communication between the client and server layers. My overall approach focuses on building a scalable, modular architecture that supports incremental feature growth while maintaining performance and maintainability.",
    features: [
      "User Management",
      "Role-Based Access Control (RBAC)",
      "Activity Dashboards",
      "Notes & Resources",
      "Assessment Management",
      "Progress Statistics & Analytics",
      "Notification & Alerts System",
    ],
    challenges: [
      {
        heading: "Establishing Clear Product Scope During Early Development",
        description:
          "As the platform began development, defining the exact scope of the MVP was challenging. The project aimed to solve several problems around learner analytics, progress tracking, and assessment management, which meant there were many possible features to prioritize. Balancing what was essential for the first release while postponing more advanced analytics features required careful planning and continuous refinement.",
      },
      {
        heading: "Coordinating Development Within A Growing Team",
        description:
          "With multiple contributors involved, including front-end developers joining at different stages and a UI/UX designer contributing to the visual direction, maintaining alignment across the team required efficient and consistent communication. Ensuring that everyone worked toward the same product vision while keeping development efficient was and is still an ongoing coordination challenge.",
      },
      {
        heading: "Designing A Scalable Architecture From The Start",
        description:
          "Because the platform is intended to grow into a comprehensive learning analytics system, architectural decisions had to support long-term scalability. Structuring the codebase and database models in a way that would accommodate future features such as deeper analytics, expanded user roles, and additional integrations required thoughtful planning during early development.",
      },
    ],
    solutions: [
      {
        heading: "Iterative Feature Prioritization Through Agile Sprints",
        description:
          "To manage the evolving scope, I proposed a structured Agile approach that emphasized iterative development. Features were broken down into manageable tasks and prioritized during sprint planning, allowing the team to focus on delivering the most critical functionality first while keeping room for future expansion.",
      },
      {
        heading: "Structured Collaboration & Clear Development Roles",
        description:
          "In the effort of improving coordination, development tasks were organized and tracked throughout the sprint cycles. Regular communication in the Daily Scrum sessions and clearly defined responsibilities helped ensure that front-end, back-end, and design efforts remained aligned with the overall product roadmap. Currently, I am working alone to push the product forward from the MVP phase, so coordination and achieving seamless collaboration is not a challenge",
      },
      {
        heading: "Modular & Scalable System Design",
        description:
          "The application architecture was designed with modularity in mind. I ensured we were keen to separate concerns across the client, server, and database layers and following standard MERN stack practices, the system remains flexible enough to accommodate future features without requiring major structural changes.",
      },
    ],
    mobileImage: "/images/ra-analytica-mobile.webp",
    tabletImage: "/images/ra-analytica-tablet.webp",
    impact: [
      "Even in its early stages, the platform has begun laying the foundation for a more data-driven approach to learning and assessment management. Structuring how assessment data is captured, categorized, and analyzed has enabled the system to create the groundwork for meaningful insights into both student performance and teacher activity. As the application continues to evolve, these analytics will support educators in identifying learning trends, monitoring engagement, and making more informed instructional decisions. Ultimately, the project aims to improve transparency around learning outcomes while helping institutions, groups and individuals better understand how teaching and assessment practices influence student progress.",
    ],
    techStackDescription:
      "The platform is built using a modern JavaScript stack designed for performance, scalability, and maintainability. The frontend is developed with React and Vite, enabling fast development workflows and a responsive user experience. On the backend, the system leverages Node.js with Express to handle API services and application logic, while MongoDB provides a flexible document-based database for storing assessment data, user activity, and analytics metrics. Together, this MERN-based architecture supports the gradual evolution of the application from a basic analytics dashboard into a fully featured learning management and analytics platform.",
    techStack: [
      { name: "MongoDB", logo: "/images/mongodb.svg" },
      { name: "Express.js", logo: "/images/express.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "Node.js", logo: "/images/node.svg" },
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
    ],
  },
  {
    id: "sportra-afrika",
    title: "The SportRa Afrika Web Application Project",
    industry: "Sports (SportsTech)",
    industryIcon: "sports_and_outdoors",
    shortDescription:
      "SportRa Afrika is a MERN-based a scalable, feature-rich sports statistics and analytics web application that provides comprehensive performance insights, real-time data visualization, and personalized analysis tools, enhancing user engagement for players, coaches, scorers, analysts, and fans across various sports.",
    video: "/images/sportra-afrika-proj-long.mp4",
    duration: "5 Months",
    launched: "August 2026 (MVP)",
    laptopImage: "/images/sportra-afrika-laptop.webp",
    projectOverview:
      "The goal of this project was to develop a scalable, feature-rich sports statistics and analytics web application that provides comprehensive performance insights, real-time data visualization, and personalized analysis tools, enhancing user engagement for players, coaches, scorers, analysts, and fans across various sports. SportRa Afrika was conceived as a centralized digital platform for collecting, managing, analysing, and presenting sports data, with an initial focus on Baseball, Softball, and Baseball5. The platform aims to bridge the gap between traditional sports scoring and modern data-driven performance analysis by making game statistics, player and team performance records, competition standings, and analytical insights more accessible and useful to different stakeholders within the sporting ecosystem. A key aspect of the project was simplifying the game-scoring process without compromising the depth and accuracy of the statistics collected. The application incorporates an interactive scoring interface, automated statistical calculations, live match updates, and tools for reviewing and correcting recorded plays. This enables scorers to manage games more efficiently while allowing other users to follow match progress and access relevant performance data. Beyond game-day scoring, SportRa Afrika provides a foundation for long-term sports performance tracking and analysis. By consolidating historical game data, player statistics, team records, and competition information, the platform creates opportunities for more informed decision-making, performance evaluation, talent identification, and strategic planning. The project initially involved a three-member team comprising a UI/UX Designer, a Front-End Developer, and myself as the Full-Stack Engineer. In addition to leading technical development, I also handled Scrum Master and Product Owner responsibilities, including stakeholder research, requirements gathering, and product backlog management. As the project progressed, team capacity changed, and I eventually took over the entire development lifecycle independently, handling implementation, testing, deployment, and post-deployment improvements.",
    features: [
      "User Management",
      "Interactive Dashboards",
      "Game & Season Statistics",
      "Performance Analysis & Comparison",
      "Training & Practice Insights",
      "Injury & Recovery Tracking",
      "Game Highlights & Video Analysis",
      "Team Management & Strategy Tools",
      "Social & Community Features",
      "Push Notifications & Alerts",
      "Offline Statistics",
    ],
    challenges: [
      {
        heading: "Complex Sports Scoring and Statistical Logic",
        description:
          "Developing a scoring system that could accurately capture the different events and rules involved in Baseball, Softball, and Baseball5 was complex. Each sport has distinct scoring workflows, statistical requirements, and competition rules. The system also needed to automate statistical calculations while maintaining the flexibility to handle corrections and unusual game situations.",
      },
      {
        heading: "Unstable Team Capacity and Resource Constraints",
        description:
          "Team availability and consistency became a significant challenge during development. As team participation declined, responsibilities had to be redistributed, and I eventually became the sole engineer responsible for completing the project. This disrupted the initial development schedule and required several adjustments to sprint plans, priorities, and task allocation.",
      },
      {
        heading: "Role-Based Access and Data Management",
        description:
          "The platform needed to serve different stakeholders, including administrators, coaches, scorers, players, analysts, and fans. Each group required different levels of access and functionality, making authorization, data visibility, and management workflows important considerations.",
      },
    ],
    solutions: [
      {
        heading: "Modular Scoring Artchitecture",
        description:
          "I designed a modular scoring architecture with sport-specific configurations and automated statistical calculations. The scoring interface was simplified around intuitive actions, reducing the amount of manual data entry required from scorers. I also implemented play review and correction capabilities, including undo and redo functionality, to improve scoring accuracy and make it easier to recover from mistakes.",
      },
      {
        heading: "Agility and Adaptability",
        description:
          "I reassessed the project backlog, prioritized essential features, and restructured the remaining work into manageable development milestones. Once working independently, I adopted a more focused and flexible execution plan, taking ownership of the entire development lifecycle. This improved continuity, reduced coordination overhead, and allowed development to progress more consistently through testing, deployment, and post-deployment improvements.",
      },
      {
        heading: "Tightly Enforced Role Based Access Control",
        description:
          "I implemented role-based access control (RBAC), defining permissions around the responsibilities of each user category. This provided controlled access to administrative functions, competition management, scoring tools, and performance information while maintaining a consistent user experience across the platform.",
      },
    ],
    mobileImage: "/images/sportra-afrika-mobile.webp",
    tabletImage: "/images/sportra-afrika-tablet.webp",
    impact: [
      "SportRa Afrika has been successfully integrated into local Baseball, Softball, and Baseball5 competitions, receiving positive feedback and a promising reception from the sporting community. The platform is helping modernize sports data management by simplifying game scoring, centralizing competition and player statistics, and making match information more accessible to different stakeholders. Its live match updates and automated statistical calculations also provide a more efficient way to follow games and evaluate performance. Beyond its immediate adoption, SportRa Afrika establishes a foundation for more data-driven sports management, improved performance tracking, and informed decision-making. Its modular architecture also provides room for expansion into additional sports, competitions, and advanced analytical capabilities.",
    ],
    techStackDescription:
      "The platform is built using the MERN stack, complemented by Vite and CSS Modules to support performance, scalability, and maintainability. The frontend is developed with React and Vite, enabling fast development workflows and a responsive, interactive user experience. CSS Modules provide modular, component-scoped styling for better maintainability and consistency across the interface. On the backend, Node.js and Express.js power the server-side application logic and RESTful API services, while MongoDB provides a flexible document-oriented database for managing user accounts, teams, competitions, game records, and sports performance statistics. Together, this technology stack provides a scalable foundation for real-time sports data management, statistical analysis, and future platform enhancements.",
    techStack: [
      { name: "MongoDB", logo: "/images/mongodb.svg" },
      { name: "Express.js", logo: "/images/express.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "Node.js", logo: "/images/node.svg" },
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
    ],
  },
  {
    id: "af-kisumu",
    title: "Alliance Francaise de Kisumu Integrated Digital Platform",
    industry: "Education (EdTech)",
    industryIcon: "school",
    shortDescription:
      "A single, secure, and scalable digital ecosystem that unifies Alliance Française de Kisumu's institutional website, Learning Management System (LMS),Registration & Student Management Portal, and Interactive Kiosk System, enabling staff to manage courses, learners, examinations, payments, cultural events, and institutional content from one platform, while giving students, visitors, and partners a seamless, mobile responsive, self-service experience across web and on-site kiosk touchpoints.",
    video: "/images/af-kisumu-proj-long.mp4",
    duration: "2 Months",
    launched: "November 2026",
    laptopImage: "/images/af-kisumu-laptop.webp",
    projectOverview:
      "The goal of this project was to develop a unified, secure, and scalable digital platform for Alliance Française de Kisumu, bringing its institutional website, Learning Management System (LMS), Registration and Student Management Portal, and Interactive Kiosk System into a single digital ecosystem. The platform was designed to streamline institutional operations by providing staff with centralized tools to manage French courses, student registrations, learner records, examinations, payments, cultural events, and website content. It also provides students, visitors, and partners with a seamless, mobile-responsive experience, allowing them to access institutional services and information through both web and on-site kiosk interfaces. The project was developed under Ra'Asis Software, where I worked solo, tripling as the Full-Stack Developer/Engineer, Scrum Master, and DevOps Engineer. My responsibilities covered end-to-end application development, technical implementation, Agile project coordination, sprint planning, deployment, and infrastructure management, ensuring the platform progressed from requirements and design through development and deployment.",
    features: [
      "User Authentication & Role-Based Access Control (RBAC)",
      "Course Catalogue & Online Registration",
      "Cultural Events, News & Gallery Management",
      "Learning Management System",
      "Payment Processing & Tracking",
      "Examination Management (DELF/DALF Registration)",
      "Administrative Reporting",
      "Interactive Kiosk System",
      "Notifications & Email Communication",
    ],
    challenges: [
      {
        heading: "Limited Team Capacity and Solo Project Execution",
        description:
          "Delivering a multi-component digital platform covering an institutional website, LMS, student management portal, and interactive kiosk system required significant development effort across multiple disciplines. Working independently placed considerable demands on my time and required me to balance full-stack development, project coordination, and DevOps responsibilities. Managing the entire development lifecycle also meant taking on responsibilities that would typically be distributed across a larger team.",
      },
    ],
    solutions: [
      {
        heading: "Agile Scrum Approach",
        description:
          "I adopted a structured Agile Scrum approach, breaking the project into manageable tasks and prioritizing development through iterative sprints. I maintained ownership of the entire technical lifecycle, from planning and implementation to testing, deployment, and infrastructure management. Although working independently required greater effort, it also reduced coordination overhead, enabled faster decision-making, and provided greater consistency across the platform's different components.",
      },
    ],
    mobileImage: "/images/af-kisumu-mobile.webp",
    tabletImage: "/images/af-kisumu-tablet.webp",
    impact: [
      "The Alliance Française de Kisumu Integrated Digital Platform has been successfully deployed and integrated into the institution's operations, providing a centralized digital ecosystem for managing its website, learning activities, student registrations, examinations, payments, and institutional services. By consolidating these functions into one platform, the solution streamlines administrative workflows, improves access to institutional information and services, and provides students, staff, and visitors with a more convenient digital experience through web and on-site kiosk interfaces. It also establishes a scalable foundation for the institution's continued digital transformation and future service expansion.",
    ],
    techStackDescription:
      "The platform is built using the MERN stack, with Vite and CSS Modules supporting a modular and maintainable frontend architecture. The frontend uses React and Vite to deliver a responsive, interactive user experience across the institutional website, student portal, LMS, and kiosk interface. CSS Modules provide component-scoped styling, helping maintain consistency and simplify interface maintenance. On the backend, Node.js and Express.js handle server-side application logic, API services, and business operations, while MongoDB provides a flexible document-oriented database for managing student records, course information, registrations, examinations, payments, and institutional data. JWT-based authentication secures user sessions and supports controlled access to the platform's different user roles.",
    techStack: [
      { name: "MongoDB", logo: "/images/mongodb.svg" },
      { name: "Express.js", logo: "/images/express.svg" },
      { name: "React", logo: "/images/react.svg" },
      { name: "Node.js", logo: "/images/node.svg" },
      { name: "Vite", logo: "/images/vite.svg" },
      { name: "CSS3", logo: "/images/css.svg" },
    ],
  },
  {
    id: "lel-technologies",
    title: "Lel Technologies eCommerce Project",
    industry: "Computers & Accessories",
    industryIcon: "devices",
    shortDescription:
      "A custom e-commerce platform for Lel Technologies Ltd, a computers and accessories retailer in Nairobi, Kenya. The platform enables customers to browse products, place orders, and choose between delivery and store pickup, with payments handled through M-Pesa Paybill. It also features a secure administration dashboard for managing products, categories, orders, payments, and delivery rates.",
    video: "/images/lel-technologies-proj-long.mp4",
    duration: "3 Weeks",
    launched: "November 2026",
    laptopImage: "/images/lel-technologies-laptop.webp",
    projectOverview:
      "The goal of this project was to develop a modern, scalable e-commerce platform that would establish Lel Technologies' online presence and streamline its product sales and order management processes. The platform provides customers with an intuitive shopping experience, allowing them to explore a product catalogue covering computers, laptops, printers, networking equipment, software, and accessories, and complete purchases through a structured checkout process. The application includes flexible fulfilment options, supporting both delivery and in-store pickup, with delivery charges calculated according to configured delivery zones and product requirements. Customers can place orders and make payments through M-Pesa Paybill, while staff manage payment records and order processing through a secure administrative dashboard. The administration system provides centralized management of products, categories, inventory-related settings, orders, payments, and delivery rates. The platform also incorporates automated email notifications for new orders and customer payment receipts, alongside SEO features to improve product discoverability and online visibility.",
    features: [
      "Product Browsing & Filtering",
      "Cart & Checkout",
      "Admin User Authentication",
      "Admin Store Management",
      "Automated Email Notifications",
      "Order Tracking",
      "Invoices & Receipts",
    ],
    challenges: [
      {
        heading: "Building a Complete E-commerce Workflow",
        description:
          "Developing an online store involved more than displaying products and accepting orders. The system needed to coordinate product discovery, shopping cart management, checkout, order creation, fulfilment options, payment recording, and order status updates while maintaining consistency across the entire purchasing process.",
      },
      {
        heading: "Maintaining Accurate Pricing & Delivery Calculations",
        description:
          "The platform needed to accommodate different delivery zones, standard delivery charges, and additional fees for bulky products. Ensuring that customers received accurate order totals while preventing client-side price manipulation required careful handling of pricing and checkout calculations.",
      },
      {
        heading: "Handling M-Pesa Payments & Order Reconciliation",
        description:
          "The store required M-Pesa Paybill as its payment method, but automated payment integration through Daraja API and Jenga API was delayed & is still awaiting approval. This meant the application needed a reliable way to accommodate manual payment verification and recording while keeping order and payment statuses consistent.",
      },
    ],
    solutions: [
      {
        heading: "Integrated E-commerce Architecture",
        description:
          "I developed an integrated shopping workflow covering product browsing, product details, cart management, checkout, order creation, and fulfilment. Cart data is maintained using validated and versioned local storage, while checkout totals and delivery charges are calculated and validated on the server to ensure consistency and reliability.",
      },
      {
        heading: "Configurable Delivery & Server-Side Pricing",
        description:
          "I implemented configurable delivery zones with independently managed standard and bulky-item delivery rates. The administration dashboard allows staff to update these charges without modifying application code, while server-side calculations ensure that order totals are based on trusted product prices and delivery configurations.",
      },
      {
        heading: "Structured Manual M-Pesa Payment Management",
        description:
          "I implemented a manual M-Pesa Paybill payment workflow supported by administrative payment recording as a meanwhile alternative to Daraja & Jenga. Staff can verify customer payments and update the corresponding order records through the dashboard. The system also supports payment receipts for customers, providing a structured process for tracking transactions without relying on an automated payment gateway integration.",
      },
    ],
    mobileImage: "/images/lel-technologies-mobile.webp",
    tabletImage: "/images/lel-technologies-tablet.webp",
    impact: [
      "The project delivered a fully functional online store for Lel Technologies, extending its product catalogue and sales operations into the digital space. Customers can now browse products, place orders, select delivery or store pickup, and pay through M-Pesa Paybill. On the operational side, the centralized administration dashboard simplifies product management, order processing, payment recording, and delivery configuration. Automated email notifications also improve communication between the business and its customers. Overall, the platform provides Lel Technologies with a structured digital sales channel and a scalable foundation for expanding its e-commerce operations.",
    ],
    techStackDescription:
      "The platform is built using Next.js 16 with the App Router, React 19, and TypeScript 5, providing a modern foundation for a performant and maintainable e-commerce application. Next.js handles the application development and build workflow, with Turbopack supporting development. CSS Modules provide component-scoped styling without relying on an external CSS framework. Supabase powers the backend infrastructure, providing PostgreSQL database services, authentication, and file storage for product images. Resend is used through its REST API to handle transactional email notifications, including new-order alerts and customer payment receipts. The application is deployed on Vercel, while M-Pesa Paybill supports customer payments through a manually verified and recorded administrative workflow.",
    techStack: [
      { name: "Next.js", logo: "/images/nextjs.svg" },
      { name: "TypeScript", logo: "/images/typescript.svg" },
      { name: "CSS Modules", logo: "/images/css.svg" },
      { name: "PostgreSQL", logo: "/images/postgre_SQL.svg" },
    ],
  },
  {
    id: "janic-health",
    title: "Janic Health Supplements eCommerce Project",
    industry: "Health & Wellness",
    industryIcon: "relax",
    shortDescription:
      "A custom e-commerce platform for Janic Health Supplements, a Kenyan natural wellness and supplements brand, replacing its previous WordPress website. The platform provides a database-driven product catalogue, online shopping and checkout, M-Pesa payment handling, and a secure administration portal for managing products, categories, orders, and customer payments.",
    video: "/images/janic-health-proj-long.mp4",
    duration: "1 Month",
    launched: "August 2026",
    laptopImage: "/images/janic-health-laptop.webp",
    projectOverview:
      "This project was undertaken with the aim of replacing Janic Health Supplements' existing WordPress website with a modern, scalable, and fully customized e-commerce platform tailored to the business's product sales and operational requirements. The platform provides customers with a seamless shopping experience, featuring a dynamic product catalogue, category filtering, search, sorting, pagination, persistent shopping carts, and checkout with delivery or shop pickup options. It also incorporates product-specific SEO, order confirmation, and email notifications to support the customer purchasing journey. A dedicated administration portal enables authorized staff to manage products, categories, product images, orders, and customer payments without requiring code changes or redeployment. The system also incorporates configurable order fulfilment workflows, delivery management, and M-Pesa payment handling, with an automated Daraja STK Push integration developed for activation following Safaricom's Go Live approval. I independently designed and developed the platform as a custom solution, covering application architecture, frontend and backend implementation, database design, security, payment integration, and deployment.",
    features: [
      "Product Browsing & Filtering",
      "Cart & Checkout",
      "Admin User Authentication",
      "Admin Store Management",
      "Automated Email Notifications",
      "Order Tracking",
      "Invoices & Receipts",
    ],
    challenges: [
      {
        heading: "Transitioning from WordPress to a Custom E-commerce Platform",
        description:
          "Replacing the existing WordPress website required developing a solution that could support the business's e-commerce operations without depending on conventional CMS plugins and third-party extensions. The new platform needed to provide greater control over functionality, content management, product data, and future customization while maintaining a straightforward administration experience.",
      },
      {
        heading: "Integrating M-Pesa Payments",
        description:
          "Implementing a reliable M-Pesa payment workflow presented an integration challenge, particularly because automated Daraja payments required Safaricom's production approval. The platform needed to support the business's existing Till Number payment process while providing an architecture that could accommodate automated payment processing once approval was granted.",
      },
      {
        heading: "Keeping the Storefront Updated After Administrative Changes",
        description:
          "Product and category updates made through the administration portal needed to appear on the public storefront without requiring a new deployment. Since the application uses server-side caching for performance, changes also needed to trigger appropriate cache revalidation to prevent customers from seeing outdated catalogue information.",
      },
    ],
    solutions: [
      {
        heading: "Custom Next.js E-commerce Architecture",
        description:
          "I developed a custom application using Next.js, replacing the previous WordPress implementation with a purpose-built e-commerce solution. The application separates public storefront functionality from administrative operations while providing dedicated interfaces and workflows for customers and staff. This approach provides greater flexibility, control over business logic, and room for future expansion.",
      },
      {
        heading: "Flexible M-Pesa Payment Architecture",
        description:
          "I implemented a manual M-Pesa Till Number payment workflow to support transactions while Safaricom's production approval was pending. Customers receive payment instructions after checkout, and administrators verify and record payments through the dashboard. I also developed the Daraja STK Push integration, with a configurable manual-payment mode that keeps automated processing disabled until the required Go Live approval is granted.",
      },
      {
        heading: "Automated Cache Revalidation & Catalogue Updates",
        description:
          "I implemented a cache revalidation mechanism that refreshes relevant storefront pages whenever administrators make product or category changes. This ensures that published updates become visible to customers without requiring application redeployment. Periodic revalidation also provides a fallback mechanism for keeping frequently accessed pages up to date while retaining the performance benefits of Next.js caching.",
      },
    ],
    mobileImage: "/images/janic-health.webp",
    tabletImage: "/images/janic-health.webp",
    impact: [
      "The project delivered a fully customized e-commerce platform for Janic Health Supplements, replacing its previous WordPress website with a more flexible and integrated digital sales solution. The business now has a centralized administration portal for managing its product catalogue, categories, customer orders, and payments, while customers can conveniently browse products and place orders online. The platform also establishes a foundation for automated M-Pesa payments through the implemented Daraja integration, which is awaiting Safaricom's production approval. Overall, the solution improves control over the business's online sales operations and provides room for future enhancements as the brand grows.",
    ],
    techStackDescription:
      "The platform is built using Next.js 16 with the App Router, React 19, and TypeScript, providing a modern, type-safe foundation for a scalable e-commerce application. CSS Modules and shared global styles are used for modular, maintainable interface styling. Supabase provides the backend infrastructure through PostgreSQL database services, authentication, and file storage, with Row Level Security enforcing data access policies. Resend handles transactional emails, including order notifications and customer payment instructions. M-Pesa Daraja API provides the integration for STK Push payments, currently awaiting production activation, with an architecture designed to accommodate alternative providers such as IntaSend. The application is deployed on Vercel, with the custom domain managed through Truehost.",
    techStack: [
      { name: "Next.js", logo: "/images/nextjs.svg" },
      { name: "TypeScript", logo: "/images/typescript.svg" },
      { name: "CSS Modules", logo: "/images/css.svg" },
      { name: "PostgreSQL", logo: "/images/postgre_SQL.svg" },
    ],
  },
];

const populateCaseStudyPage = (projectId) => {
  const project = projectData.find((item) => item.id === projectId);
  if (project) {
    document.getElementById("page_title").innerText =
      "Case Study " + "| " + project.title;
    document.getElementById("case_study_industry").textContent =
      project.industry;
    document.getElementById("case_study_title").textContent = project.title;
    document.getElementById("case_study_short_description").textContent =
      project.shortDescription;
    document.getElementById("case_study_video").src = project.video;

    document.getElementById("material_symbol").textContent =
      project.industryIcon;
    document.getElementById("case_industry").textContent = project.industry;
    document.getElementById("case_study_duration").textContent =
      project.duration;
    document.getElementById("case_study_launched").textContent =
      project.launched;

    // Handle laptop media section (video or image)
    const mediaContainer = document.getElementById("laptop_media_container");
    mediaContainer.innerHTML = ""; // Clear existing content

    if (project.hasVideoDisplay) {
      // Create video element
      const videoElement = document.createElement("video");
      videoElement.src = project.laptopImage;
      videoElement.autoplay = true;
      videoElement.loop = true;
      videoElement.muted = true;
      videoElement.classList.add("case-study-media");
      mediaContainer.appendChild(videoElement);
    } else {
      // Create image element
      const imgElement = document.createElement("img");
      imgElement.src = project.laptopImage;
      imgElement.alt = project.title + " screenshot";
      imgElement.classList.add("case-study-media");
      mediaContainer.appendChild(imgElement);
    }

    document.getElementById("project_overview").textContent =
      project.projectOverview;

    const featuresList = document.getElementById("key_features");
    featuresList.innerHTML = "";
    project.features.forEach((feature) => {
      const listItem = document.createElement("li");
      listItem.innerHTML = "<i class='bx bx-list-check'></i>" + feature;
      featuresList.appendChild(listItem);
    });

    const challengesSection = document.getElementById("challenges_section");
    challengesSection.innerHTML = "";
    project.challenges.forEach((challenge) => {
      const challengeDiv = document.createElement("div");
      challengeDiv.classList = "challenge-text";
      challengeDiv.innerHTML = `<h3>${challenge.heading}</h3><p>${challenge.description}</p>`;
      challengesSection.appendChild(challengeDiv);
    });

    document.getElementById("mobile_image").src = project.mobileImage;

    const solutionsSection = document.getElementById("solutions_section");
    solutionsSection.innerHTML = "";
    project.solutions.forEach((solution) => {
      const solutionDiv = document.createElement("div");
      solutionDiv.classList = "solution-text";
      solutionDiv.innerHTML = `<h3>${solution.heading}</h3><p>${solution.description}</p>`;
      solutionsSection.appendChild(solutionDiv);
    });

    document.getElementById("tablet_image").src = project.tabletImage;

    const impactSection = document.getElementById("impact_section");
    impactSection.innerHTML = `<p>${project.impact.join("</p><p>")}</p>`;

    document.getElementById("tech_stack_description").textContent =
      project.techStackDescription;
    const techStackCards = document.getElementById("tech_stack_section");
    techStackCards.innerHTML = "";
    project.techStack.forEach((tech) => {
      const techCard = document.createElement("div");
      techCard.classList.add("tech-stack-card");
      techCard.innerHTML = `<div class="tech-image"><img src="${tech.logo}" alt="${tech.name}"></div><div class="tech-text"><h4>${tech.name}</h4></div>`;
      techStackCards.appendChild(techCard);
    });
  } else {
    console.error("Project not found!");
  }
};

const handleCaseStudyPage = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get("id");
  populateCaseStudyPage(projectId);
};

document.addEventListener("DOMContentLoaded", handleCaseStudyPage);
