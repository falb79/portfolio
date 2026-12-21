// All site text lives here, in English (en) and Arabic (ar).
// To change a sentence, edit it in both languages below.
// Images, links and technologies stay in each component, matched by id.

export const content = {
  en: {
    meta: {
      title: "Fatima Lajam Portfolio",
    },

    nav: {
      name: "Fatima Lajam",
      home: "Home",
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
        "A Computer Science graduate from the University of Jeddah, working in software development and IT support. I turn ideas into real, working solutions.",
      contactButton: "Contact Me",
      stats: [
        { number: "10+", label: "Projects across web, desktop, mobile and AI" },
        { number: "15+", label: "Technologies and tools across IT and software development" },
        { number: "400+", label: "Volunteer hours with 5 organizations" },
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
      intro:
        "A collection of projects I've built across web development, design, systems, and data.",
      categories: {
        all: "All",
        dev: "Software Development",
        data: "Data & AI",
        design: "UI/UX",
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
            "An AI platform that analyzes satellite imagery to find sites likely to contain minerals, before any costly fieldwork begins.",
          problem:
            "Traditional mineral exploration in Saudi Arabia takes a long time and comes at a high cost, because sites are checked in the field before knowing if they are promising.",
          features: [
            "Analyzes satellite imagery with AI to spot areas likely to contain minerals.",
            "Narrows down where to explore before any fieldwork starts.",
            "Uses explainable AI, so it shows why a site was flagged, not just the result.",
          ],
        },
        8: {
          title: "SMAIL Website",
          description:
            "The live, bilingual website of SMAIL, a medical AI research program under SDAIA. I designed and built it.",
          problem:
            "The program needed one public place to explain what it does and bring in students, mentors, and sponsors from across Saudi Arabia and abroad.",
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
            "People who want to keep up with their morning and evening adhkar often find apps that feel dated, are crowded with extra content, or need an internet connection.",
          features: [
            "Full Arabic (RTL) interface with a sunrise scene drawn in code.",
            "Adhkar shown as cards with a tap counter that moves to the next one automatically.",
            "Animated progress line, haptic feedback, and long-press to undo.",
          ],
        },
        10: {
          title: "Fitness Club Website",
          description:
            "A bilingual, members-only website for a fitness club in Jeddah, with an exercise library, a nutrition guide, and a workout challenge with a live leaderboard.",
          problem:
            "The club wanted one place to give its members exercises, nutrition guidance, and motivation, and to run its workout challenges online.",
          features: [
            "Members activate their account with their membership number and phone, and only active members can see the content.",
            "Timed workout challenge sessions that earn points, with a leaderboard that shows nicknames instead of real names.",
            "Admin dashboard for coaches to approve classes, manage members, and follow the rankings.",
          ],
        },
        11: {
          title: "Taqeem: Google Maps Review Summarizer",
          description:
            "A Chrome extension that turns hundreds of Google Maps reviews into a short AI summary in a friendly Saudi dialect, with one click.",
          problem:
            "Places on Google Maps can have hundreds of reviews, and reading them to decide on a hotel or restaurant takes a long time.",
          features: [
            "Adds a summary button right inside the Google Maps reviews section.",
            "Collects the reviews on the page and sends them to Gemini AI through a Node.js and Express server.",
            "Shows a clean summary in Saudi dialect with the main strengths and weaknesses.",
          ],
        },
        1: {
          title: "Fake Reveal",
          awardLabel: "1st Place · CS Graduation Projects",
          description:
            "My graduation project: a web platform that detects deepfake videos. Our trained model reached about 94% accuracy.",
          problem:
            "Deepfake videos are getting harder to spot by eye, and fake media spreads fast. People need a simple way to check whether a video is real.",
          features: [
            "Detects deepfake videos by checking whether lip movements match the audio, using lip-reading and speech-to-text models.",
            "Upload an MP4 or MOV video and get a real or fake result with a confidence score.",
          ],
        },
        2: {
          title: "UJRide App Design",
          description:
            "A mobile app design for booking campus rides at the University of Jeddah.",
          problem:
            "Getting between buildings on a large campus wastes time, and students don't know when the next ride is coming.",
          features: [
            "Book a ride by choosing your current building, destination, and time.",
            "Interactive campus map that shows where the vehicles are.",
            "Separate sign-in for riders and drivers, with a list of past and upcoming bookings.",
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
            "A website for a Saudi cruise company where customers explore cruise packages and book a trip.",
          problem:
            "Customers need one clear place to discover cruise destinations along the Saudi coast and book a trip without calling or visiting.",
          features: [
            "Cruise packages load from a MySQL database with price, duration, and date.",
            "Online booking form that calculates the total and saves the reservation.",
            "Contact form that stores customer messages in the database.",
          ],
        },
        5: {
          title: "Thabbet App Design",
          description:
            "A mobile app design that helps users revise the Quran and stay consistent.",
          problem:
            "Keeping up with Quran revision alone is hard, and many people lose consistency after a few days.",
          features: [
            "Daily revision portion with a visual progress goal to keep going.",
            "Group revision challenges that users can join.",
            "Leaderboard that rewards consistency and motivates users.",
          ],
        },
        6: {
          title: "UJEvents Desktop App",
          description:
            "A desktop app where students and staff create, manage, and join events on campus.",
          problem:
            "Campus events are scattered, so students often miss them and organizers have no single place to manage them.",
          features: [
            "Sign up and log in with a personal account.",
            "Create events and manage their details.",
            "Browse campus events and join them.",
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
      points: [
        "Set up 10 PCs end to end (Windows installation, domain join, software, and user accounts) and supported employees with software and hardware issues, on site and remotely.",
        "Enabled multi-factor authentication for VPN access on employee laptops, and assisted with migrating on-premises users to Microsoft Azure.",
        "Designed a SharePoint site for the IT department with resources, forms, and a training page for non-IT employees.",
        "Cleaned company device data and built a Power BI dashboard for workforce and device insights.",
        "Proposed Jawab, a Microsoft Teams chatbot that answers common IT questions to cut repeated requests to the IT team.",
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
            "Designed the website, then developed it using HTML, CSS, and JavaScript.",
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
      title: "فاطمة لعجم | معرض الأعمال",
    },

    nav: {
      name: "فاطمة لعجم",
      home: "الرئيسية",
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
        "خرّيجة علوم حاسب من جامعة جدة، أعمل في تطوير البرمجيات والدعم التقني، وأصنع من الفكرة حلاً يُرى أثره.",
      contactButton: "تواصل معي",
      stats: [
        { number: "10+", label: "مشاريع في الويب وسطح المكتب والجوال والذكاء الاصطناعي" },
        { number: "15+", label: "تقنية وأداة في تقنية المعلومات وتطوير البرمجيات" },
        { number: "400+", label: "ساعة تطوعية مع 5 جهات" },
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
      intro: "مجموعة من المشاريع التي عملت عليها في تطوير الويب والتصميم والأنظمة وتحليل البيانات.",
      categories: {
        all: "الكل",
        dev: "تطوير البرمجيات",
        data: "البيانات والذكاء الاصطناعي",
        design: "UI/UX",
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
            "منصة تستخدم الذكاء الاصطناعي لتحليل صور الأقمار الصناعية وتحديد المواقع المرجّح احتواؤها على معادن، قبل بدء أي عمل ميداني مكلف.",
          problem:
            "يستغرق التنقيب التقليدي عن المعادن في السعودية وقتًا طويلًا وتكلفة عالية، لأن المواقع تُفحص ميدانيًا قبل معرفة إن كانت واعدة.",
          features: [
            "تحلل صور الأقمار الصناعية بالذكاء الاصطناعي لتحديد المناطق المرجّح احتواؤها على معادن.",
            "تضيّق نطاق البحث قبل بدء أي عمل ميداني.",
            "تستخدم ذكاءً اصطناعيًا قابلًا للتفسير، فتوضّح سبب ترشيح الموقع وليس النتيجة فقط.",
          ],
        },
        8: {
          title: "موقع SMAIL",
          description:
            "الموقع الرسمي لبرنامج SMAIL للأبحاث في الذكاء الاصطناعي الطبي تحت إشراف سدايا، موقع حي وثنائي اللغة صمّمته وطوّرته.",
          problem:
            "احتاج البرنامج مكانًا عامًا واحدًا يعرّف به ويستقطب الطلاب والمرشدين والرعاة من داخل المملكة وخارجها.",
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
            "من يريد المداومة على أذكار الصباح والمساء يجد كثيرًا من التطبيقات تقليدية التصميم أو مزدحمة بالمحتوى الإضافي، أو تحتاج اتصالًا بالإنترنت.",
          features: [
            "واجهة عربية كاملة (RTL) بتصميم مستوحى من مشهد الشروق، مرسوم برمجيًا.",
            "عرض الأذكار في بطاقات مع عدّاد باللمس، وانتقال تلقائي للذكر التالي.",
            "خط تقدّم متحرك، واهتزاز تفاعلي، وتراجع بالضغط المطوّل.",
          ],
        },
        10: {
          title: "موقع نادي لياقة",
          description:
            "موقع ثنائي اللغة خاص بمشتركي نادي لياقة في جدة، فيه مكتبة تمارين ودليل تغذية وتحدٍّ رياضي بلوحة ترتيب مباشرة.",
          problem:
            "احتاج النادي مكانًا واحدًا يقدّم فيه لمشتركيه التمارين والتغذية والتحفيز، ويدير فيه تحدياته الرياضية إلكترونيًا.",
          features: [
            "تفعيل الحساب برقم العضوية ورقم الجوال، والمحتوى يظهر للمشتركين الفعّالين فقط.",
            "جلسات تحدٍّ رياضي مؤقّتة تمنح نقاطًا، مع لوحة ترتيب تعرض أسماء مستعارة بدل الأسماء الحقيقية.",
            "لوحة تحكم للمدربين لاعتماد الكلاسات وإدارة المشتركين ومتابعة الترتيب.",
          ],
        },
        11: {
          title: "تقييم: ملخّص مراجعات Google Maps",
          description:
            "إضافة لمتصفح Chrome تحوّل مئات المراجعات في Google Maps إلى ملخّص قصير بالذكاء الاصطناعي وباللهجة السعودية، بضغطة زر.",
          problem:
            "بعض الأماكن في Google Maps لها مئات المراجعات، وقراءتها كلها لاختيار فندق أو مطعم تأخذ وقتًا طويلًا.",
          features: [
            "تضيف زر التلخيص مباشرة داخل قسم المراجعات في Google Maps.",
            "تجمع المراجعات من الصفحة وترسلها إلى Gemini AI عبر سيرفر Node.js و Express.",
            "تعرض ملخّصًا مرتبًا باللهجة السعودية يوضّح أبرز الإيجابيات والسلبيات.",
          ],
        },
        1: {
          title: "Fake Reveal",
          awardLabel: "المركز الأول · مشاريع تخرج علوم الحاسب",
          description:
            "مشروع تخرجي: منصة ويب تكشف مقاطع الفيديو المزيّفة بتقنية التزييف العميق، وحقق النموذج بعد تدريبه دقة تقارب 94%.",
          problem:
            "أصبح تمييز مقاطع التزييف العميق بالعين أصعب، والمحتوى المزيّف ينتشر بسرعة. يحتاج الناس طريقة سهلة للتحقق من صحة المقطع.",
          features: [
            "تكشف الفيديو المزيّف بالتحقق من تطابق حركة الشفاه مع الصوت، باستخدام نماذج قراءة الشفاه وتحويل الكلام إلى نص.",
            "ارفع فيديو بصيغة MP4 أو MOV واحصل على النتيجة (حقيقي أو مزيّف) مع نسبة الثقة.",
          ],
        },
        2: {
          title: "تصميم تطبيق UJRide",
          description:
            "تصميم تطبيق جوال لحجز مشاوير التنقّل داخل جامعة جدة.",
          problem:
            "التنقّل بين المباني في حرم جامعي كبير يضيّع الوقت، والطلاب لا يعرفون متى تصل الرحلة القادمة.",
          features: [
            "حجز مشوار باختيار المبنى الحالي والوجهة ووقت الوصول.",
            "خريطة تفاعلية للحرم الجامعي توضّح أماكن المركبات.",
            "تسجيل دخول منفصل للراكب والقائد، مع قائمة بالحجوزات السابقة والقادمة.",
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
            "موقع لشركة رحلات بحرية سعودية، يستكشف فيه العملاء باقات الرحلات ويحجزون رحلتهم.",
          problem:
            "يحتاج العملاء مكانًا واحدًا واضحًا لاكتشاف وجهات الرحلات البحرية على الساحل السعودي وحجزها دون اتصال أو زيارة.",
          features: [
            "تُعرض باقات الرحلات من قاعدة بيانات MySQL مع السعر والمدة والتاريخ.",
            "نموذج حجز إلكتروني يحسب المبلغ الإجمالي ويحفظ الحجز.",
            "نموذج تواصل يحفظ رسائل العملاء في قاعدة البيانات.",
          ],
        },
        5: {
          title: "تصميم تطبيق ثبّت",
          description:
            "تصميم تطبيق جوال يساعد المستخدمين على مراجعة القرآن الكريم والاستمرار عليها.",
          problem:
            "الاستمرار في مراجعة القرآن بشكل فردي صعب، وكثير من الناس يفقدون الانتظام بعد أيام.",
          features: [
            "ورد مراجعة يومي مع هدف مرئي يحفّز على الاستمرار.",
            "تحديات مراجعة جماعية ينضم إليها المستخدمون.",
            "قائمة للمنجزين تكافئ الانتظام وتحفّز المستخدمين.",
          ],
        },
        6: {
          title: "تطبيق UJEvents لسطح المكتب",
          description:
            "تطبيق سطح مكتب للطلاب والموظفين لإنشاء الفعاليات وإدارتها والمشاركة فيها داخل الجامعة.",
          problem:
            "فعاليات الجامعة متفرقة، فيفوّتها الطلاب كثيرًا، ولا يجد المنظمون مكانًا واحدًا لإدارتها.",
          features: [
            "إنشاء حساب شخصي وتسجيل الدخول.",
            "إنشاء الفعاليات وإدارة تفاصيلها.",
            "تصفّح فعاليات الجامعة والتسجيل فيها.",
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
      points: [
        "جهّزت 10 أجهزة كمبيوتر بالكامل (تثبيت Windows، والربط بالدومين، والبرامج، وحسابات المستخدمين)، وقدّمت الدعم الفني للموظفين في مشاكل البرامج والأجهزة حضوريًا وعن بُعد.",
        "فعّلت التحقق متعدد العوامل (MFA) للاتصال عبر VPN على الأجهزة المحمولة للموظفين، وشاركت في نقل حسابات المستخدمين من الخوادم المحلية إلى Microsoft Azure.",
        "صمّمت موقع SharePoint لقسم تقنية المعلومات يضم الموارد والنماذج وصفحة تدريبية للموظفين من خارج القسم.",
        "نظّفت بيانات أجهزة الشركة وبنيت لوحة Power BI تعرض مؤشرات القوى العاملة والأجهزة.",
        "اقترحت «جواب»، شات بوت على Microsoft Teams يجيب عن الأسئلة التقنية الشائعة لتقليل الطلبات المتكررة على قسم تقنية المعلومات.",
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
            "صمّمت الموقع ثم طوّرته باستخدام HTML و CSS و JavaScript.",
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
