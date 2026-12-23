// All site text lives here, in English (en) and Arabic (ar).
// To change a sentence, edit it in both languages below.
// Images, links and technologies stay in each component, matched by id.

export const content = {
  en: {
    meta: {
      title: "Fatima Lajam | Software Developer & IT Support",
      description:
        "Fatima Lajam, Computer Science graduate in Jeddah. Software developer and IT support: projects, skills, experience and volunteering.",
    },

    nav: {
      name: "Fatima Lajam",
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      volunteering: "Volunteering",
      contact: "Contact",
      switchTo: "ع",
      switchLabel: "Switch to Arabic",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },

    hero: {
      intro: "Hi, I'm",
      firstName: "Fatima",
      lastName: "Lajam",
      title: "Software Developer & IT Support",
      degree: "Computer Science graduate, University of Jeddah",
      description:
        "I turn ideas into digital solutions that make a real difference.",
      workButton: "View my work",
      contactButton: "Contact me",
      volunteerHours: "400+ volunteer hours",
      volunteerOrgs: "with 5 organizations",
      stats: [
        { number: "10+", label: "Projects across web, desktop, mobile and AI" },
        { number: "15+", label: "Technologies and tools across IT and software development" },
        { number: "400+", label: "Volunteer hours with 5 organizations" },
      ],
    },
    about: {
      label: "ABOUT",
      titleStart: "About",
      titleHighlight: "me",
      badge: "First Class Honors",
      location: "Jeddah, Saudi Arabia",
      focusTitle: "FOCUS",
      focus: [
        { name: "Web Development", note: "Interactive digital experiences" },
        { name: "AI & Data", note: "Intelligent, data-driven systems" },
        { name: "Enterprise IT Support", note: "Secure systems and access" },
      ],
      // parts in "highlight" are shown in purple
      text: [
        "Computer Science graduate from the University of Jeddah, working where ",
        { highlight: "software, AI, and enterprise IT" },
        " meet. I build ",
        { highlight: "modern web platforms and smart AI tools" },
        ", backed by hands-on experience with the systems that keep a workplace running.",
      ],
    },

    skills: {
      label: "SKILLS",
      titleStart: "What I",
      titleHighlight: "work with",
      intro: "The tools and technologies I use across IT support and software development.",
      groups: {
        it: "IT & Systems",
        dev: "Software Development",
      },
    },

    projects: {
      label: "MY WORK",
      titleStart: "Selected",
      titleHighlight: "Projects",
      intro: "Websites, apps, and AI projects I've designed and developed.",
      categories: {
        all: "All",
        ai: "AI",
        web: "Web Development",
        apps: "Apps & UI Design",
      },
      viewProject: "View project",
      code: "Code",
      readMore: "Read more →",
      readLess: "Show less ↑",
      problemLabel: "The problem",
      featuresLabel: "Key features",
      showMore: "View more projects",
      showLess: "Show fewer projects",
      // "Read more" shows problem + features for each project.
      items: {
        7: {
          title: "MinerX",
          awardLabel: "1st Place · SPACETHON",
          description:
            "A prototype platform that analyzes satellite imagery with AI and shows sites likely to contain minerals on an interactive geological map.",
          problem:
            "Traditional mineral exploration is slow and costly, and unplanned drilling wastes resources and harms the environment.",
          features: [
            "Analyzes satellite imagery and shows potential mineral sites on an interactive map.",
            "Explains why each site was flagged, using explainable AI (XAI).",
            "Assesses the sustainability and environmental impact of each area before any drilling starts.",
          ],
        },
        8: {
          title: "SMAIL Website",
          description:
            "The official bilingual website of SMAIL, a medical AI research program under SDAIA, developed in collaboration with the team.",
          problem:
            "The website was basic and needed new features and a better interface.",
          features: [
            "Arabic and English versions with a language switch.",
            "Interactive map of Saudi regions showing where participating students come from.",
            "Application sections for students and mentors that show each cohort's status, plus pages for news, publications, and FAQ.",
          ],
        },
        9: {
          title: "Bik Nahya",
          statusLabel: "In development",
          description:
            "A mobile app just for morning and evening adhkar, with a modern, motivating experience that encourages consistency. Works fully offline.",
          problem:
            "Many adhkar apps feel dated, are crowded with content, and don't help users keep track of their daily commitment.",
          features: [
            "Full Arabic (RTL) interface with a sunrise scene drawn in code.",
            "Adhkar shown as cards with a tap counter that moves to the next one automatically.",
            "Saves daily progress automatically, with an animated progress line and haptic feedback.",
          ],
        },
        10: {
          title: "Fitness Club Website",
          description:
            "A bilingual, members-only website built for a women's fitness club in Jeddah, with an exercise library, a nutrition guide, and a workout challenge.",
          problem:
            "The club wanted one place to give its members exercises, nutrition guidance, and motivation, and to run its workout challenges online.",
          features: [
            "Members activate their account with their membership number and phone, and only active members can see the content.",
            "Timed workout challenge sessions that earn points, with a live leaderboard.",
            "Admin dashboard for coaches to approve classes, manage members, and follow the rankings.",
          ],
        },
        11: {
          title: "Taqeem: Google Maps Review Summarizer",
          description:
            "A Chrome extension that summarizes Google Maps place reviews with AI, in a friendly Saudi dialect, with one click.",
          problem:
            "Places on Google Maps can have hundreds of reviews, and reading them to decide on a hotel or restaurant takes a long time.",
          features: [
            "Adds a summary button right inside the Google Maps reviews section.",
            "Collects the reviews on the page and sends them to Gemini AI through a Node.js and Express server.",
            "Shows a quick verdict, strengths and weaknesses, and value for money, plus the best dishes for restaurants.",
          ],
        },
        1: {
          title: "Fake Reveal",
          awardLabel: "1st Place · CS Graduation Projects",
          description:
            "My graduation project: an AI model trained to detect deepfake videos by analyzing lip movements and audio together, with 95.73% accuracy. It's connected to a web platform where you upload a video and see the result.",
          problem:
            "Deepfake videos are getting harder to spot by eye, and fake media spreads fast. People need a simple way to check whether a video is real.",
          features: [
            "The model compares the speech read from lip movements (AV-HuBERT) with the speech heard in the audio (Whisper).",
            "It analyzes voice features to spot AI-generated voices, then combines all signals in an FT-Transformer model to reach the verdict.",
            "The platform shows the result and its confidence score, and highlights in red the parts where speech doesn't match lip movements.",
          ],
        },
        2: {
          title: "UJRide App Design",
          statusLabel: "Selected for the HCI Course Exhibition",
          description:
            "A university project designed specifically for the University of Jeddah: a mobile app design for booking campus rides on university buses and golf carts.",
          problem:
            "Many students struggle to get between campus buildings because bus times are unclear, which leads to delays and long waits.",
          features: [
            "Live tracking of buses and golf carts on a campus map.",
            "Quick or advance booking by choosing the current building, destination, and time.",
            "Separate interfaces for riders and drivers, with a list of past and upcoming bookings.",
          ],
        },
        3: {
          title: "Arabic Reviews Analysis",
          description:
            "An NLP project that analyzes Arabic customer reviews and extracts useful insights.",
          problem:
            "Most text analysis tools are built for English, so businesses struggle to make sense of reviews written in Arabic.",
          features: [
            "Cleans and prepares Arabic review text for analysis.",
            "Analyzes the reviews to find patterns and insights.",
            "Classifies reviews automatically.",
          ],
        },
        4: {
          title: "Waves Website",
          description:
            "A university project: a database-driven website for exploring Red Sea cruise packages and booking them online.",
          problem:
            "Cruise details, prices, and dates are often scattered across different sources, which makes comparing and booking harder.",
          features: [
            "Cruise packages load from a MySQL database with price, duration, and date.",
            "Online booking form that calculates the total and saves the reservation.",
            "Contact form that stores customer messages in the database.",
          ],
        },
        5: {
          title: "Thabbet App Design",
          statusLabel: "Quran Technology Challenge Participant",
          description:
            "A mobile app prototype that motivates Quran memorizers to review what they have memorized through gamification, developed for a competition organized by the University of Jeddah.",
          problem:
            "Many Quran memorizers find it hard to keep reviewing what they have memorized without motivation and follow-up.",
          features: [
            "A daily portion and group challenges with a leaderboard that encourages consistency.",
            "Short quizzes to test how well the memorized parts are retained.",
            "Reciting aloud to other users inside the app.",
          ],
        },
        6: {
          title: "UJEvents Desktop App",
          description:
            "A university project built specifically for the University of Jeddah: a Java desktop app connected to a database that brings campus events together in one place, with separate interfaces for students and staff.",
          problem:
            "Campus events are scattered, so students often miss them, and organizers have no single place to manage them and track registrations.",
          features: [
            "Students browse event details, register for upcoming events, and follow their registrations in one table, with duplicate registrations blocked.",
            "Staff add, edit, and delete events, view registration and attendance numbers, and export them to a file.",
            "A posts space where students share event news.",
          ],
        },
      },
    },

    experience: {
      label: "EXPERIENCE",
      titleStart: "Where I've",
      titleHighlight: "worked",
      intro: "A summer internship in the IT department at Aquat Food Industries.",
      period: "Summer 2025 · 200 hours",
      role: "IT Trainee",
      company: "Aquat Food Industries",
      skillsLabel: "SKILLS USED",
      showMore: "Show details",
      showLess: "Show less",
      points: [
        "Set up **10 PCs** end to end (Windows installation, domain join, software, and user accounts) and supported employees with software and hardware issues, on site and remotely.",
        "Enabled **multi-factor authentication for VPN access** on employee laptops, and assisted with migrating on-premises users to Microsoft Azure.",
        "Designed a **SharePoint site** for the IT department with resources, forms, and a training page for non-IT employees.",
        "Cleaned company device data and built a **Power BI dashboard** for workforce and device insights.",
        "Proposed **Jawab**, a Microsoft Teams chatbot that answers common IT questions to cut repeated requests to the IT team.",
      ],
      tags: [
        "IT Support",
        "Troubleshooting",
        "Windows Setup",
        "VPN & MFA",
        "SharePoint",
        "Power BI",
      ],
    },

    volunteering: {
      label: "VOLUNTEERING",
      titleStart: "Beyond the",
      titleHighlight: "classroom",
      intro:
        "Volunteer roles I took on remotely alongside my studies, in student clubs and community teams.",
      tag: "Volunteer",
      visitWebsite: "Visit website →",
      prev: "Previous",
      next: "Next",
      goTo: "Go to card",
      items: {
        1: {
          organization: "SMAIL",
          role: "Web Developer",
          period: "Nov 2025 — Present",
          points: [
            "Worked with the team to design and develop the website using HTML, CSS, and JavaScript.",
            "Configured the custom domain and handled deployment to make the site publicly available.",
            "Set up Google Search Console and indexing to improve search visibility.",
          ],
          tags: ["HTML", "CSS", "JavaScript", "Deployment", "SEO"],
        },
        2: {
          organization: "GDG on Campus UJ",
          role: "Project Manager",
          period: "Jan 2025 — May 2026",
          points: [
            "Reviewed announcements and deliverables before publishing to make sure they were accurate and complete.",
            "Prepared follow-up reports on the internal committees' progress and achievements.",
            "Proposed event ideas and served as vice lead for one of the chapter's events.",
          ],
          tags: ["Project Management", "Quality Review", "Reporting", "Event Planning"],
        },
        3: {
          organization: "Fakhar Team",
          role: "Event Planning Volunteer",
          period: "Nov 2024 — Dec 2025",
          points: [
            "Proposed ideas for the team's volunteer events in Jeddah as part of the ideas team.",
            "Planned events by preparing timelines and listing their requirements.",
            "Named Member of the Month twice in a row.",
          ],
          tags: ["Event Planning", "Ideation", "Scheduling", "Teamwork"],
        },
        4: {
          organization: "RIOT UJ",
          role: "Web Developer",
          period: "Nov 2024 — Sep 2025",
          points: [
            "Built the club's website with a teammate on Google Blogger.",
            "Customized the site's layout and styling with HTML and CSS.",
            "Configured the club's custom domain.",
          ],
          tags: ["HTML", "CSS", "Blogger", "Custom Domain", "Teamwork"],
        },
        5: {
          organization: "Imam Al-Shatibi Institute",
          role: "Volunteer Team Supervisor",
          period: "Aug 2020 — Dec 2020",
          points: [
            "Supervised a volunteer team building a database of associations and Quran centers across Saudi regions.",
            "Collected, organized, and cleaned data, including attendance records for the institute's training courses.",
            "Wrote a final report documenting the work completed and the challenges the team faced.",
          ],
          tags: ["Team Supervision", "Data Collection", "Data Cleaning", "Reporting"],
        },
      },
    },


    contact: {
      label: "CONTACT",
      titleStart: "Let's",
      titleHighlight: "Connect",
      intro: "Have a project in mind or an opportunity to discuss? I'd be happy to hear from you.",
      location: "Computer Science Graduate · Jeddah, Saudi Arabia",
      email: "Email",
      phone: "Phone",
      linkedinText: "Let's connect professionally",
      githubText: "Explore my projects",
      arrow: "↗",
    },

    footer: {
      name: "Fatima Lajam",
      tagline: "Building practical digital solutions",
      email: "Email",
      built: "Built with React",
    },
  },

  ar: {
    meta: {
      title: "فاطمة لعجم | مطوّرة برمجيات ودعم تقني",
      description:
        "فاطمة لعجم، خرّيجة علوم حاسب في جدة، مطوّرة برمجيات ودعم تقني. استعرض المشاريع والمهارات والخبرة والتطوع.",
    },

    nav: {
      name: "فاطمة لعجم",
      home: "الرئيسية",
      about: "نبذة",
      skills: "المهارات",
      projects: "المشاريع",
      experience: "الخبرة",
      volunteering: "التطوع",
      contact: "تواصل",
      switchTo: "EN",
      switchLabel: "Switch to English",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },

    hero: {
      intro: "أهلاً، أنا",
      firstName: "فاطمة",
      lastName: "لعجم",
      title: "مطوّرة برمجيات ودعم تقني",
      degree: "خرّيجة علوم حاسب من جامعة جدة",
      description:
        "أحوّل الأفكار إلى حلول رقمية تُحدث فرقًا حقيقيًا.",
      workButton: "استعرض أعمالي",
      contactButton: "تواصل معي",
      volunteerHours: "+400 ساعة تطوعية",
      volunteerOrgs: "مع 5 جهات",
      stats: [
        { number: "10+", label: "مشاريع في الويب وسطح المكتب والجوال والذكاء الاصطناعي" },
        { number: "15+", label: "تقنية وأداة في تقنية المعلومات وتطوير البرمجيات" },
        { number: "400+", label: "ساعة تطوعية مع 5 جهات" },
      ],
    },
    about: {
      label: "نبذة",
      titleStart: "نبذة",
      titleHighlight: "عني",
      badge: "مرتبة الشرف الأولى",
      location: "جدة، المملكة العربية السعودية",
      focusTitle: "مجالاتي",
      focus: [
        { name: "تطوير الويب", note: "تجارب رقمية تفاعلية" },
        { name: "الذكاء الاصطناعي والبيانات", note: "أنظمة ذكية مبنية على البيانات" },
        { name: "الدعم التقني للمؤسسات", note: "الأنظمة والوصول الآمن والمستخدمون" },
      ],
      text: [
        "خرّيجة علوم حاسب من جامعة جدة، أعمل حيث تلتقي ",
        { highlight: "البرمجيات والذكاء الاصطناعي وأنظمة المؤسسات" },
        ". أبني ",
        { highlight: "منصات ويب حديثة وأدوات مدعومة بالذكاء الاصطناعي" },
        "، تسندها خبرة ميدانية في تشغيل الأنظمة التقنية ودعم مستخدميها.",
      ],
    },

    skills: {
      label: "المهارات",
      titleStart: "أدواتي",
      titleHighlight: "التقنية",
      intro: "الأدوات والتقنيات التي أستخدمها في الدعم التقني وتطوير البرمجيات.",
      groups: {
        it: "تقنية المعلومات والأنظمة",
        dev: "تطوير البرمجيات",
      },
    },

    projects: {
      label: "أعمالي",
      titleStart: "مشاريع",
      titleHighlight: "مختارة",
      intro: "مواقع وتطبيقات ومشاريع ذكاء اصطناعي عملتُ على تصميمها وتطويرها.",
      categories: {
        all: "الكل",
        ai: "الذكاء الاصطناعي",
        web: "تطوير المواقع",
        apps: "التطبيقات وتصميم الواجهات",
      },
      viewProject: "استعرض المشروع",
      code: "الكود",
      readMore: "اقرأ المزيد ←",
      readLess: "عرض أقل ↑",
      problemLabel: "المشكلة",
      featuresLabel: "أبرز المميزات",
      showMore: "عرض المزيد من المشاريع",
      showLess: "عرض مشاريع أقل",
      items: {
        7: {
          title: "MinerX",
          awardLabel: "المركز الأول · SPACETHON",
          description:
            "نموذج أولي لمنصة تحلل صور الأقمار الصناعية بالذكاء الاصطناعي، وتعرض المواقع المرجّح احتواؤها على معادن على خريطة جيولوجية تفاعلية.",
          problem:
            "التنقيب التقليدي عن المعادن بطيء ومكلف، والحفر غير المخطّط يستنزف الموارد ويضر بالبيئة.",
          features: [
            "تحلل صور الأقمار الصناعية وتعرض المواقع المحتملة للمعادن على خريطة تفاعلية.",
            "توضّح سبب ترشيح كل موقع باستخدام الذكاء الاصطناعي التفسيري (XAI).",
            "تقيّم الاستدامة والأثر البيئي لكل منطقة قبل بدء الحفر.",
          ],
        },
        8: {
          title: "موقع SMAIL",
          description:
            "الموقع الرسمي ثنائي اللغة لبرنامج SMAIL للأبحاث في الذكاء الاصطناعي الطبي تحت إشراف سدايا، طُوّر بالتعاون مع الفريق.",
          problem:
            "كان الموقع بسيطًا ويحتاج إلى إضافات جديدة وتحسين في الواجهة.",
          features: [
            "نسخة عربية وإنجليزية مع زر للتبديل بين اللغتين.",
            "خريطة تفاعلية لمناطق المملكة توضّح مشاركة الطلاب في كل منطقة.",
            "أقسام للتقديم للطلاب والمرشدين توضّح حالة كل دفعة، مع صفحات للأخبار والمنشورات والأسئلة الشائعة.",
          ],
        },
        9: {
          title: "تطبيق بك نحيا",
          statusLabel: "قيد التطوير",
          description:
            "تطبيق جوال مخصص لأذكار الصباح والمساء فقط، بتجربة عصرية محفّزة على المداومة. يعمل بالكامل دون إنترنت.",
          problem:
            "كثير من تطبيقات الأذكار قديمة التصميم ومزدحمة بالمحتوى، ولا تساعد المستخدم على متابعة التزامه اليومي.",
          features: [
            "واجهة عربية كاملة (RTL) بتصميم مستوحى من مشهد الشروق، مرسوم برمجيًا.",
            "عرض الأذكار في بطاقات مع عدّاد باللمس، وانتقال تلقائي للذكر التالي.",
            "حفظ التقدّم اليومي تلقائيًا، مع خط تقدّم متحرك واهتزاز تفاعلي.",
          ],
        },
        10: {
          title: "موقع نادي لياقة",
          description:
            "موقع ثنائي اللغة بُني لنادٍ رياضي نسائي في جدة وخاص بمشتركاته، ويضم مكتبة تمارين ودليل تغذية وتحديًا رياضيًا.",
          problem:
            "احتاج النادي مكانًا واحدًا يقدّم فيه لمشتركاته التمارين والتغذية والتحفيز، ويدير فيه تحدياته الرياضية إلكترونيًا.",
          features: [
            "تفعيل الحساب برقم العضوية ورقم الجوال، والمحتوى يظهر للمشتركات الفعّالات فقط.",
            "جلسات تحدٍّ رياضي مؤقّتة تمنح نقاطًا، مع لوحة ترتيب مباشرة.",
            "لوحة تحكم للمدربين لاعتماد الكلاسات وإدارة المشتركات ومتابعة الترتيب.",
          ],
        },
        11: {
          title: "تقييم: ملخّص مراجعات Google Maps",
          description:
            "إضافة لمتصفح Chrome تلخّص مراجعات الأماكن في Google Maps بالذكاء الاصطناعي وباللهجة السعودية، بضغطة زر.",
          problem:
            "بعض الأماكن في Google Maps لها مئات المراجعات، وقراءتها كلها لاختيار فندق أو مطعم تأخذ وقتًا طويلًا.",
          features: [
            "تضيف زر التلخيص مباشرة داخل قسم المراجعات في Google Maps.",
            "تجمع المراجعات من الصفحة وترسلها إلى Gemini AI عبر سيرفر Node.js و Express.",
            "تعرض خلاصة سريعة ونقاط القوة والضعف وتقييم السعر، مع أفضل الأطباق للمطاعم.",
          ],
        },
        1: {
          title: "Fake Reveal",
          awardLabel: "المركز الأول · مشاريع تخرج علوم الحاسب",
          description:
            "مشروع تخرجي: نموذج ذكاء اصطناعي تم تدريبه على كشف مقاطع الفيديو المزيّفة بتقنية التزييف العميق، من خلال تحليل حركة الشفاه والصوت معًا، بدقة 95.73%. والنموذج مرتبط بمنصة ويب تتيح رفع المقطع وعرض النتيجة.",
          problem:
            "أصبح تمييز مقاطع التزييف العميق بالعين أصعب، والمحتوى المزيّف ينتشر بسرعة. يحتاج الناس طريقة سهلة للتحقق من صحة المقطع.",
          features: [
            "يقارن النموذج الكلام المقروء من حركة الشفاه (AV-HuBERT) بالكلام المسموع (Whisper).",
            "يحلل خصائص الصوت لاكتشاف الأصوات المولّدة بالذكاء الاصطناعي، ثم يجمع المؤشرات في نموذج FT-Transformer لإصدار النتيجة.",
            "تعرض المنصة النتيجة ونسبتها، وتظلّل بالأحمر الأجزاء التي لا يتطابق فيها الكلام مع حركة الشفاه.",
          ],
        },
        2: {
          title: "تصميم تطبيق UJRide",
          statusLabel: "اختير لمعرض \"واجهاتنا تحكي\"",
          description:
            "مشروع جامعي صُمّم خصيصًا لجامعة جدة: تصميم تطبيق جوال لحجز التنقّل داخل الحرم الجامعي بحافلات الجامعة وسيارات الجولف.",
          problem:
            "تعاني كثير من الطالبات من صعوبة التنقّل بين مباني الجامعة لعدم وضوح مواعيد الحافلات، مما يسبب التأخير وطول الانتظار.",
          features: [
            "تتبّع لحظي لحركة الحافلات وسيارات الجولف على خريطة الحرم الجامعي.",
            "حجز سريع أو مسبق باختيار المبنى الحالي والوجهة والوقت.",
            "واجهتان منفصلتان للراكب والقائد، مع قائمة بالحجوزات السابقة والقادمة.",
          ],
        },
        3: {
          title: "تحليل المراجعات العربية",
          description:
            "مشروع في معالجة اللغة الطبيعية يحلل مراجعات العملاء باللغة العربية ويستخرج منها رؤى مفيدة.",
          problem:
            "معظم أدوات تحليل النصوص مبنية للإنجليزية، فيصعب على الشركات فهم المراجعات المكتوبة بالعربية.",
          features: [
            "تنظيف نصوص المراجعات العربية وتهيئتها للتحليل.",
            "تحليل المراجعات لاستخراج الأنماط والرؤى.",
            "تصنيف المراجعات تلقائيًا.",
          ],
        },
        4: {
          title: "موقع Waves",
          description:
            "مشروع جامعي لموقع مرتبط بقاعدة بيانات، يتيح استكشاف باقات الرحلات البحرية على ساحل البحر الأحمر وحجزها إلكترونيًا.",
          problem:
            "تتوزّع معلومات الرحلات البحرية وأسعارها ومواعيدها بين أكثر من مصدر، مما يصعّب المقارنة بينها والحجز.",
          features: [
            "تُعرض باقات الرحلات من قاعدة بيانات MySQL مع السعر والمدة والتاريخ.",
            "نموذج حجز إلكتروني يحسب المبلغ الإجمالي ويحفظ الحجز.",
            "نموذج تواصل يحفظ رسائل العملاء في قاعدة البيانات.",
          ],
        },
        5: {
          title: "تصميم تطبيق ثبّت",
          statusLabel: "شارك في تحدي التقنية في خدمة القرآن الكريم",
          description:
            "نموذج تطبيق جوال يحفّز حفظة القرآن الكريم على مراجعة محفوظهم باستخدام التلعيب، طُوّر ضمن مسابقة نظّمتها جامعة جدة.",
          problem:
            "يصعب على كثير من حفظة القرآن الكريم الاستمرار على مراجعة محفوظهم دون تحفيز ومتابعة.",
          features: [
            "ورد يومي وتحديات جماعية مع لوحة ترتيب تشجّع على الاستمرار.",
            "اختبارات قصيرة لقياس إتقان المحفوظ.",
            "تسميع صوتي للآخرين داخل التطبيق.",
          ],
        },
        6: {
          title: "تطبيق UJEvents لسطح المكتب",
          description:
            "مشروع جامعي صُمّم خصيصًا لجامعة جدة: تطبيق سطح مكتب بلغة Java مرتبط بقاعدة بيانات، يجمع فعاليات الجامعة في مكان واحد، بواجهة للطلاب وأخرى للموظفين.",
          problem:
            "فعاليات الجامعة متفرقة، فتفوت الطلاب كثيرًا، ولا يجد المنظمون مكانًا واحدًا لإدارتها ومتابعة التسجيل فيها.",
          features: [
            "يتصفح الطالب الفعاليات بتفاصيلها، ويسجّل في القادمة منها، ويتابع تسجيلاته في جدول واحد، مع منع التسجيل المكرر.",
            "يضيف الموظف الفعاليات ويعدّلها ويحذفها، ويطّلع على أعداد المسجلين والحضور ويصدّرها في ملف.",
            "مساحة منشورات يتشارك فيها الطلاب أخبار الفعاليات.",
          ],
        },
      },
    },

    experience: {
      label: "الخبرة",
      titleStart: "خبرتي",
      titleHighlight: "العملية",
      intro: "تدريب صيفي في قسم تقنية المعلومات بشركة أقوات للصناعات الغذائية.",
      period: "صيف 2025 · 200 ساعة",
      role: "متدربة تقنية معلومات",
      company: "أقوات للصناعات الغذائية",
      skillsLabel: "المهارات المستخدمة",
      showMore: "عرض التفاصيل",
      showLess: "عرض أقل",
      points: [
        "جهّزت **10 أجهزة كمبيوتر** بالكامل (تثبيت Windows، والربط بالدومين، والبرامج، وحسابات المستخدمين)، وقدّمت الدعم الفني للموظفين في مشاكل البرامج والأجهزة حضوريًا وعن بُعد.",
        "فعّلت **التحقق متعدد العوامل (MFA) للاتصال عبر VPN** على الأجهزة المحمولة للموظفين، وشاركت في نقل حسابات المستخدمين من الخوادم المحلية إلى Microsoft Azure.",
        "صمّمت **موقع SharePoint** لقسم تقنية المعلومات يضم الموارد والنماذج وصفحة تدريبية للموظفين من خارج القسم.",
        "نظّفت بيانات أجهزة الشركة وبنيت **لوحة Power BI** تعرض مؤشرات القوى العاملة والأجهزة.",
        "اقترحت **«جواب»**، شات بوت على Microsoft Teams يجيب عن الأسئلة التقنية الشائعة لتقليل الطلبات المتكررة على قسم تقنية المعلومات.",
      ],
      tags: [
        "الدعم الفني",
        "حل المشكلات التقنية",
        "تجهيز Windows",
        "VPN & MFA",
        "SharePoint",
        "Power BI",
      ],
    },

    volunteering: {
      label: "التطوع",
      titleStart: "أبعد من",
      titleHighlight: "الدراسة",
      intro: "أدوار تطوعية شاركت فيها عن بُعد إلى جانب دراستي، في أندية طلابية وفرق مجتمعية.",
      tag: "تطوع",
      visitWebsite: "زيارة الموقع ←",
      prev: "السابق",
      next: "التالي",
      goTo: "الانتقال إلى البطاقة",
      items: {
        1: {
          organization: "SMAIL",
          role: "مطوّرة ويب",
          period: "نوفمبر 2025 — الآن",
          points: [
            "شاركت مع الفريق في تصميم الموقع وتطويره باستخدام HTML و CSS و JavaScript.",
            "ربطت النطاق الخاص وتولّيت النشر ليصبح الموقع متاحًا للجميع.",
            "أعددت Google Search Console وأرشفة الصفحات لتحسين الظهور في نتائج البحث.",
          ],
          tags: ["HTML", "CSS", "JavaScript", "النشر", "SEO"],
        },
        2: {
          organization: "GDG on Campus UJ",
          role: "مديرة مشاريع",
          period: "يناير 2025 — مايو 2026",
          points: [
            "راجعت الإعلانات والمخرجات قبل نشرها للتأكد من دقتها واكتمالها.",
            "أعددت تقارير متابعة لتقدّم اللجان الداخلية وإنجازاتها.",
            "اقترحت أفكارًا للفعاليات، وكنت نائبة القائدة في إحدى فعاليات النادي.",
          ],
          tags: ["إدارة المشاريع", "مراجعة الجودة", "إعداد التقارير", "تخطيط الفعاليات"],
        },
        3: {
          organization: "فريق فخر التطوعي",
          role: "متطوعة في تخطيط الفعاليات",
          period: "نوفمبر 2024 — ديسمبر 2025",
          points: [
            "اقترحت أفكارًا لفعاليات الفريق التطوعية في جدة ضمن فريق الأفكار.",
            "خطّطت للفعاليات بإعداد الجداول الزمنية وتحديد متطلباتها.",
            "حصلت على لقب نجمة الشهر مرتين متتاليتين.",
          ],
          tags: ["تخطيط الفعاليات", "توليد الأفكار", "الجدولة", "العمل الجماعي"],
        },
        4: {
          organization: "RIOT UJ",
          role: "مطوّرة ويب",
          period: "نوفمبر 2024 — سبتمبر 2025",
          points: [
            "بنيت موقع النادي مع زميلة على منصة Google Blogger.",
            "عدّلت تصميم الموقع وتنسيقه باستخدام HTML و CSS.",
            "ربطت النطاق الخاص بالنادي.",
          ],
          tags: ["HTML", "CSS", "Blogger", "ربط النطاق", "العمل الجماعي"],
        },
        5: {
          organization: "معهد الإمام الشاطبي",
          role: "مشرفة فريق تطوعي",
          period: "أغسطس 2020 — ديسمبر 2020",
          points: [
            "أشرفت على فريق تطوعي مسؤول عن جمع وإعداد قاعدة بيانات للجمعيات والدور في مختلف مناطق المملكة.",
            "شاركت في جمع البيانات وتنظيمها وتنقيحها، بما في ذلك بيانات حضور الدورات التدريبية التي يقدمها المعهد.",
            "أعددت تقريرًا ختاميًا يوثّق الأعمال المنجزة والتحديات التي واجهها الفريق.",
          ],
          tags: ["الإشراف على الفرق", "جمع البيانات", "تنقيح البيانات", "إعداد التقارير"],
        },
      },
    },


    contact: {
      label: "تواصل",
      titleStart: "لنبقَ",
      titleHighlight: "على تواصل",
      intro: "لديك مشروع أو فرصة تودّ مناقشتها؟ يسعدني تواصلك.",
      location: "خريجة علوم حاسب · جدة، المملكة العربية السعودية",
      email: "البريد الإلكتروني",
      phone: "الجوال",
      linkedinText: "لنتواصل مهنيًا",
      githubText: "استكشف مشاريعي",
      arrow: "↖",
    },

    footer: {
      name: "فاطمة لعجم",
      tagline: "أبني حلولًا رقمية عملية",
      email: "البريد",
      built: "صُمّم باستخدام React",
    },
  },
};
