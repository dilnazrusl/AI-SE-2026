/* ALL visible text lives here (content is separate from presentation).
   Set your public e-mail / GitHub below; empty values hide the buttons. */
var CONTACT = {
  email: '',   // e.g. 'name@gmail.com' (use an address you are happy to make public)
  github: ''   // e.g. 'https://github.com/your-username'
};

var I18N = {
  ru: {
    initial: 'Д',
    page_title: 'Русланова Дильназ — персональный сайт',
    meta_description: 'Русланова Дильназ, студентка 2 курса специальности «Информационные системы» в КБТУ. Образование, навыки, проекты и планы.',
    skip: 'Перейти к содержимому', menu: 'Открыть меню', lang_label: 'Язык', photo_alt: 'Фотография Русландовой Дильназ',
    brand: 'Русланова Дильназ',
    nav_education: 'Образование', nav_subjects: 'Предметы', nav_skills: 'Навыки', nav_interests: 'Интересы',
    nav_projects: 'Проекты', nav_plans: 'Планы', nav_contact: 'Контакты',
    hero_title: 'Привет, я Дильназ',
    hero_text: 'Студентка 2 курса КБТУ, специальность «Информационные системы». Мне интересны бэкенд-разработка, базы данных и кибербезопасность, а ещё мой инженерный бэкграунд из колледжа.',
    hero_cta: 'Связаться со мной',
    education_h: 'Образование',
    edu_uni_h: 'КБТУ, 2025–2028',
    edu_uni_p: 'Казахстанско-Британский технический университет. Специальность: «Информационные системы». Сейчас — 2 курс.',
    edu_col_h: 'Higher College APEC PetroTechnic, 2021–2025',
    edu_col_p: 'Колледж в Атырау. Инженерная база: автоматизация технологических процессов (АСУ ТП) и контроллеры.',
    edu_school_h: 'Лицей № 17, Атырау, 2012–2021',
    edu_school_p: 'Окончила 9 классов, после чего поступила в колледж.',
    subjects_h: 'Профильные предметы',
    subjects: [
      { title: 'Базы данных', text: 'Проектирование реляционных схем (ER-диаграммы), сложные SQL-запросы, хранимые процедуры (PL/pgSQL), подключение облачных БД к веб-приложениям.' },
      { title: 'Программирование на Go и алгоритмы', text: 'Разработка на Go: работа с памятью и конкурентность. Оптимизация алгоритмов и структур данных для задач на производительность.' },
      { title: 'Кибербезопасность и сети', text: 'Анализ сетевого трафика в Wireshark, настройка межсетевых экранов и списков контроля доступа (ACL), поиск базовых веб-уязвимостей (SQLi, XSS).' },
      { title: 'ИТ-инфраструктура и администрирование Linux', text: 'Настройка корпоративных Linux-систем (openEuler), контейнеры, дисковые массивы (LVM), проектирование сетей в Cisco Packet Tracer.' },
      { title: 'Статистика и анализ данных', text: 'Обработка выборок, проверка статистических гипотез и визуализация данных на языке R в RStudio.' }
    ],
    skills_h: 'Навыки',
    skills: [
      { title: 'Языки программирования и запросов', text: 'Python (средний), Go (средний), SQL / PostgreSQL (средний), R / RStudio (средний), C++ (базовый), MATLAB (продвинутый).' },
      { title: 'Инфраструктура, ОС и безопасность', text: 'Linux (openEuler), Docker / iSulad, Git / GitHub, Cisco Packet Tracer, Wireshark, основы веб-безопасности (OWASP, SQLi, XSS).' },
      { title: 'Промышленная автоматизация (колледж)', text: 'PLC, HMI, SCADA (базовый), DCS (средний), Siemens LOGO! Soft Comfort, Owen Logic, FBD / LAD / SFC (продвинутый), чтение электрических схем.' },
      { title: 'Инструменты и 3D', text: 'Blender (продвинутый), MS Office (Word, Excel, PowerPoint), Streamlit, pgAdmin.' },
      { title: 'Языки', text: 'Казахский — родной, русский — свободно, английский — средний уровень (Intermediate).' }
    ],
    certs_h: 'Сертификаты и курсы',
    certs_note: 'Здесь указаны только названия; сами документы не публикуются.',
    certs: [
      { title: 'Stepik и CyberED — «Профессия — Белый Хакер», 2026', text: 'Окончен с отличием (100 %): поиск веб-уязвимостей и основы информационной безопасности.' },
      { title: 'Huawei ICT Academy — HCIA-openEuler V1.0, 2026', text: 'Практические навыки администрирования Linux-систем openEuler и серверной инфраструктуры.' },
      { title: 'Johns Hopkins University (Coursera), 2026', text: 'Calculus through Data & Modelling: Techniques of Integration — интегральное исчисление для анализа данных и моделирования.' },
      { title: 'FinIQ 2026 (АФМ РК)', text: 'Участие в республиканском диктанте по финансовой безопасности: основы AML/KYC и защиты от финансового мошенничества.' },
      { title: 'КБТУ / UniX', text: 'Computer Architecture, Calculus I, Life Skills and Their Importance, Basics of Technical Safety.' }
    ],
    interests_h: 'Интересы и деятельность',
    hobbies_h: 'Хобби', hobbies_p: '3D-моделирование в Blender, художественная литература и манга, кулинария и выпечка, логические и мобильные игры.',
    ach_h: 'Достижения', ach_p: 'Окончила курс по этичному хакингу «Белый хакер» с отличием. Получила сертификаты Huawei ICT Academy и Johns Hopkins University. Разработала и опубликовала учебные проекты на Python, SQL и Streamlit. Соединила инженерный бэкграунд колледжа (АСУ ТП, контроллеры) с разработкой ПО в КБТУ.',
    extra_h: 'Внеучебная деятельность', extra_p: 'Офлайн-семинар по Software Engineering от Astana Hub. Республиканский диктант FinIQ 2026 по финансовой безопасности. Командная работа в бизнес-симуляциях по управлению цепями поставок (Beer Distribution Game) и в учебном ERP-проекте.',
    projects_h: 'Проекты',
    projects: [
      { title: 'Студенческий портал', text: 'Веб-приложение на Python и Streamlit с облачной базой данных PostgreSQL. Учебный проект.' },
      { title: 'Система гибридного книжного сервиса', text: 'Учебная система с бонусной программой для сервиса, объединяющего онлайн и офлайн формат.' },
      { title: 'CLI-приложение', text: 'Консольное приложение, созданное в рамках курса.' },
      { title: 'Smart Campus: проверка доступности аудиторий', text: 'Правила бронирования (время, лимит 120 минут, заблокированные аудитории, пересечения), автотесты, рефакторинг и ревью кода.' }
    ],
    plans_h: 'Планы на будущее',
    plans_p: 'Развиваться на стыке бэкенд-разработки (Go и Python), баз данных и кибербезопасности. Пройти стажировку в ИТ-компании, углубить практику веб-безопасности на PortSwigger Academy и подтянуть английский до уровня Upper-Intermediate (B2).',
    contact_h: 'Контакты',
    contact_p: 'Буду рада профессиональному общению, стажировкам и совместным проектам.',
    contact_mail: 'Написать письмо', contact_gh: 'GitHub',
    privacy_h: 'Конфиденциальность',
    privacy_p: 'Сайт не собирает персональные данные: на нём нет форм, cookies и трекеров. Выбранный язык хранится только в вашем браузере. Я публикую лишь ту информацию, которой решила поделиться; телефон, адрес, оценки и документы не публикуются.',
    footer: '© 2026 Русланова Дильназ. Учебный проект КБТУ, создан с помощью ИИ (vibe coding) и проверен автором.'
  },

  kk: {
    initial: 'Д',
    page_title: 'Русланова Дильназ — жеке сайт',
    meta_description: 'Русланова Дильназ, ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 2 курс студенті. Білім, дағдылар, жобалар және жоспарлар.',
    skip: 'Мазмұнға өту', menu: 'Мәзірді ашу', lang_label: 'Тіл', photo_alt: 'Русланова Дильназдың фотосуреті',
    brand: 'Русланова Дильназ',
    nav_education: 'Білім', nav_subjects: 'Пәндер', nav_skills: 'Дағдылар', nav_interests: 'Қызығушылықтар',
    nav_projects: 'Жобалар', nav_plans: 'Жоспарлар', nav_contact: 'Байланыс',
    hero_title: 'Сәлем, мен Дильназбын',
    hero_text: 'ҚБТУ-дың 2 курс студентімін, мамандығым — «Ақпараттық жүйелер». Мені бэкенд-әзірлеу, деректер қорлары және киберқауіпсіздік қызықтырады, сондай-ақ колледждегі инженерлік тәжірибем бар.',
    hero_cta: 'Менімен байланысу',
    education_h: 'Білім',
    edu_uni_h: 'ҚБТУ, 2025–2028',
    edu_uni_p: 'Қазақстан-Британ техникалық университеті. Мамандық: «Ақпараттық жүйелер». Қазір — 2 курс.',
    edu_col_h: 'Higher College APEC PetroTechnic, 2021–2025',
    edu_col_p: 'Атыраудағы колледж. Инженерлік негіз: технологиялық процестерді автоматтандыру (АБЖ) және контроллерлер.',
    edu_school_h: '№ 17 лицей, Атырау, 2012–2021',
    edu_school_p: '9 сыныпты бітірдім, содан кейін колледжге түстім.',
    subjects_h: 'Негізгі пәндер',
    subjects: [
      { title: 'Деректер қорлары', text: 'Реляциялық сұлбаларды жобалау (ER-диаграммалар), күрделі SQL сұраныстары, сақталатын процедуралар (PL/pgSQL), бұлттық деректер қорын веб-қосымшаларға қосу.' },
      { title: 'Go бағдарламалау және алгоритмдер', text: 'Go тілінде әзірлеу: жадпен жұмыс және параллелизм. Өнімділік міндеттері үшін алгоритмдер мен деректер құрылымдарын оңтайландыру.' },
      { title: 'Киберқауіпсіздік және желілер', text: 'Wireshark арқылы желілік трафикті талдау, брандмауэрлер мен қолжетімділікті басқару тізімдерін (ACL) баптау, негізгі веб-осалдықтарды (SQLi, XSS) анықтау.' },
      { title: 'АТ-инфрақұрылым және Linux әкімшілігі', text: 'Корпоративтік Linux жүйелерін (openEuler) баптау, контейнерлер, дискілік массивтер (LVM), Cisco Packet Tracer-де желілерді жобалау.' },
      { title: 'Статистика және деректерді талдау', text: 'Таңдамалармен жұмыс, статистикалық гипотезаларды тексеру және RStudio-да R тілінде деректерді визуализациялау.' }
    ],
    skills_h: 'Дағдылар',
    skills: [
      { title: 'Бағдарламалау және сұраныс тілдері', text: 'Python (орташа), Go (орташа), SQL / PostgreSQL (орташа), R / RStudio (орташа), C++ (негізгі), MATLAB (жоғары).' },
      { title: 'Инфрақұрылым, ОЖ және қауіпсіздік', text: 'Linux (openEuler), Docker / iSulad, Git / GitHub, Cisco Packet Tracer, Wireshark, веб-қауіпсіздік негіздері (OWASP, SQLi, XSS).' },
      { title: 'Өнеркәсіптік автоматтандыру (колледж)', text: 'PLC, HMI, SCADA (негізгі), DCS (орташа), Siemens LOGO! Soft Comfort, Owen Logic, FBD / LAD / SFC (жоғары), электр сұлбаларын оқу.' },
      { title: 'Құралдар және 3D', text: 'Blender (жоғары), MS Office (Word, Excel, PowerPoint), Streamlit, pgAdmin.' },
      { title: 'Тілдер', text: 'Қазақ тілі — ана тілім, орыс тілі — еркін, ағылшын тілі — орта деңгей (Intermediate).' }
    ],
    certs_h: 'Сертификаттар мен курстар',
    certs_note: 'Мұнда тек атаулары көрсетілген; құжаттардың өзі жарияланбайды.',
    certs: [
      { title: 'Stepik және CyberED — «Профессия — Белый Хакер», 2026', text: 'Үздік бағамен аяқталды (100 %): веб-осалдықтарды іздеу және ақпараттық қауіпсіздік негіздері.' },
      { title: 'Huawei ICT Academy — HCIA-openEuler V1.0, 2026', text: 'openEuler Linux жүйелерін және сервер инфрақұрылымын әкімшілендірудің практикалық дағдылары.' },
      { title: 'Johns Hopkins University (Coursera), 2026', text: 'Calculus through Data & Modelling: Techniques of Integration — деректерді талдау мен модельдеуге арналған интегралдық есептеу.' },
      { title: 'FinIQ 2026 (ҚР АРДФМ)', text: 'Қаржылық қауіпсіздік бойынша республикалық диктантқа қатысу: AML/KYC негіздері және қаржылық алаяқтықтан қорғану.' },
      { title: 'ҚБТУ / UniX', text: 'Computer Architecture, Calculus I, Life Skills and Their Importance, Basics of Technical Safety.' }
    ],
    interests_h: 'Қызығушылықтар мен белсенділік',
    hobbies_h: 'Хоббиім', hobbies_p: 'Blender-де 3D-модельдеу, көркем әдебиет пен манга оқу, тамақ әзірлеу және нан-тоқаш пісіру, логикалық және мобильді ойындар.',
    ach_h: 'Жетістіктер', ach_p: '«Белый хакер» этикалық хакинг курсын үздік бағамен бітірдім. Huawei ICT Academy және Johns Hopkins University сертификаттарын алдым. Python, SQL және Streamlit-те оқу жобаларын әзірлеп, жарияладым. Колледждегі инженерлік тәжірибені (АБЖ, контроллерлер) ҚБТУ-дағы бағдарламалық жасақтамамен біріктірдім.',
    extra_h: 'Сабақтан тыс іс-әрекет', extra_p: 'Astana Hub-тың Software Engineering бойынша офлайн семинары. Қаржылық қауіпсіздік бойынша FinIQ 2026 республикалық диктанты. Жеткізу тізбегін басқару бизнес-симуляцияларында (Beer Distribution Game) және оқу ERP жобасында командалық жұмыс.',
    projects_h: 'Жобалар',
    projects: [
      { title: 'Студенттік портал', text: 'Python және Streamlit-те жасалған, бұлттық PostgreSQL деректер қоры бар веб-қосымша. Оқу жобасы.' },
      { title: 'Гибридті кітап сервисінің жүйесі', text: 'Онлайн және офлайн форматты біріктіретін сервиске арналған бонустық бағдарламасы бар оқу жүйесі.' },
      { title: 'CLI-қосымша', text: 'Курс аясында жасалған консольдік қосымша.' },
      { title: 'Smart Campus: аудиториялардың қолжетімділігін тексеру', text: 'Брондау ережелері (уақыт, 120 минут шегі, бұғатталған аудиториялар, қиылысулар), автотесттер, рефакторинг және код-ревью.' }
    ],
    plans_h: 'Болашақ жоспарлар',
    plans_p: 'Бэкенд-әзірлеу (Go және Python), деректер қорлары мен киберқауіпсіздіктің тоғысында даму. АТ-компанияда тағылымдамадан өту, PortSwigger Academy-де веб-қауіпсіздік тәжірибесін тереңдету және ағылшын тілін Upper-Intermediate (B2) деңгейіне дейін жеткізу.',
    contact_h: 'Байланыс',
    contact_p: 'Кәсіби қарым-қатынасқа, тағылымдамаға және бірлескен жобаларға қуана келісемін.',
    contact_mail: 'Хат жазу', contact_gh: 'GitHub',
    privacy_h: 'Құпиялылық',
    privacy_p: 'Сайт жеке деректерді жинамайды: оның формалары, cookie және трекерлері жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады. Мен тек өзім бөлісуді таңдаған ақпаратты жариялаймын; телефон, мекенжай, бағалар мен құжаттар жарияланбайды.',
    footer: '© 2026 Русланова Дильназ. ҚБТУ оқу жобасы, ЖИ көмегімен (vibe coding) жасалған және автор тексерген.'
  },

  en: {
    initial: 'D',
    page_title: 'Dilnaz Ruslanova — personal website',
    meta_description: 'Dilnaz Ruslanova, second-year Information Systems student at KBTU. Education, skills, projects and plans.',
    skip: 'Skip to content', menu: 'Open menu', lang_label: 'Language', photo_alt: 'Photo of Dilnaz Ruslanova',
    brand: 'Dilnaz Ruslanova',
    nav_education: 'Education', nav_subjects: 'Subjects', nav_skills: 'Skills', nav_interests: 'Interests',
    nav_projects: 'Projects', nav_plans: 'Plans', nav_contact: 'Contact',
    hero_title: 'Hi, I am Dilnaz',
    hero_text: 'Second-year Information Systems student at KBTU. I am interested in backend development, databases and cybersecurity, and I bring an engineering background from college.',
    hero_cta: 'Get in touch',
    education_h: 'Education',
    edu_uni_h: 'KBTU, 2025–2028',
    edu_uni_p: 'Kazakh-British Technical University. Major: Information Systems. Currently in the 2nd year.',
    edu_col_h: 'Higher College APEC PetroTechnic, 2021–2025',
    edu_col_p: 'College in Atyrau. Engineering foundation: process automation (industrial control systems) and controllers.',
    edu_school_h: 'Lyceum No. 17, Atyrau, 2012–2021',
    edu_school_p: 'Completed 9th grade, then entered college.',
    subjects_h: 'Core subjects',
    subjects: [
      { title: 'Databases', text: 'Designing relational schemas (ER diagrams), complex SQL queries, stored procedures (PL/pgSQL) and connecting cloud databases to web applications.' },
      { title: 'Go programming and algorithms', text: 'Development in Go: memory handling and concurrency. Optimising algorithms and data structures for performance tasks.' },
      { title: 'Cybersecurity and networking', text: 'Analysing network traffic in Wireshark, configuring firewalls and access control lists (ACL), finding basic web vulnerabilities (SQLi, XSS).' },
      { title: 'IT infrastructure and Linux administration', text: 'Configuring enterprise Linux systems (openEuler), containers, disk arrays (LVM) and designing networks in Cisco Packet Tracer.' },
      { title: 'Statistics and data analysis', text: 'Processing samples, testing statistical hypotheses and visualising data in R using RStudio.' }
    ],
    skills_h: 'Skills',
    skills: [
      { title: 'Programming and query languages', text: 'Python (intermediate), Go (intermediate), SQL / PostgreSQL (intermediate), R / RStudio (intermediate), C++ (basic), MATLAB (advanced).' },
      { title: 'Infrastructure, OS and security', text: 'Linux (openEuler), Docker / iSulad, Git / GitHub, Cisco Packet Tracer, Wireshark, web security basics (OWASP, SQLi, XSS).' },
      { title: 'Industrial automation (college)', text: 'PLC, HMI, SCADA (basic), DCS (intermediate), Siemens LOGO! Soft Comfort, Owen Logic, FBD / LAD / SFC (advanced), reading electrical schematics.' },
      { title: 'Tools and 3D', text: 'Blender (advanced), MS Office (Word, Excel, PowerPoint), Streamlit, pgAdmin.' },
      { title: 'Languages', text: 'Kazakh — native, Russian — fluent, English — intermediate.' }
    ],
    certs_h: 'Certificates and courses',
    certs_note: 'Only titles are listed here; the documents themselves are not published.',
    certs: [
      { title: 'Stepik and CyberED — “White Hacker Profession”, 2026', text: 'Completed with distinction (100%): finding web vulnerabilities and information security basics.' },
      { title: 'Huawei ICT Academy — HCIA-openEuler V1.0, 2026', text: 'Practical skills in administering openEuler Linux systems and server infrastructure.' },
      { title: 'Johns Hopkins University (Coursera), 2026', text: 'Calculus through Data & Modelling: Techniques of Integration — integral calculus for data analysis and modelling.' },
      { title: 'FinIQ 2026 (Agency for Financial Monitoring of Kazakhstan)', text: 'Participated in the national financial-security dictation: AML/KYC basics and protection against financial fraud.' },
      { title: 'KBTU / UniX', text: 'Computer Architecture, Calculus I, Life Skills and Their Importance, Basics of Technical Safety.' }
    ],
    interests_h: 'Interests and activities',
    hobbies_h: 'Hobbies', hobbies_p: '3D modelling in Blender, fiction and manga, cooking and baking, logic and mobile games.',
    ach_h: 'Achievements', ach_p: 'Completed the ethical hacking course “White Hacker” with distinction. Earned certificates from Huawei ICT Academy and Johns Hopkins University. Built and published study projects in Python, SQL and Streamlit. Combined a college engineering background (industrial control, controllers) with software development at KBTU.',
    extra_h: 'Extracurricular activities', extra_p: 'Offline Software Engineering seminar by Astana Hub. National financial-security dictation FinIQ 2026. Teamwork in supply-chain business simulations (Beer Distribution Game) and an educational ERP project.',
    projects_h: 'Projects',
    projects: [
      { title: 'Student portal', text: 'Web application in Python and Streamlit with a cloud PostgreSQL database. Study project.' },
      { title: 'Hybrid book service system', text: 'Study system with a bonus programme for a service that combines online and offline formats.' },
      { title: 'CLI application', text: 'Command-line application built during a course.' },
      { title: 'Smart Campus: room availability checker', text: 'Booking rules (time, 120-minute limit, blocked rooms, overlaps), automated tests, refactoring and code review.' }
    ],
    plans_h: 'Future plans',
    plans_p: 'To grow at the intersection of backend development (Go and Python), databases and cybersecurity. To complete an internship at an IT company, deepen web-security practice on PortSwigger Academy and raise my English to Upper-Intermediate (B2).',
    contact_h: 'Contact',
    contact_p: 'I would be glad to connect about internships, professional contacts and joint projects.',
    contact_mail: 'Send an email', contact_gh: 'GitHub',
    privacy_h: 'Privacy',
    privacy_p: 'This site does not collect personal data: it has no forms, cookies or trackers. Your language choice is stored only in your browser. I publish only information I chose to share; my phone number, address, grades and documents are not published.',
    footer: '© 2026 Dilnaz Ruslanova. KBTU course project, built with AI assistance (vibe coding) and reviewed by the author.'
  }
};
