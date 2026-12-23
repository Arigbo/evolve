export const courseData = {
  "computer-appreciation": {
    id: "computer-appreciation",
    title: "Computer Appreciation",
    overview: "Computer Appreciation Course Overview",
    intro: {
      title: "What is Computer Appreciation?",
      description:
        "Computer Appreciation introduces you to the world of computers, their history, basic concepts, and practical uses in everyday life. You'll learn about hardware, software, and how computers help us work, learn, and communicate.",
    },
    why: {
      title: "Why Learn Computer Appreciation?",
      description:
        "Understanding computers is essential in today's digital world. This course gives you the foundational knowledge to use computers confidently, whether for school, work, or personal projects.",
    },
    tools: {
      title: "Tools and Skills You'll Gain",
      description:
        "You'll get hands-on experience with word processors, spreadsheets, and presentation software. You'll also learn about safe internet use, basic troubleshooting, and ethical computer practices. Our course provides a step-by-step roadmap to help you become comfortable with computers and digital tools, preparing you for further studies or the workplace.",
    },
    subjects: {
      "Introduction to Computers": {
        details:
          "Learn the basics of what computers are, their history, and their impact on society. Understand the difference between hardware and software.",
        outcome:
          "Say what a computer does, name the main types and switch one on and off safely.",
        project:
          "Write a short essay on the evolution of computers and their importance in modern life.",
        topics: [
          { topic: "Definition of a Computer" },
          { topic: "Types of Computers" },
          { topic: "Computer Applications in Daily Life" },
          { topic: "History and Generations of Computers" },
          { topic: "Basic Computer Operations" },
        ],
      },
      "Computer Hardware": {
        details:
          "Explore the physical components of a computer system, including input, output, processing, and storage devices.",
        outcome:
          "Point to each part of a computer and explain its job.",
        project:
          "Create a labeled diagram of a computer system and its main hardware components.",
        topics: [
          { topic: "Input Devices" },
          { topic: "Output Devices" },
          { topic: "Central Processing Unit (CPU)" },
          { topic: "Memory and Storage Devices" },
          { topic: "Peripheral Devices" },
        ],
      },
      "Computer Software": {
        details:
          "Understand the difference between system software and application software, and learn about operating systems and common applications.",
        outcome:
          "Tell an operating system from an app, and install or remove a program.",
        project:
          "List and describe five software applications you use in daily life.",
        topics: [
          { topic: "System Software vs Application Software" },
          { topic: "Operating Systems" },
          { topic: "Popular Application Software" },
          { topic: "Installing and Uninstalling Software" },
        ],
      },
      "Introduction to the Internet": {
        details:
          "Learn what the Internet is, how it works, and how to use web browsers and search engines safely and effectively.",
        outcome:
          "Search the web, open the right site and send a clear email.",
        project:
          "Research and present on the history of the Internet and its impact on communication.",
        topics: [
          { topic: "What is the Internet?" },
          { topic: "Web Browsers and Search Engines" },
          { topic: "Email and Online Communication" },
          { topic: "Basic Internet Safety" },
        ],
      },
      "Computer Ethics and Safety": {
        details:
          "Keep your accounts and personal information safe, recognise scams and fake media, and behave responsibly online.",
        outcome:
          "Protect your accounts, spot a scam and treat other people's work fairly.",
        project:
          "Create a poster or infographic about safe and ethical computer practices.",
        topics: [
          { topic: "Protecting Personal Information" },
          { topic: "Passkeys and Two-Factor Authentication" },
          { topic: "Spotting AI Scams and Fake Media" },
          { topic: "Cyberbullying and Online Safety" },
          { topic: "Digital Citizenship" },
          { topic: "Copyright and Plagiarism" },
        ],
      },
      "Word Processing Basics": {
        details:
          "Get hands-on experience with word processing software to create, edit, and format documents.",
        outcome:
          "Write, format and save a letter someone else can open.",
        project:
          "Create a formatted letter using a word processor.",
        topics: [
          { topic: "Introduction to Word Processors" },
          { topic: "Creating and Saving Documents" },
          { topic: "Formatting Text and Paragraphs" },
          { topic: "Inserting Images and Tables" },
        ],
      },
      "Spreadsheets and Data": {
        details:
          "Learn how to use spreadsheet software for organizing, analyzing, and presenting data.",
        outcome:
          "Keep a budget that adds itself up and show it as a chart.",
        project:
          "Design a simple budget spreadsheet and use formulas to calculate totals.",
        topics: [
          { topic: "Spreadsheet Basics" },
          { topic: "Entering and Formatting Data" },
          { topic: "Simple Formulas and Functions" },
          { topic: "Creating Charts and Graphs" },
        ],
      },
      "Presentations": {
        details:
          "Discover how to create engaging presentations using presentation software.",
        outcome:
          "Build and give a short, readable presentation.",
        project:
          "Prepare a short presentation about your favorite technology topic.",
        topics: [
          { topic: "Introduction to Presentation Software" },
          { topic: "Creating Slides" },
          { topic: "Adding Text, Images, and Media" },
          { topic: "Design and Layout Tips" },
        ],
      },
      "Basic Troubleshooting": {
        details:
          "Learn simple troubleshooting steps for common computer problems.",
        outcome:
          "Fix common problems calmly and know when to stop.",
        project:
          "Write a troubleshooting guide for a common computer issue (e.g., printer not working).",
        topics: [
          { topic: "Identifying Common Problems" },
          { topic: "Basic Maintenance Tips" },
          { topic: "When to Seek Help" },
        ],
      },
      "Emerging Technologies": {
        details:
          "See what the cloud, connected devices and artificial intelligence are, and where you already meet them.",
        outcome:
          "Explain the cloud, connected devices and AI to a friend.",
        project:
          "Research and present on an emerging technology and its potential impact.",
        topics: [
          { topic: "Cloud Computing Basics" },
          { topic: "Internet of Things (IoT)" },
          { topic: "Introduction to Artificial Intelligence" },
        ],
      },
    },
  },
  cybersecurity: {
    id: "cybersecurity",
    title: "Cybersecurity",
    overview: "Cybersecurity Course Overview",
    intro: {
      title: "What is Cybersecurity?",
      description: (
        <p className="intro-description">
          <strong>Cybersecurity</strong> is the practice of protecting systems,
          networks, and data from digital attacks. It involves implementing
          technologies, processes, and controls to defend against unauthorized
          access, data breaches, and other cyber threats. Cybersecurity
          professionals work to ensure the confidentiality, integrity, and
          availability of information in an increasingly connected world.
        </p>
      ),
    },
    why: {
      title: "Why is Cybersecurity Important?",
      description: (
        <p className="intro-description mb-4">
          In today&apos;s digital age, cyber threats are constantly evolving and can
          have serious consequences for individuals, businesses, and
          governments. Effective cybersecurity protects sensitive data,
          maintains trust, and ensures the smooth operation of critical
          infrastructure.
        </p>
      ),
      description2: (
        <p className="intro-description mb-4">
          Cybersecurity is not just about technology—it&apos;s also about people and
          processes. Understanding how to identify risks, respond to incidents,
          and comply with regulations is essential for anyone pursuing a career
          in this field.
        </p>
      ),
    },
    tools: {
      title: "Essential Tools for Cybersecurity Professionals",
      description: (
        <p className="intro-description mb-4">
          Cybersecurity experts use a variety of tools, including network
          scanners, vulnerability assessment tools, firewalls, SIEM platforms,
          and encryption utilities. Familiarity with operating systems,
          scripting languages, and cloud security solutions is also important.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a structured <strong>roadmap</strong> to help you
          build the skills needed to protect digital assets and respond to cyber
          threats. You&apos;ll work on real-world projects and gain hands-on
          experience with industry-standard tools.
        </p>
      ),
    },
    subjects: {
      "Introduction to Cybersecurity": {
        details:
          "Gain a foundational understanding of cybersecurity, including its importance, key concepts, and the evolving threat landscape. Learn about the CIA triad and basic security terminology.",
        outcome:
          "Describe a threat, a weakness and a risk in the right words.",
        project:
          "Write a report summarizing a recent cybersecurity incident, identifying the attack vector, impact, and lessons learned.",
        topics: [
          { topic: "What is Cybersecurity?" },
          { topic: "Security Terminology" },
          { topic: "The CIA Triad (Confidentiality, Integrity, Availability)" },
          { topic: "Types of Threats and Attacks" },
          { topic: "Overview of Cybersecurity Careers" },
        ],
      },
      "Network Security Fundamentals": {
        details:
          "Understand how networks operate and the security measures used to protect them. Learn about firewalls, VPNs, network protocols, and common network attacks.",
        outcome:
          "Draw a small network and show where an attacker would be stopped.",
        project:
          "Design a secure network diagram for a small business, including firewalls, DMZ, and VPN access.",
        topics: [
          { topic: "Network Basics (LAN, WAN, Protocols)" },
          { topic: "Common Network Attacks (DDoS, MITM)" },
          { topic: "Firewalls and Intrusion Detection Systems" },
          { topic: "Virtual Private Networks (VPNs)" },
          { topic: "Network Segmentation" },
        ],
      },
      "Cryptography Basics": {
        details:
          "Understand the principles of cryptography, including encryption, hashing, and digital signatures. Learn how cryptography is used to secure data in transit and at rest.",
        outcome:
          "Choose between hashing, encrypting and signing for a given job.",
        project:
          "Encrypt and decrypt sample messages using symmetric and asymmetric algorithms with open-source tools.",
        topics: [
          { topic: "Symmetric vs. Asymmetric Encryption" },
          { topic: "Hash Functions and Integrity" },
          { topic: "Digital Signatures" },
          { topic: "Public Key Infrastructure (PKI)" },
          { topic: "SSL/TLS and HTTPS" },
        ],
      },
      "Operating System Security": {
        details:
          "Explore how to secure Windows, Linux, and macOS systems. Learn about user permissions, patch management, and hardening techniques.",
        outcome:
          "Harden a computer and read what its logs are telling you.",
        project:
          "Harden a virtual machine by disabling unnecessary services, setting strong permissions, and applying security updates.",
        topics: [
          { topic: "User Accounts and Permissions" },
          { topic: "Patch and Update Management" },
          { topic: "Malware and Antivirus Tools" },
          { topic: "System Hardening Best Practices" },
          { topic: "Logging and Monitoring" },
        ],
      },
      "Application Security": {
        details:
          "Learn how to identify and mitigate vulnerabilities in software applications. Topics include secure coding, OWASP Top 10, and web application firewalls.",
        outcome:
          "Find the common flaws in a web app and say how to fix them.",
        project:
          "Perform a basic security assessment of a demo web application and document the vulnerabilities found.",
        topics: [
          { topic: "Secure Coding Principles" },
          { topic: "OWASP Top 10 Vulnerabilities" },
          { topic: "Input Validation and Output Encoding" },
          { topic: "Authentication and Authorization" },
          { topic: "Passkeys and Phishing-Resistant Login" },
          { topic: "Web Application Firewalls (WAF)" },
        ],
      },
      "Ethical Hacking & Penetration Testing": {
        details:
          "Get hands-on with ethical hacking tools and techniques. Learn about penetration testing methodologies and responsible disclosure.",
        outcome:
          "Test a system you have permission to test, and report it well.",
        project:
          "Conduct a basic penetration test on a test environment and report the findings.",
        topics: [
          { topic: "Ethical Hacking Principles" },
          { topic: "Penetration Testing Phases" },
          { topic: "Reconnaissance and Scanning" },
          { topic: "Exploitation and Post-Exploitation" },
          { topic: "Reporting and Remediation" },
        ],
      },
      "Incident Response & Forensics": {
        details:
          "Learn how to detect, respond to, and recover from security incidents. Introduction to digital forensics and evidence handling.",
        outcome:
          "Act in the right order when something goes wrong, and keep the evidence.",
        project:
          "Create an incident response plan for a simulated ransomware attack and outline forensic steps.",
        topics: [
          { topic: "Incident Response Lifecycle" },
          { topic: "Detection and Analysis" },
          { topic: "Containment, Eradication, Recovery" },
          { topic: "Digital Forensics Basics" },
          { topic: "Evidence Collection and Preservation" },
        ],
      },
      "Security Policies & Compliance": {
        details:
          "Explore the importance of security policies, standards, and regulatory compliance (GDPR, HIPAA, etc.). Learn how to create and enforce security policies.",
        outcome:
          "Rank risks and turn them into rules people can follow.",
        project:
          "Draft a security policy for employee device usage and explain how it aligns with compliance requirements.",
        topics: [
          { topic: "Risk Assessment and Management" },
          { topic: "Security Policy Development" },
          { topic: "Regulatory Frameworks (GDPR, HIPAA, PCI DSS)" },
          { topic: "Security Awareness Training" },
          { topic: "Auditing and Compliance Tools" },
        ],
      },
      "AI & Modern Threats": {
        details:
          "The attacks and defences that have changed most in recent years: AI systems, passkeys, zero trust, the software supply chain and deepfake fraud.",
        outcome:
          "Review a modern system, including its AI, and name the controls it needs first.",
        project:
          "Write a one-page risk review of an AI chatbot for a bank: what it can reach, whose text it reads, what it may do, and the five controls you would add first.",
        topics: [
          { topic: "Zero Trust" },
          { topic: "Software Supply Chain Attacks" },
          { topic: "Prompt Injection and LLM Risks" },
          { topic: "Securing AI Agents" },
          { topic: "Deepfakes and AI-Powered Fraud" },
        ],
      },
    },
  },
  frontend: {
    id: "frontend",
    title: "Frontend Web Development",
    overview: "Frontend Web Development Course Overview",
    intro: {
      title: "What is Frontend Web Development?",
      description: (
        <p className="intro-description">
          <strong>Frontend development</strong> is the practice of building the
          visual and interactive parts of a website that users see and interact
          with directly. It involves using languages and frameworks like HTML,
          CSS, and JavaScript to create everything from the page layout and
          design to animations and functionality. The goal is to deliver a
          smooth, responsive, and visually appealing user experience.
        </p>
      ),
    },
    why: {
      title: "What is Frontend vs. Backend Development?",
      description: (
        <p className="intro-description mb-4">
          <strong>Frontend</strong> development is all about the{" "}
          <strong>client-side</strong> of a web application. It&apos;s the part the
          user can see and interact with in their web browser. This includes
          everything from the layout and fonts to buttons, forms, and
          animations. Frontend developers work with languages like HTML, CSS,
          and JavaScript to bring designs to life and ensure a seamless user
          experience.
        </p>
      ),
      description2: (
        <p className="intro-description mb-4">
          <strong>Backend</strong> development, on the other hand, is the{" "}
          <strong>server-side</strong>{" "}
          of a web application. It&apos;s the logic and functionality that happens
          behind the scenes. This includes databases, APIs, server scripts, and
          the business logic that makes the application work. While users don&apos;t
          see the backend directly, it is essential for storing data, processing
          requests, and authenticating users.
        </p>
      ),
    },
    tools: {
      title: "Essential Tools for Frontend Developers",
      description: (
        <p className="intro-description mb-4">
          To build modern web applications, frontend developers use a variety of
          tools. The core tools include a <strong>code editor</strong> like
          Visual Studio Code, a <strong>version control system</strong> like Git
          for tracking changes, and a <strong>package manager</strong> such as
          npm or Yarn for managing project dependencies. You will also use the{" "}
          <strong>browser&apos;s developer tools</strong> for debugging and a{" "}
          <strong>build tool</strong> like Webpack or Vite for bundling your
          code.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a structured <strong>roadmap</strong> designed to
          take you from a complete beginner to a confident developer. You&apos;ll
          learn the core skills needed to build modern web applications and
          create a portfolio of real projects along the way.
        </p>
      ),
    },
     subjects: {
      "Internet & the Web": {
        details:
          "This module demystifies how the internet works, from browsers to servers. You will learn about key concepts like DNS, HTTP/HTTPS, and how client-side applications communicate with the backend.",
        outcome:
          "Follow a page from the address bar to the screen.",
        project:
          "Write a simple report explaining the journey of a webpage from a user clicking a link to it appearing on their screen, detailing each step and technology involved.",
        topics: [
          { id: "t1", topic: "How the Internet Works (Clients, Servers)" },
          { id: "t5", topic: "Understanding URLs and Resources" },
          { id: "t3", topic: "Domain Name System (DNS)" },
          { id: "t2", topic: "HTTP/HTTPS Protocols" },
          { id: "t8", topic: "Anatomy of a Request-Response Cycle" },
          { id: "t4", topic: "Web Browsers and Rendering Engines" },
          { id: "t6", topic: "Introduction to Frontend vs. Backend" },
          { id: "t7", topic: "Cookies and Session Storage" },
        ],
      },
      "HTML Fundamentals": {
        details:
          "Master the foundational language of the web. This section covers semantic HTML5 for structuring content, accessibility standards, and modern best practices for building robust and well-organized web pages.",
        outcome:
          "Write a page that makes sense before any styling.",
        project:
          "Build a multi-page portfolio website using only semantic HTML5. The site must include a home page, about page, and projects page, and must pass an accessibility checker.",
        topics: [
          { id: "t9", topic: "Introduction to HTML and the Web" },
          { id: "t14", topic: "Structuring Content with Headings, Paragraphs, and Lists" },
          { id: "t10", topic: "Semantic HTML5 Tags" },
          { id: "t13", topic: "Image and Multimedia Elements" },
          { id: "t15", topic: "Working with Tables" },
          { id: "t11", topic: "HTML Forms and Inputs" },
          { id: "t12", topic: "Accessibility (ARIA roles and attributes)" },
          { id: "t17", topic: "Best Practices for Clean and Maintainable HTML" },
        ],
      },
      "CSS Fundamentals": {
        details:
          "Dive into the language of web styling. This module covers modern CSS3 for creating visually stunning interfaces. You will learn about the box model, responsive design with media queries, and advanced layout techniques using Flexbox and CSS Grid.",
        outcome:
          "Turn a design into a layout that works on a phone and a laptop.",
        project:
          "Take a basic HTML page and style it to match a provided design mockup. You will create a fully responsive layout and implement custom fonts and animations using CSS.",
        topics: [
          { id: "t18", topic: "CSS Syntax and Selectors" },
          { id: "t19", topic: "The Box Model, Sizing, and Spacing" },
          { id: "t20", topic: "Working with Colors and Backgrounds" },
          { id: "t21", topic: "Typography and Fonts" },
          { id: "t22", topic: "Flexbox for One-Dimensional Layouts" },
          { id: "t23", topic: "CSS Grid for Two-Dimensional Layouts" },
          { id: "t24", topic: "Responsive Design with Media Queries" },
          { id: "t25", topic: "CSS Animations and Transitions" },
          { id: "t26", topic: "Introduction to Preprocessors (Sass/Less)" },
        ],
      },
      "Git & GitHub": {
        details:
          "Understand the essential tools for professional software development. This module introduces you to Git for version control and GitHub for collaborative development. You will learn how to create repositories, make commits, handle branches, and work in a team.",
        outcome:
          "Save your work in steps, undo mistakes and share code.",
        project:
          "Collaborate with peers on a small web project, managing all code changes using Git commands and submitting pull requests on GitHub.",
        topics: [
          { id: "t57", topic: "Git Basics (add, commit, push)" },
          { id: "t63", topic: "Using `.gitignore`" },
          { id: "t59", topic: "Working with Remote Repositories" },
          { id: "t58", topic: "Branching and Merging" },
          { id: "t60", topic: "Handling Merge Conflicts" },
          { id: "t61", topic: "Understanding Pull Requests" },
          { id: "t62", topic: "Collaborative Workflows" },
        ],
      },
      "JavaScript & DOM": {
        details:
          "Dive into the core logic of web applications. This module focuses on modern JavaScript (ES6+), teaching you how to manipulate the Document Object Model (DOM) to create interactive and dynamic user experiences. You will also learn about event handling and asynchronous operations.",
        outcome:
          "Make a page respond to what people do.",
        project:
          "Create a fully functional to-do list application that allows users to add, remove, and mark tasks as complete, all without reloading the page.",
        topics: [
          { id: "t27", topic: "Variables, Data Types, and Operators" },
          { id: "t28", topic: "Control Flow and Logic" },
          { id: "t29", topic: "Functions and Scopes" },
          { id: "t30", topic: "Arrays and Objects" },
          { id: "t31", topic: "DOM Manipulation and Traversal" },
          { id: "t32", topic: "Event Handling and Listeners" },
          { id: "t34", topic: "Error Handling with Try/Catch" },
          { id: "t16", topic: "Introduction to Web Components" },
          { id: "t33", topic: "Introduction to Asynchronous JavaScript" },
        ],
      },
      "APIs & Asynchronous Data": {
        details:
          "Connect your frontend applications to backend services. This part of the course teaches you how to fetch data from RESTful APIs using the Fetch API and `async/await`. You will also learn to handle data and display it dynamically in your application.",
        outcome:
          "Load live data and cope when it fails.",
        project:
          "Create a weather application that fetches and displays current weather data for a user-entered city using a public weather API.",
        topics: [
          { id: "t43", topic: "Introduction to APIs and RESTful Principles" },
          { id: "t44", topic: "Using the Fetch API for Data Requests" },
          { id: "t45", topic: "Asynchronous JavaScript with `async`/`await`" },
          { id: "t46", topic: "Handling JSON Data and Response Objects" },
          { id: "t47", topic: "Error Handling for API Calls" },
          { id: "t48", topic: "Understanding CORS (Cross-Origin Resource Sharing)" },
        ],
      },
      "Modern Frameworks (React)": {
        details:
          "Build scalable and complex single-page applications using the React library. You will learn about component-based architecture, state management with hooks (useState, useEffect), and efficient data flow to create reusable UI components.",
        outcome:
          "Build an app from components that share data cleanly.",
        project:
          "Develop a simple e-commerce product gallery with a shopping cart. The application should use React components and manage state with hooks.",
        topics: [
          { id: "t35", topic: "Introduction to React and JSX" },
          { id: "t36", topic: "Component-Based Architecture" },
          { id: "t37", topic: "State and Props" },
          { id: "t39", topic: "Conditional Rendering and Lists" },
          { id: "t38", topic: "React Hooks (useState, useEffect, useContext)" },
          { id: "t40", topic: "Handling Forms in React" },
          { id: "t42", topic: "React Router for Navigation" },
          { id: "t41", topic: "Working with Third-Party Libraries" },
        ],
      },
      "Modern Frontend Tools": {
        details:
          "The tools you will meet in most frontend teams today: TypeScript, Next.js, Tailwind CSS, automated tests and AI coding assistants.",
        outcome:
          "Work the way teams do now, with types, tests and a framework.",
        project:
          "Move your React project to TypeScript, write three browser tests for its most important jobs, and rebuild one page in Next.js.",
        topics: [
          { topic: "TypeScript for React" },
          { topic: "Tailwind CSS" },
          { topic: "Testing with Vitest and Playwright" },
          { topic: "Next.js and Server Components" },
          { topic: "Coding with AI Assistants" },
        ],
      },
      "Performance & Deployment": {
        details:
          "Learn to optimize your code for speed and efficiency. This section covers techniques for reducing page load times, lazy loading, and code splitting. You will also learn how to deploy your projects to platforms like Vercel and Netlify.",
        outcome:
          "Put a fast site online under your own domain.",
        project:
          "Optimize a sample website by compressing images, lazy-loading content, and deploying it to a free hosting service to achieve a high PageSpeed Insights score.",
        topics: [
          { id: "t49", topic: "Web Performance Metrics" },
          { id: "t53", topic: "Web Vitals and Lighthouse Audits" },
          { id: "t51", topic: "Image and Asset Optimization" },
          { id: "t50", topic: "Code Splitting and Lazy Loading" },
          { id: "t52", topic: "Minification and Bundling" },
          { id: "t55", topic: "Deployment with Vercel and Netlify" },
          { id: "t54", topic: "Domain Name Systems (DNS) and Hosting" },
          { id: "t56", topic: "Content Delivery Networks (CDNs)" },
        ],
      },
    }
  },
  backend: {
    id: "backend",
    title: "Backend Web Development",
    overview: "Backend Web Development Course Overview",
    intro: {
      title: "What is Backend Web Development?",
      description: (
        <p className="intro-description">
          <strong>Backend development</strong> is the practice of building the
          server-side logic and infrastructure that power web and mobile
          applications. It involves working with languages and frameworks such
          as Node.js, Express, Python, or Java, and managing databases like
          MongoDB, PostgreSQL, or MySQL. Backend developers handle
          authentication, data storage, APIs, and business logic, ensuring that
          applications are secure, scalable, and efficient for users and
          clients.
        </p>
      ),
    },
    why: {
      title: "Why Learn Backend Web Development?",
      description: (
        <p className="intro-description">
          Backend skills are crucial for building scalable, secure, and
          efficient web applications. This course prepares you for backend
          developer roles and full-stack development.
        </p>
      ),
    },
    tools: {
      title: "Tools and Skills You'll Gain",
      description: (
        <p className="intro-description mb-4">
          Backend developers rely on a variety of tools to build robust systems.
          Key tools include a <strong>code editor</strong> like Visual Studio
          Code, a <strong>version control system</strong> such as Git for
          tracking changes, and a <strong>package manager</strong> like npm or
          Yarn for managing dependencies. You&apos;ll also use{" "}
          <strong>API testing tools</strong> (Postman, Insomnia),{" "}
          <strong>database clients</strong> for managing data, and{" "}
          <strong>deployment platforms</strong> (Vercel, Heroku, or cloud
          services) to launch your applications.
        </p>
      ),
      description2: (
        <p className="intro-description">
          This course provides a structured <strong>roadmap</strong> to guide
          you from the basics of backend development to building and deploying
          real-world projects. You&apos;ll gain the skills needed to create secure
          APIs, connect to databases, and deploy scalable backend services.
        </p>
      ),
    },
    subjects: {
      "Internet & the Web": {
        details:
          "This module demystifies how the internet works, focusing on the backend perspective. You'll learn about protocols, servers, DNS, and how backend systems communicate with clients and other services.",
        outcome:
          "Explain what a server receives and what it must send back.",
        project:
          "Write a technical report explaining the journey of an HTTP request from a browser to a backend server and back, detailing each step and technology involved.",
        topics: [
          { topic: "How the Internet Works (Clients, Servers, Backend Focus)" },
          { topic: "Domain Name System (DNS) for Backend Routing" },
          { topic: "HTTP/HTTPS Protocols & Methods" },
          { topic: "Request-Response Lifecycle" },
          { topic: "Status Codes and Error Handling" },
          { topic: "Web Servers (Nginx, Apache, Node.js)" },
          { topic: "RESTful APIs and Endpoints" },
          { topic: "Cookies, Sessions, and Authentication" },
        ],
      },
      "Version Control (Git & GitHub)": {
        details:
          "Understand the essential tools for backend collaboration. Learn Git for version control and GitHub for code hosting, collaboration, and workflow management.",
        outcome:
          "Save your work in steps and share it without losing anything.",
        project:
          "Collaborate with peers on your backend project using Git branches, pull requests, and code reviews on GitHub.",
        topics: [
          { topic: "Git Basics (init, add, commit, push)" },
          { topic: "Using .gitignore and Environment Files" },
          { topic: "Branching, Merging, and Pull Requests" },
          { topic: "Resolving Merge Conflicts" },
          { topic: "Managing Issues and Projects" },
        ],
      },
      "Node.js & JavaScript": {
        details:
          "Master backend development with Node.js and modern JavaScript (ES6+). Learn about the event loop, asynchronous programming, and how to build scalable server-side applications.",
        outcome:
          "Run your own server and organise its code.",
        project:
          "Build a RESTful API for a simple blog platform using Node.js and Express, supporting CRUD operations for posts.",
        topics: [
          { topic: "Node.js Runtime & Architecture" },
          { topic: "Modules, npm, and Dependency Management" },
          { topic: "Asynchronous Programming (Callbacks, Promises, async/await)" },
          { topic: "Express.js Basics" },
          { topic: "Routing and Middleware" },
          { topic: "Serving Static Files" },
          { topic: "Error Handling in Node.js" },
          { topic: "Environment Variables & Configuration" },
        ],
      },
      "Databases (SQL & NoSQL)": {
        details:
          "Explore how to store and manage data using both SQL (PostgreSQL, MySQL) and NoSQL (MongoDB) databases. Learn about data modeling, querying, and integrating databases with backend applications.",
        outcome:
          "Store data safely and get it back quickly.",
        project:
          "Design a PostgreSQL or MongoDB database for your blog's users, posts and comments, and connect your API to it.",
        topics: [
          { topic: "Relational Databases (PostgreSQL/MySQL) Basics" },
          { topic: "CRUD Operations" },
          { topic: "Data Modeling & Relationships" },
          { topic: "Database Connections in Node.js" },
          { topic: "ORMs & ODMs (Sequelize, Mongoose)" },
          { topic: "Indexes and Performance" },
          { topic: "NoSQL Databases (MongoDB) Basics" },
          { topic: "Database Security Best Practices" },
        ],
      },
      "APIs & RESTful Design": {
        details:
          "Design and build robust RESTful APIs. Learn about API versioning, documentation (OpenAPI/Swagger), and best practices for scalable API development.",
        outcome:
          "Design an API other developers can use without asking you.",
        project:
          "Document and test your blog API using Swagger (OpenAPI), and implement versioning for future updates.",
        topics: [
          { topic: "RESTful Principles & Resource Modeling" },
          { topic: "Request Validation & Error Responses" },
          { topic: "Pagination & Filtering" },
          { topic: "Testing APIs (Postman, Jest, Supertest)" },
          { topic: "API Documentation (Swagger/OpenAPI)" },
          { topic: "API Versioning" },
          { topic: "Rate Limiting & Throttling" },
        ],
      },
      "Authentication & Security": {
        details:
          "Learn how to secure your backend applications. Topics include user authentication (JWT, OAuth), password hashing, authorization, and common security vulnerabilities.",
        outcome:
          "Let the right people in and keep everyone else out.",
        project:
          "Implement secure user authentication and authorization in your blog API, using JWT tokens and password hashing.",
        topics: [
          { topic: "Password Hashing (bcrypt)" },
          { topic: "User Authentication (Sessions, JWT, OAuth)" },
          { topic: "Authorization & Access Control" },
          { topic: "Common Vulnerabilities (SQL Injection, XSS, CSRF)" },
          { topic: "CORS and Security Headers" },
          { topic: "Environment Variables for Secrets" },
          { topic: "HTTPS and SSL/TLS" },
        ],
      },
      "Modern Backend Practices": {
        details:
          "The parts of a production backend that tutorials skip: typed code, background work, caching, webhooks and AI features.",
        outcome:
          "Move slow work out of the request and handle repeats safely.",
        project:
          "Add a queue, a cache and a signed webhook to your API. Prove that sending the same webhook twice creates only one order.",
        topics: [
          { topic: "TypeScript on Node.js" },
          { topic: "Caching with Redis" },
          { topic: "Background Jobs and Queues" },
          { topic: "Webhooks and Idempotency" },
          { topic: "Adding AI Features to an API" },
        ],
      },
      "DevOps & Deployment": {
        details:
          "Deploy and manage backend applications in production. Learn about environment management, CI/CD, cloud platforms (Heroku, Vercel, AWS), and monitoring.",
        outcome:
          "Release your API, watch it and recover it.",
        project:
          "Deploy your blog API to a cloud platform (Heroku, Vercel, or AWS) with environment variables and automated deployment.",
        topics: [
          { topic: "Environment Variables & Config Management" },
          { topic: "Process Managers (PM2, nodemon)" },
          { topic: "Cloud Deployment (Heroku, Vercel, AWS)" },
          { topic: "Continuous Integration/Deployment (CI/CD)" },
          { topic: "GitHub Actions for CI/CD" },
          { topic: "Logging & Monitoring (Winston, Loggly)" },
          { topic: "Scaling & Load Balancing" },
          { topic: "Backups & Disaster Recovery" },
        ],
      },
    },
  },
  dataai: {
    id: "dataai",
    title: "Data Science & AI",
    overview: "Data Science & AI Course Overview",
    intro: {
      title: "What is Data Science & AI?",
      description: (
        <p className="intro-description">
          <strong>Data science</strong> is the field of extracting insights and
          knowledge from data using scientific methods, algorithms, and systems.
          It combines programming, statistics, and domain expertise to analyze
          and interpret complex data for decision-making and predictions.
        </p>
      ),
    },
    why: {
      title: "What is Data Science vs. Artificial Intelligence?",
      description: (
        <p className="intro-description mb-4">
          <strong>Data Science</strong> focuses on collecting, cleaning,
          analyzing, and visualizing data to extract insights and inform
          decisions. It uses statistical and computational techniques to
          understand patterns and trends in data.
        </p>
      ),
      description2: (
        <p className="intro-description mb-4">
          <strong>Artificial Intelligence (AI)</strong> is a broader field that
          aims to create systems capable of performing tasks that typically
          require human intelligence, such as learning, reasoning, and
          problem-solving. Machine learning and deep learning are key subfields
          of AI, often powered by data science techniques.
        </p>
      ),
    },
    tools: {
      title: "Tools and Skills You'll Gain",
      description: (
        <p className="intro-description mb-4">
          Data scientists and AI engineers use a range of tools, including{" "}
          <strong>Python</strong> for programming,{" "}
          <strong>Jupyter Notebooks</strong> for interactive analysis,{" "}
          <strong>Pandas</strong> and <strong>NumPy</strong> for data
          manipulation, <strong>scikit-learn</strong> for machine learning, and{" "}
          <strong>TensorFlow</strong> or <strong>PyTorch</strong> for deep
          learning. Visualization libraries like <strong>Matplotlib</strong> and{" "}
          <strong>Seaborn</strong> are also essential.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a structured <strong>roadmap</strong> to help you
          master the core skills of data science and AI, guiding you from
          beginner to advanced projects and real-world applications.
        </p>
      ),
    },
    subjects: {
      "Introduction to Data Science": {
        details:
          "Get an overview of the data science field, its applications, and the typical workflow. Learn about the roles, tools, and skills required to become a data scientist.",
        outcome:
          "Turn a vague question into one that data can answer.",
        project:
          "Write a report on a real-world problem that can be solved with data science, outlining the steps you would take to approach it.",
        topics: [
          { topic: "What is Data Science?" },
          { topic: "Applications of Data Science" },
          { topic: "Roles in Data Science" },
          { topic: "Data Science Workflow" },
          { topic: "Popular Tools & Languages" },
        ],
      },
      "Python for Data Science": {
        details:
          "Learn Python programming from scratch with a focus on data science applications. Cover essential syntax, data structures, and libraries like NumPy and Pandas.",
        outcome:
          "Load a table in Python, question it and plot it.",
        project:
          "Analyze a dataset using Python and Pandas to extract insights and visualize basic statistics.",
        topics: [
          { topic: "Working with Jupyter Notebooks" },
          { topic: "Python Basics & Syntax" },
          { topic: "Data Structures (Lists, Dicts, etc.)" },
          { topic: "NumPy for Numerical Computing" },
          { topic: "Pandas for Data Manipulation" },
          { topic: "Data Visualization with Matplotlib & Seaborn" },
        ],
      },
      "Statistics & Probability": {
        details:
          "Build a strong foundation in statistics and probability, which are essential for analyzing data and building models.",
        outcome:
          "Describe data honestly and say how sure you are.",
        project:
          "Perform exploratory data analysis on a dataset, summarizing key statistics and visualizing distributions.",
        topics: [
          { topic: "Descriptive Statistics" },
          { topic: "Correlation & Covariance" },
          { topic: "Probability Theory" },
          { topic: "Distributions (Normal, Binomial, etc.)" },
          { topic: "Statistical Inference" },
          { topic: "Hypothesis Testing" },
        ],
      },
      "Data Wrangling & Cleaning": {
        details:
          "Learn techniques for cleaning, transforming, and preparing data for analysis. Handle missing values, outliers, and inconsistent data.",
        outcome:
          "Make a messy table safe to use.",
        project:
          "Clean and preprocess a messy real-world dataset to make it ready for analysis or modeling.",
        topics: [
          { topic: "Handling Missing Data" },
          { topic: "Dealing with Outliers" },
          { topic: "Data Transformation" },
          { topic: "Data Encoding (Categorical Variables)" },
          { topic: "Data Normalization & Scaling" },
          { topic: "Feature Engineering" },
          { topic: "Fast DataFrames with Polars and DuckDB" },
        ],
      },
      "Exploratory Data Analysis (EDA)": {
        details:
          "Explore datasets to uncover patterns, trends, and relationships using visualization and summary statistics.",
        outcome:
          "Find what matters in new data and show it clearly.",
        project:
          "Conduct EDA on a public dataset, create visualizations, and summarize findings in a report.",
        topics: [
          { topic: "Univariate & Multivariate Analysis" },
          { topic: "Data Visualization Techniques" },
          { topic: "Correlation Analysis" },
          { topic: "Using Pandas Profiling" },
          { topic: "Interactive Visualizations" },
          { topic: "Using AI Assistants for Analysis" },
        ],
      },
      "Machine Learning Fundamentals": {
        details:
          "Understand the basics of machine learning, including supervised and unsupervised learning, model evaluation, and key algorithms.",
        outcome:
          "Train a model and judge it fairly.",
        project:
          "Build and evaluate a simple classification or regression model using scikit-learn.",
        topics: [
          { topic: "What is Machine Learning?" },
          { topic: "Supervised vs. Unsupervised Learning" },
          { topic: "Train/Test Split & Cross-Validation" },
          { topic: "Regression & Classification Algorithms" },
          { topic: "Model Evaluation Metrics" },
          { topic: "Overfitting & Underfitting" },
        ],
      },
      "Deep Learning & Neural Networks": {
        details:
          "Dive into the fundamentals of deep learning, neural networks, and frameworks like TensorFlow or PyTorch.",
        outcome:
          "Explain and train a small neural network.",
        project:
          "Train a simple neural network to classify images or text using Keras or PyTorch.",
        topics: [
          { topic: "Introduction to Neural Networks" },
          { topic: "Activation Functions" },
          { topic: "Forward & Backpropagation" },
          { topic: "Using TensorFlow/Keras or PyTorch" },
          { topic: "Convolutional Neural Networks (CNNs)" },
          { topic: "Recurrent Neural Networks (RNNs)" },
        ],
      },
      "Language Models & Production": {
        details:
          "How the models behind AI assistants work, and how to get any model out of a notebook and into use.",
        outcome:
          "Explain how a language model works and keep a model healthy in use.",
        project:
          "Take one of your notebooks, move it into files with tests, record three experiments and schedule the predictions to run daily.",
        topics: [
          { topic: "Transformers and Attention" },
          { topic: "How Large Language Models Work" },
          { topic: "From Notebook to Production (MLOps)" },
        ],
      },
      "AI Ethics & Responsible AI": {
        details:
          "Explore the ethical considerations in AI, including bias, fairness, transparency, and the societal impact of AI systems.",
        outcome:
          "Spot harm before release and explain a model to the people it affects.",
        project:
          "Analyze a case study where AI ethics played a critical role and propose solutions for responsible AI deployment.",
        topics: [
          { topic: "Bias & Fairness in AI" },
          { topic: "Explainability & Transparency" },
          { topic: "Privacy & Data Protection" },
          { topic: "Societal Impact of AI" },
          { topic: "Regulations & Guidelines" },
        ],
      },
    },
  },
  "ui-ux": {
    id: "ui-ux",
    title: "UI/UX Design",
    overview: "UI/UX Design Course Overview",
    intro: {
      title: "What is UI/UX Design?",
      description: (
        <p className="intro-description">
          <strong>UI/UX design</strong> is the art and science of creating
          digital products that are both visually appealing and easy to use. UI
          (User Interface) focuses on the look and layout, while UX (User
          Experience) ensures products are intuitive, accessible, and enjoyable.
        </p>
      ),
    },
    why: {
      title: " Why is UI/UX Important?",
      description: (
        <p className="intro-description mb-4">
          Great UI/UX design leads to happier users, higher engagement, and
          better business outcomes. It helps products stand out in a crowded
          market and ensures users can achieve their goals efficiently and
          delightfully.
        </p>
      ),
    },
    tools: {
      title: " Essential Tools for UI/UX Designers",
      description: (
        <p className="intro-description mb-4">
          UI/UX designers use tools like <strong>Figma</strong>,{" "}
          <strong>Adobe XD</strong>, and <strong>Sketch</strong> for designing
          and prototyping. User research tools, whiteboarding apps, and
          collaboration platforms are also key for effective design workflows.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a step-by-step <strong>roadmap</strong> to help
          you become a confident UI/UX designer. You&apos;ll build real projects and
          gain the skills needed to launch your own portfolio or join a
          professional team.
        </p>
      ),
    },
    subjects: {
      "Introduction to UI/UX": {
        details:
          "Get started with the basics of User Interface (UI) and User Experience (UX) design. Learn the differences, the importance of design thinking, and the impact of good design.",
        outcome:
          "Say what makes a product easy or hard to use.",
        project:
          "Write a short report comparing UI and UX, including real-world examples of each.",
        topics: [
          { topic: "What is UI? What is UX?" },
          { topic: "UI vs. UX: Key Differences" },
          { topic: "The Value of Good Design" },
          { topic: "Famous Examples of UI/UX" },
          { topic: "Design Thinking Process" },
        ],
      },
      "User Research & Personas": {
        details:
          "Learn how to understand your users through research. Explore methods like interviews, surveys, and persona creation to guide your design decisions.",
        outcome:
          "Find out what people need instead of guessing.",
        project:
          "Create user personas for a sample app based on research findings.",
        topics: [
          { topic: "User Interviews & Surveys" },
          { topic: "Empathy Mapping" },
          { topic: "Persona Creation" },
          { topic: "User Journey Mapping" },
          { topic: "Identifying Pain Points" },
        ],
      },
      "Wireframing & Prototyping": {
        details:
          "Discover how to turn ideas into visual blueprints. Learn about wireframes, low/high-fidelity prototypes, and popular prototyping tools.",
        outcome:
          "Turn an idea into something people can click.",
        project:
          "Design wireframes and an interactive prototype for a simple website or app using Figma or Adobe XD.",
        topics: [
          { topic: "Wireframing Basics" },
          { topic: "Low vs. High Fidelity" },
          { topic: "Prototyping Tools (Figma, XD)" },
          { topic: "Clickable Prototypes" },
          { topic: "Feedback & Iteration" },
        ],
      },
      "Visual Design Fundamentals": {
        details:
          "Master the core principles of visual design: color, typography, spacing, and layout. Learn how to create visually appealing and accessible interfaces.",
        outcome:
          "Make a screen that reads clearly at a glance.",
        project:
          "Redesign an existing app screen focusing on color, typography, and layout improvements.",
        topics: [
          { topic: "Visual Hierarchy" },
          { topic: "Spacing & Alignment" },
          { topic: "Typography & Readability" },
          { topic: "Color Theory" },
          { topic: "Accessibility Basics" },
        ],
      },
      "Interaction Design & Microinteractions": {
        details:
          "Explore how users interact with digital products. Learn about navigation, feedback, and microinteractions that delight users.",
        outcome:
          "Design screens that respond clearly and work for everyone.",
        project:
          "Design a navigation flow and add microinteractions (like button animations) to a prototype.",
        topics: [
          { topic: "Navigation Patterns" },
          { topic: "Feedback & Affordances" },
          { topic: "Designing for Touch" },
          { topic: "Microinteractions" },
          { topic: "WCAG 2.2 in Practice" },
        ],
      },
      "Usability Testing & Feedback": {
        details:
          "Learn how to test your designs with real users. Explore usability testing methods, gathering feedback, and iterating based on results.",
        outcome:
          "Watch people use your design and decide what to change.",
        project:
          "Conduct a usability test on your prototype and summarize the findings.",
        topics: [
          { topic: "Usability Testing" },
          { topic: "Usability Testing Methods" },
          { topic: "Remote Testing Tools" },
          { topic: "Collecting & Analyzing Feedback" },
          { topic: "Iterative Design" },
          { topic: "A/B Testing" },
        ],
      },
      "Design Systems & Components": {
        details:
          "Understand how to create and use design systems for consistency and scalability. Learn about reusable components, style guides, and documentation.",
        outcome:
          "Keep fifty screens consistent.",
        project:
          "Build a mini design system with reusable components in Figma or Storybook.",
        topics: [
          { topic: "What is a Design System?" },
          { topic: "Tokens & Variables" },
          { topic: "Component Libraries" },
          { topic: "Style Guides" },
          { topic: "Documentation Best Practices" },
        ],
      },
      "Designing with and for AI": {
        details:
          "Use AI in your own work, and design AI features that people understand and can correct.",
        outcome:
          "Design an AI feature people can check and correct.",
        project:
          "Redesign one screen of an app you use so that it includes an AI feature. Show the normal case, a wrong answer, no answer and an approval step.",
        topics: [
          { topic: "AI Tools in the Design Process" },
          { topic: "Designing AI Features People Can Trust" },
          { topic: "Chat and Agent Interfaces" },
        ],
      },
      "Collaboration & Handoff": {
        details:
          "Work effectively with developers and stakeholders. Learn about design handoff, using tools like Zeplin or Figma Inspect, and communicating your designs.",
        outcome:
          "Hand over a design that gets built as you meant it.",
        project:
          "Prepare a design handoff package for developers, including assets and documentation.",
        topics: [
          { topic: "Collaboration in Teams" },
          { topic: "Design Documentation" },
          { topic: "Design-Dev Handoff Tools" },
          { topic: "Spec & Asset Export" },
          { topic: "Version Control for Designers" },
        ],
      },
      "Portfolio & Case Studies": {
        details:
          "Prepare your work for the real world. Learn how to present your projects, write case studies, and build a compelling design portfolio.",
        outcome:
          "Show your thinking to an employer or client.",
        project:
          "Create a case study for one of your projects and add it to your portfolio.",
        topics: [
          { topic: "Writing Case Studies" },
          { topic: "Portfolio Best Practices" },
          { topic: "Presenting Your Work" },
          { topic: "Personal Branding" },
          { topic: "Getting Feedback on Your Portfolio" },
        ],
      },
    },
  },
  clouddevops: {
    id: "clouddevops",
    title: "Cloud & DevOps",
    overview: "Cloud & DevOps Course Overview",
    intro: {
      title: "What is Cloud & DevOps?",
      description: (
        <p className="intro-description">
          <strong>Cloud computing</strong> delivers computing services—servers,
          storage, databases, networking, software—over the internet, enabling
          faster innovation and flexible resources. <strong>DevOps</strong> is a
          set of practices that combines software development and IT operations
          to shorten the development lifecycle and deliver high-quality software
          continuously.
        </p>
      ),
    },
    why: {
      title: "Why Cloud & DevOps Matter",
      description: (
        <p className="intro-description mb-4">
          Cloud platforms like AWS, Azure, and Google Cloud have become the
          backbone of modern IT infrastructure. DevOps practices such as
          automation, CI/CD, and Infrastructure as Code help teams deliver
          reliable software at scale, reduce downtime, and respond quickly to
          business needs.
        </p>
      ),
    },
    tools: {
      title: "Essential Tools for Cloud & DevOps Engineers",
      description: (
        <p className="intro-description mb-4">
          Cloud & DevOps engineers use tools like <strong>Terraform</strong>,{" "}
          <strong>Docker</strong>, <strong>Kubernetes</strong>,{" "}
          <strong>Git</strong>, and CI/CD platforms such as{" "}
          <strong>GitHub Actions</strong> or <strong>Jenkins</strong>.
          Monitoring tools like <strong>Prometheus</strong> and{" "}
          <strong>Grafana</strong> are also crucial for maintaining healthy
          systems.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a step-by-step <strong>roadmap</strong> to help
          you become a skilled Cloud & DevOps engineer. You&apos;ll build real
          projects and gain the skills needed to manage cloud infrastructure and
          automate deployments.
        </p>
      ),
    },
    subjects: {
      "Introduction to Cloud Computing": {
        details:
          "Get started with the basics of cloud computing. Learn about cloud service models (IaaS, PaaS, SaaS), deployment models (public, private, hybrid), and the benefits of cloud adoption.",
        outcome:
          "Choose a sensible kind of cloud service for a job.",
        project:
          "Write a short report comparing the major cloud providers (AWS, Azure, GCP) and their core services.",
        topics: [
          { topic: "Cloud Terminology" },
          { topic: "Cloud Adoption Benefits" },
          { topic: "Cloud Service Models (IaaS, PaaS, SaaS)" },
          { topic: "Deployment Models (Public, Private, Hybrid)" },
          { topic: "Major Cloud Providers Overview" },
        ],
      },
      "Linux & Scripting Fundamentals": {
        details:
          "Learn the essentials of Linux for cloud and DevOps work. Explore basic commands, file systems, permissions, and shell scripting.",
        outcome:
          "Run a server from the terminal.",
        project:
          "Write a shell script to automate backup of a directory to a remote server.",
        topics: [
          { topic: "Linux Command Line Basics" },
          { topic: "File Systems & Permissions" },
          { topic: "Process Management" },
          { topic: "Shell Scripting (bash/sh)" },
          { topic: "Remote Access (SSH)" },
        ],
      },
      "Git & Collaboration": {
        details:
          "Master version control with Git and collaborate with others using GitHub. Learn branching, merging, and pull requests.",
        outcome:
          "Keep every change recorded and reviewed.",
        project:
          "Work with a teammate to build a feature and submit a pull request for review.",
        topics: [
          { topic: "Git Basics (add, commit, push)" },
          { topic: "Using .gitignore" },
          { topic: "Branching & Merging" },
          { topic: "Resolving Merge Conflicts" },
          { topic: "Pull Requests & Code Review" },
        ],
      },
      "Networking & Security Basics": {
        details:
          "Understand networking concepts crucial for cloud and DevOps. Learn about IP addressing, firewalls, VPNs, and basic security best practices.",
        outcome:
          "Put a server on a network without leaving a door open.",
        project:
          "Configure a secure VPC (Virtual Private Cloud) with subnets and firewall rules in a cloud provider.",
        topics: [
          { topic: "IP Addressing & Subnets" },
          { topic: "Firewalls & Security Groups" },
          { topic: "VPNs & Private Networking" },
          { topic: "TLS/SSL Basics" },
          { topic: "Identity & Access Management" },
          { topic: "Secrets Management" },
        ],
      },
      "Containers & Orchestration": {
        details:
          "Learn about containerization with Docker and orchestration with Kubernetes. Understand how to package, deploy, and scale applications.",
        outcome:
          "Package an app once and run it anywhere.",
        project:
          "Containerize a simple app with Docker and deploy it to a Kubernetes cluster.",
        topics: [
          { topic: "Docker Basics" },
          { topic: "Container Images & Registries" },
          { topic: "Kubernetes Fundamentals" },
          { topic: "Pods, Services, Deployments" },
          { topic: "Scaling & Rolling Updates" },
        ],
      },
      "Continuous Integration & Continuous Deployment (CI/CD)": {
        details:
          "Implement CI/CD pipelines to automate testing and deployment. Explore tools like GitHub Actions, Jenkins, or GitLab CI.",
        outcome:
          "Ship every change through the same tested path.",
        project:
          "Set up a CI/CD pipeline to build, test, and deploy a sample application automatically.",
        topics: [
          { topic: "CI/CD Concepts" },
          { topic: "Automated Testing" },
          { topic: "Popular CI/CD Tools" },
          { topic: "Pipeline as Code" },
          { topic: "Deployment Strategies" },
          { topic: "Securing the Build Pipeline" },
        ],
      },
      "Infrastructure as Code (IaC)": {
        details:
          "Automate infrastructure provisioning using tools like Terraform or AWS CloudFormation. Learn about declarative configuration and versioning infrastructure.",
        outcome:
          "Rebuild a whole environment from files.",
        project:
          "Write a Terraform script to deploy a web server and database in the cloud.",
        topics: [
          { topic: "IaC Concepts & Benefits" },
          { topic: "Terraform Basics" },
          { topic: "State Management" },
          { topic: "Modular Infrastructure" },
          { topic: "CloudFormation Overview" },
        ],
      },
      "Monitoring & Logging": {
        details:
          "Set up monitoring and logging for cloud infrastructure and applications. Use tools like Prometheus, Grafana, and ELK Stack.",
        outcome:
          "Find out that something broke before your users tell you.",
        project:
          "Configure monitoring and alerting for a cloud-based application using open-source tools.",
        topics: [
          { topic: "Metrics & Monitoring Tools" },
          { topic: "Log Aggregation" },
          { topic: "Tracing & Observability" },
          { topic: "OpenTelemetry" },
          { topic: "Alerting & Incident Response" },
        ],
      },
      "Cloud Cost Optimization": {
        details:
          "Learn strategies to optimize cloud costs, including resource right-sizing, reserved instances, and monitoring usage.",
        outcome:
          "Explain a cloud bill and bring it down.",
        project:
          "Analyze a sample cloud bill and suggest optimizations to reduce costs.",
        topics: [
          { topic: "Tagging & Resource Organization" },
          { topic: "Cost Management Tools" },
          { topic: "Billing Alerts" },
          { topic: "Resource Optimization" },
          { topic: "FinOps Basics" },
        ],
      },
      "Modern Platform Operations": {
        details:
          "Bring it together: deploy from Git, and give other teams a paved road to production.",
        outcome:
          "Let teams release safely by themselves.",
        project:
          "Deploy an app with Argo CD from a Git repository, then undo a bad release with a revert and follow one request in a trace.",
        topics: [
          { topic: "GitOps with Argo CD" },
          { topic: "Platform Engineering" },
        ],
      },
    },
  },
  mobileapp: {
    id: "mobileapp",
    title: "Mobile App Development",
    overview: "Mobile App Development Course Overview",
    intro: {
      title: "What is Mobile App Development?",
      description: (
        <p className="intro-description">
          <strong>Mobile app development</strong> is the process of creating
          software applications that run on mobile devices like smartphones and
          tablets. It involves designing user interfaces, implementing features,
          and ensuring performance across different platforms such as iOS and
          Android.
        </p>
      ),
    },
    why: {
      title: "Native vs. Cross-Platform Development",
      description: (
        <p className="intro-description mb-4">
          <strong>Native development</strong> uses platform-specific languages
          and tools (like Swift for iOS or Kotlin for Android) to build apps
          that fully leverage device features.
        </p>
      ),
      description2: (
        <p className="intro-description">
          {" "}
          <strong>Cross-platform development</strong> uses frameworks like React
          Native or Flutter to create apps that work on multiple platforms from
          a single codebase, speeding up development and reducing costs.
        </p>
      ),
    },
    tools: {
      title: "Tools and Skills You'll Gain",
      description: (
        <p className="intro-description mb-4">
          Mobile developers use tools like <strong>Android Studio</strong>,{" "}
          <strong>Xcode</strong>, or <strong>Expo</strong> for building and
          testing apps. Version control with <strong>Git</strong>, design tools
          like <strong>Figma</strong>, and package managers such as{" "}
          <strong>npm</strong> are also essential for efficient development and
          collaboration.
        </p>
      ),
      description2: (
        <p className="intro-description">
          Our course provides a step-by-step <strong>roadmap</strong> to help
          you become a confident mobile app developer. You&apos;ll build real
          projects and gain the skills needed to launch your own apps or join a
          professional team.
        </p>
      ),
    },
    subjects: {
      "Introduction to Mobile Development": {
        details:
          "Get started with the basics of mobile app development. Learn about the mobile ecosystem, platforms (iOS & Android), and the differences between native and cross-platform development.",
        outcome:
          "Choose how to build an app and explain why.",
        project:
          "Write a short report comparing native and cross-platform mobile development, including pros and cons of each approach.",
        topics: [
          { topic: "Mobile Platforms Overview (iOS, Android)" },
          { topic: "Native vs. Cross-Platform Development" },
          { topic: "Development Tools & IDEs" },
          { topic: "Mobile App Lifecycle" },
          { topic: "App Store & Play Store Basics" },
        ],
      },
      "React Native Fundamentals": {
        details:
          "Dive into React Native, a popular framework for building cross-platform mobile apps using JavaScript and React. Learn about components, navigation, and styling.",
        outcome:
          "Build a small app with several screens and run it on your phone.",
        project:
          "Build a simple 'To-Do List' app in React Native that allows users to add, complete, and delete tasks.",
        topics: [
          { topic: "Setting Up React Native Environment" },
          { topic: "Building with Expo" },
          { topic: "JSX & Components" },
          { topic: "Props & State" },
          { topic: "Styling with StyleSheet" },
          { topic: "Handling User Input" },
          { topic: "Navigation (React Navigation)" },
          { topic: "File-Based Navigation with Expo Router" },
        ],
      },
      "Git & Collaboration": {
        details:
          "Master version control with Git and collaborate with others using GitHub. Learn branching, merging, and pull requests.",
        outcome:
          "Save your work in steps and share it without losing anything.",
        project:
          "Work with a teammate to build a feature and submit a pull request for review.",
        topics: [
          { topic: "Git Basics (add, commit, push)" },
          { topic: "Using .gitignore" },
          { topic: "Branching & Merging" },
          { topic: "Resolving Merge Conflicts" },
          { topic: "Pull Requests & Code Review" },
        ],
      },
      "UI/UX Design Principles": {
        details:
          "Learn the fundamentals of designing intuitive and attractive mobile interfaces. Explore mobile design patterns, usability, and accessibility best practices.",
        outcome:
          "Design screens that suit thumbs, small screens and everyone's eyes.",
        project:
          "Design wireframes for a simple mobile app using Figma or a similar tool, focusing on user flow and accessibility.",
        topics: [
          { topic: "Mobile UI Patterns" },
          { topic: "Prototyping Tools (Figma, Sketch)" },
          { topic: "Touch Interactions & Gestures" },
          { topic: "Responsive Layouts" },
          { topic: "Accessibility in Mobile Apps" },
        ],
      },
      "Working with APIs & Data": {
        details:
          "Connect your mobile app to external data sources. Learn how to fetch data from REST APIs, handle asynchronous operations, and manage app state.",
        outcome:
          "Load, show and save data, with or without a signal.",
        project:
          "Create a weather app that fetches and displays weather data for a user-entered city using a public API.",
        topics: [
          { topic: "State Management (useState, useEffect)" },
          { topic: "Async/Await in React Native" },
          { topic: "Fetching Data with Fetch/Axios" },
          { topic: "Displaying Lists & Data" },
          { topic: "Error Handling" },
          { topic: "Offline-First Apps" },
        ],
      },
      "Device Features & Permissions": {
        details:
          "Explore how to access device features such as camera, location, and notifications. Learn about requesting permissions and handling user privacy.",
        outcome:
          "Use the camera, location and notifications with people's consent.",
        project:
          "Build a photo capture app that uses the device camera and saves images to the gallery.",
        topics: [
          { topic: "Permissions API" },
          { topic: "Accessing Camera & Media Library" },
          { topic: "Geolocation & Maps" },
          { topic: "Push Notifications" },
          { topic: "Handling User Data Securely" },
          { topic: "On-Device AI" },
        ],
      },
      "Testing & Debugging": {
        details:
          "Understand how to test and debug your mobile apps. Learn about unit testing, UI testing, and using debugging tools.",
        outcome:
          "Find a bug quickly and stop it coming back.",
        project:
          "Write unit tests for a React Native component and debug a sample app using React Native Debugger.",
        topics: [
          { topic: "Debugging Tools (React Native Debugger, Flipper)" },
          { topic: "Unit Testing with Jest" },
          { topic: "UI Testing with Detox" },
          { topic: "Error Tracking & Crash Reporting" },
        ],
      },
      "App Performance & Optimization": {
        details:
          "Learn techniques to optimize your mobile app for speed and efficiency. Cover topics like lazy loading, optimizing images, and reducing app size.",
        outcome:
          "Make an app feel quick on a cheap phone.",
        project:
          "Profile and optimize a sample app to improve its load time and responsiveness.",
        topics: [
          { topic: "Performance Profiling Tools" },
          { topic: "Optimizing Images & Assets" },
          { topic: "Memory Management" },
          { topic: "Lazy Loading Components" },
          { topic: "Reducing App Bundle Size" },
        ],
      },
      "Publishing & Deployment": {
        details:
          "Prepare your app for release. Learn about app signing, building for production, and publishing to the App Store and Google Play.",
        outcome:
          "Get an app into both stores and keep it updated.",
        project:
          "Build a small sales notebook that works in aeroplane mode, and release it to the Google Play test track or TestFlight.",
        topics: [
          { topic: "App Signing & Certificates" },
          { topic: "Building for Production" },
          { topic: "App Store & Play Store Submission" },
          { topic: "Versioning & Updates" },
          { topic: "Over-the-Air Updates" },
          { topic: "Monitoring & Analytics" },
        ],
      },
    },
  },
  "ai-at-work": {
    id: "ai-at-work",
    title: "AI Tools for Everyday Work",
    overview: "AI Tools for Everyday Work Course Overview",
    intro: {
      title: "What will you learn?",
      description:
        "How to use AI assistants for the work you already do: writing, summarising, spreadsheets, slides and research. You'll learn to ask clearly, check what comes back and keep private information private. No coding is needed.",
    },
    why: {
      title: "Why learn it now?",
      description:
        "AI features have arrived in the office software most people already use. The people who gain from them are not the ones who know the most tricks. They are the ones who can explain a task well, notice a wrong answer and decide when not to use AI at all.",
    },
    tools: {
      title: "What you'll use",
      description:
        "Any general AI assistant, such as ChatGPT, Claude, Gemini or Copilot, plus Google Workspace or Microsoft 365. Free versions are enough for every lesson. Later you'll try an automation tool and see what AI agents can and can't be trusted with.",
    },
    subjects: {
      "Getting Started with AI": {
        details:
          "See what AI assistants are good at, where they fail, and what must never go into one.",
        outcome:
          "Pick an assistant and know what you can safely give it.",
        project:
          "Give the same real task to two assistants. Mark each answer for accuracy, tone and time saved, and write down which you would use again.",
        topics: [
          { topic: "What Generative AI Can and Can't Do" },
          { topic: "Choosing an AI Assistant" },
          { topic: "How AI Gets Things Wrong" },
          { topic: "What Never to Paste into a Chat" },
        ],
      },
      "Writing Good Prompts": {
        details:
          "Turn a vague request into a clear one, and save the prompts that work.",
        outcome:
          "Get a useful answer in one or two tries.",
        project:
          "Write a page of five prompts for tasks you do every week. For each, note the date and one thing to check in the result.",
        topics: [
          { topic: "Asking Clearly: Role, Task, Context, Format" },
          { topic: "Giving Examples and Setting Limits" },
        ],
      },
      "Everyday Office Work": {
        details:
          "Use AI for letters, reports, meeting notes, formulas and slides, without losing your own voice.",
        outcome:
          "Draft, summarise and calculate faster without losing accuracy.",
        project:
          "Take a long document and a messy spreadsheet from public sources. Produce a one-page summary with page numbers, a tested formula and five slides.",
        topics: [
          { topic: "Drafting Emails, Letters and Reports" },
          { topic: "Summarising Documents and Meetings" },
          { topic: "Spreadsheets with an AI Helper" },
          { topic: "Slides, Images and Simple Design" },
        ],
      },
      "Research & Fairness": {
        details:
          "Find facts you can stand behind, and use AI in a way you would be happy to explain.",
        outcome:
          "Check what an AI tells you and use it honestly.",
        project:
          "Write a one-page AI policy for a small business: what staff may use, what they must never paste, and when to tell customers.",
        topics: [
          { topic: "Research You Can Check" },
          { topic: "Using AI Fairly and Honestly" },
        ],
      },
      "Automation & Agents": {
        details:
          "Hand over repeated tasks safely, understand AI agents and keep learning as tools change.",
        outcome:
          "Hand over a repeated task and stay in control of it.",
        project:
          "Automate one task that takes you ten minutes a day. Keep an approval step and record how often you had to correct it in a week.",
        topics: [
          { topic: "Automating Repeated Tasks" },
          { topic: "Working with AI Agents" },
          { topic: "A Weekly Routine for Learning New Tools" },
        ],
      },
    },
  },
  "ai-engineering": {
    id: "ai-engineering",
    title: "AI Engineering",
    overview: "AI Engineering Course Overview",
    intro: {
      title: "What is AI Engineering?",
      description:
        "AI engineering is building real products on top of existing AI models. You'll connect language models to private documents and to your own code, build agents that can act, and measure whether the results are good enough to ship.",
    },
    why: {
      title: "Why learn it?",
      description:
        "Calling a model takes five minutes. Making it dependable, affordable and safe is the hard part, and that is what companies need people for. The methods in this course work with any provider, so they stay useful when the models change.",
    },
    tools: {
      title: "What you'll use",
      description:
        "Python, a model provider of your choice, PostgreSQL with pgvector, and the Model Context Protocol. You should already be able to write simple Python programs and understand what an API is. The Backend or Data Science course is good preparation.",
    },
    subjects: {
      "Foundations": {
        details:
          "What the job is, how models charge, how to call one and how to choose.",
        outcome:
          "Call a model from code and predict what it will cost.",
        project:
          "Write your own ask_model helper with a timeout, retries and a log of tokens and cost. Run the same ten questions on two models and compare them.",
        topics: [
          { topic: "What an AI Engineer Does" },
          { topic: "Tokens, Context Windows and Cost" },
          { topic: "Choosing a Model" },
          { topic: "Calling a Model from Code" },
        ],
      },
      "Prompts & Structured Output": {
        details:
          "Write standing instructions that hold up, and get answers your program can use.",
        outcome:
          "Get answers your program can rely on.",
        project:
          "Build a sorter that turns customer messages into validated records, and sends the ones it can't read to a person.",
        topics: [
          { topic: "System Prompts and Clear Instructions" },
          { topic: "Getting Structured Output" },
        ],
      },
      "Search & Retrieval": {
        details:
          "Give a model knowledge it was never trained on, find out why it misses things, and decide when training is worth it.",
        outcome:
          "Answer questions from your own documents, with sources.",
        project:
          "Build a question-and-answer tool over 50 public documents that names its sources and says when it doesn't know.",
        topics: [
          { topic: "Embeddings and Semantic Search" },
          { topic: "Retrieval-Augmented Generation (RAG)" },
          { topic: "Better Retrieval: Chunks, Hybrid Search and Reranking" },
        ],
      },
      "Quality & Cost": {
        details:
          "Measure your assistant before you change it, watch it in use, and decide whether training a model is worth it.",
        outcome:
          "Prove that a change made things better, and what it costs.",
        project:
          "Write 30 test cases for your assistant, run them on every change and halve the cost without lowering the score.",
        topics: [
          { topic: "Writing Evals" },
          { topic: "Tracing, Monitoring and Cost Control" },
          { topic: "Fine-Tuning and When You Need It" },
        ],
      },
      "Tools & Agents": {
        details:
          "Let a model use your code, one careful step at a time.",
        outcome:
          "Let a model take actions, with limits and approval.",
        project:
          "Build an MCP server for a small shop's orders, and an agent that uses it and asks before it changes anything.",
        topics: [
          { topic: "Tool Calling" },
          { topic: "Building an Agent Loop" },
          { topic: "Model Context Protocol (MCP)" },
          { topic: "Multi-Step Work: Memory, Planning and Approval" },
        ],
      },
      "Safety & Launch": {
        details:
          "Limit what an attacker can do, and release in stages.",
        outcome:
          "Attack your own system, fix it and release it carefully.",
        project:
          "Attack your own assistant in ten ways, record what happened, and fix the three most serious problems.",
        topics: [
          { topic: "Prompt Injection and Other Risks" },
          { topic: "Shipping an AI Feature Responsibly" },
        ],
      },
    },
  },
  "data-engineering": {
    id: "data-engineering",
    title: "Data Engineering",
    overview: "Data Engineering Course Overview",
    intro: {
      title: "What is Data Engineering?",
      description:
        "Data engineers build the systems that collect, clean and deliver data. When a dashboard is right every morning, or an AI assistant knows today's prices, a data engineer made that happen.",
    },
    why: {
      title: "Why learn it?",
      description:
        "Every report and every AI project depends on data arriving complete and on time. The work suits people who like building things that run without them, and who enjoy finding out why two numbers don't match.",
    },
    tools: {
      title: "What you'll use",
      description:
        "SQL and Python every day, with DuckDB, dbt and Airflow, then Kafka, Spark and Apache Iceberg for larger systems. Everything in the first four modules runs free on an ordinary laptop. You should know basic Python and SQL before you start.",
    },
    subjects: {
      "Foundations": {
        details:
          "What data engineers do, and where data lives.",
        outcome:
          "Choose where data should live and in what format.",
        project:
          "Draw the path data would take from the tills of a pharmacy chain to the owner's phone. Name what could go wrong at each step.",
        topics: [
          { topic: "What a Data Engineer Does" },
          { topic: "Databases, Warehouses and Lakehouses" },
          { topic: "File Formats: CSV, JSON and Parquet" },
          { topic: "Fast Local Analysis with DuckDB" },
        ],
      },
      "SQL & Data Modelling": {
        details:
          "Write the queries that data work depends on, and shape tables people can use.",
        outcome:
          "Shape tables so that reports are simple and right.",
        project:
          "Design a star schema for a cinema chain, load made-up data into DuckDB and answer five questions with SQL.",
        topics: [
          { topic: "SQL Joins and Window Functions" },
          { topic: "Data Modelling: Facts and Dimensions" },
        ],
      },
      "Building Pipelines": {
        details:
          "Collect data from outside, and make your jobs safe to run again.",
        outcome:
          "Move data every day without losing or doubling any.",
        project:
          "Load a public API into DuckDB each day. Run the same day three times and show that the totals don't change.",
        topics: [
          { topic: "Extracting Data from APIs" },
          { topic: "Pipelines That Are Safe to Run Twice" },
        ],
      },
      "Transforming & Testing": {
        details:
          "Keep your logic in one place, test the data and run it all on a schedule.",
        outcome:
          "Turn raw data into tables people trust, on a schedule.",
        project:
          "Turn your pipeline into dbt models with tests, and schedule it with Airflow. Break the data on purpose and see that you are told.",
        topics: [
          { topic: "Transforming Data with dbt" },
          { topic: "Data Quality Tests and Contracts" },
          { topic: "Scheduling with Airflow" },
        ],
      },
      "Working at Scale": {
        details:
          "Events as they happen, tables that many engines can read, and data too big for one machine.",
        outcome:
          "Handle live events and data too big for one machine.",
        project:
          "Send a stream of made-up orders through Kafka, store them as an Iceberg table and query yesterday's version.",
        topics: [
          { topic: "Streaming with Kafka" },
          { topic: "Big Data with Spark" },
          { topic: "Open Table Formats: Apache Iceberg" },
        ],
      },
      "Governance & AI": {
        details:
          "Protect people's data, and prepare it for AI systems.",
        outcome:
          "Protect personal data and prepare documents for AI.",
        project:
          "Add masking, an owner and a deletion rule to each of your tables, then build a pipeline that keeps a document search index up to date.",
        topics: [
          { topic: "Data Governance and Privacy" },
          { topic: "Preparing Data for AI" },
        ],
      },
    },
  },
};
