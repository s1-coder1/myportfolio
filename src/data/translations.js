export const translations = {
  en: {
    nav: {
      brand: 'Bobur Rahimjanov',
      brandSub: 'BR',
      links: ['Expertise', 'About', 'Experience', 'Projects', 'Contact'],
      cta: 'Engage',
    },
    hero: {
      eyebrow: 'Frontend Architect · Mobilographer',
      headline1: 'Engineering',
      headline2: 'Digital Excellence.',
      headline3: 'Frame by Frame.',
      subheadline:
        'I architect enterprise-grade frontend ecosystems and craft cinematic visual narratives — bridging the precision of scalable code with the deliberate grammar of the lens. Every interface I ship is a convergence of system thinking and aesthetic intent.',
      cta1: 'View Case Studies',
      cta2: 'Strategic Consultation',
      badge1: 'Frontend Systems',
      badge2: 'Visual Direction',
      badge3: 'UX Architecture',
      scrollLabel: 'Scroll to explore',
    },
    expertise: {
      eyebrow: 'Core Competencies',
      title: 'Dual Mastery. Singular Vision.',
      subtitle:
        'A rare synthesis of engineering discipline and visual storytelling — purpose-built for clients who demand both technical precision and aesthetic authority.',
      cards: [
        {
          icon: '⬡',
          title: 'Frontend Architecture',
          desc: 'Designing scalable component systems, optimized rendering pipelines, and maintainable codebases that sustain enterprise-level product velocity across long development cycles.',
          tags: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'TypeScript'],
        },
        {
          icon: '◎',
          title: 'Mobilography & Visual Direction',
          desc: 'Executing high-fidelity mobile cinematography with compositional mastery — translating brand narratives into arresting visual sequences that hold commercial and editorial authority.',
          tags: ['Composition', 'Color Grading', 'Motion', 'Lighting', 'Editing'],
        },
        {
          icon: '⬙',
          title: 'UX Systems & Interaction Design',
          desc: 'Constructing user experience frameworks grounded in cognitive psychology, spatial hierarchy, and micro-interaction choreography — engineered for conversion and clarity at scale.',
          tags: ['Design Systems', 'Prototyping', 'Accessibility', 'Motion Design'],
        },
        {
          icon: '◈',
          title: 'Performance Engineering',
          desc: 'Auditing and restructuring frontend delivery pipelines for sub-second load performance — optimizing Core Web Vitals, bundle strategies, and rendering architectures for production systems.',
          tags: ['Core Web Vitals', 'Bundle Optimization', 'Lazy Loading', 'SSR'],
        },
      ],
    },
    about: {
      eyebrow: 'Professional Profile',
      title: 'Where Systems Think and Lenses See.',
      body1:
        'My professional identity is built at the intersection of two disciplines that most practitioners treat as separate universes: rigorous frontend engineering and deliberate visual craftsmanship. I have cultivated both with the same intellectual discipline — studying how systems scale, how components compose, how light behaves, and how a frame communicates before a single word is read.',
      body2:
        'The lens has sharpened my engineering. Mobilography demands compositional patience — the deliberate management of negative space, tonal hierarchy, and temporal rhythm. These are not aesthetic preferences; they are analytical frameworks. When I architect a user interface, I apply identical principles: spatial cadence, visual weight distribution, and timing sequences that guide the eye and reduce cognitive load. The result is interfaces that do not merely function — they resonate.',
      body3:
        'Technically, I operate across the full modern React ecosystem: component architecture, global state orchestration with Zustand, performant animation systems, multi-language infrastructure, and API integration patterns that scale from MVP to enterprise load. I maintain an uncompromising standard for code quality — not as a personal preference, but as a professional obligation to every system I contribute to.',
      body4:
        'I am currently ascending a deliberate career trajectory — acquiring the breadth of production experience and architectural depth that defines senior-level engineering. My work reflects this trajectory precisely: every project ships production-ready, every decision is documented, every codebase is structured for the developer who maintains it two years from now.',
      stats: [
        { value: '15+', label: 'Production Projects' },
        { value: '3', label: 'Languages Delivered' },
        { value: '4', label: 'Active Platforms' },
        { value: '∞', label: 'Pursuit of Excellence' },
      ],
      quote: '"Precision in code and precision in composition are not two skills — they are one discipline applied to two mediums."',
    },
    experience: {
      eyebrow: 'Professional Experience',
      title: 'Organizations & Ventures.',
      subtitle: 'A deliberate career built across institutional instruction and independent enterprise — each engagement sharpening a distinct dimension of professional capability.',
      items: [
        {
          company: 'S/B Company',
          role: 'Founder & Lead Engineer',
          period: '2024 — Present',
          type: 'Founder',
          badge: 'Own Venture',
          description: 'S/B Company is an independent digital studio founded and led by Bobur Rahimjanov — a venture established to deliver precision-engineered web applications and visual production services to clients who demand measurable quality. As founder, the full operational and creative mandate rests here: from client acquisition and strategic scoping through to architecture decisions, frontend execution, and final delivery. The studio operates at the intersection of technical rigour and visual craft, reflecting the dual competencies that define its founder\'s professional identity. Every client engagement is treated as a long-term trust relationship, not a transactional project.',
          tech: ['React', 'Node.js', 'Tailwind CSS', 'Vite', 'MongoDB', 'Mobilography'],
        },
        {
          company: 'Zero End Teach',
          role: 'Frontend Development Instructor',
          period: '2023 — Present',
          type: 'Employment',
          badge: 'Educator',
          description: 'At Zero End Teach, the mandate extends beyond technical instruction — it encompasses the deliberate cultivation of engineering mindset in the next generation of Uzbek developers. Curriculum architecture, live-coded demonstrations, project-based learning sequences, and individual mentorship are the primary instruments of professional output here. The instructional approach is grounded in production-grade standards from day one: students are exposed to real component architecture, state management paradigms, and performance considerations rather than surface-level syntax. This engagement has reinforced a conviction that teaching and building are not separate pursuits — explaining a concept with precision forces a depth of understanding that accelerates one\'s own engineering practice.',
          tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Curriculum Design'],
        },
      ],
    },
    projects: {
      eyebrow: 'Selected Case Studies',
      title: 'Engineered for Impact.',
      subtitle:
        'Each project represents a strategic brief executed with full-stack discipline — from architectural decisions to pixel-level refinement.',
      status: {
        live: 'Live in Production',
        inProgress: 'In Active Development',
      },
      items: [
        {
          id: '01',
          title: 'Enterprise CRM System',
          category: 'Web Application · Enterprise',
          status: 'live',
          headline: 'Scalable Relationship Intelligence for Growing Organizations.',
          description:
            'This CRM platform was architected from first principles to solve the operational friction that standard off-the-shelf solutions impose on growth-stage businesses. The system consolidates client data pipelines, automates workflow routing, and surfaces actionable relationship intelligence through a performance-optimized dashboard layer. Built with a mobile-first component architecture, the platform delivers a production-grade native app experience within a web container — enabling field teams to execute CRM workflows with the same fluency as desktop operators. The backend integration layer was designed for horizontal scalability, ensuring the data model remains coherent as organizational complexity compounds. Every UX decision was derived from observed user behavior, not assumption — reducing onboarding friction by restructuring information hierarchy at the task level.',
          tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT Auth'],
          metrics: ['Mobile-First Architecture', 'Role-Based Access Control', 'Real-Time Data Sync', 'Automated Reporting'],
        },
        {
          id: '02',
          title: '101 Card Games',
          category: 'Interactive Platform · Gaming',
          status: 'live',
          headline: 'Complex Game Logic Rendered with Fluid UI Physics.',
          description:
            'Building a multi-game card platform presents a uniquely demanding engineering challenge: each game variant operates under a distinct ruleset, yet the user must experience a single, coherent interface with zero cognitive jarring between transitions. This project demanded deep investment in state architecture — constructing isolated game state machines that could be composed without interference, allowing concurrent rule validation without performance degradation. The UI physics layer was engineered to mirror the tactile weight of physical card manipulation: spring-based animations, velocity-aware drag interactions, and spatial card arrangement that responds to gesture momentum. Cross-platform parity was a non-negotiable requirement — the game experience is functionally and visually identical across desktop, tablet, and mobile viewports, achieved through a responsive layout engine that adapts game geometry, not merely screen breakpoints.',
          tech: ['React', 'Zustand', 'Framer Motion', 'Canvas API', 'Vite', 'PWA'],
          metrics: ['Multi-Game State Isolation', 'Gesture Physics Engine', 'Cross-Platform Parity', 'Offline PWA Support'],
        },
        {
          id: '03',
          title: 'UNO Neon Arena',
          category: 'Real-Time Game · Visual Identity',
          status: 'live',
          headline: 'Advanced Rendering Paradigms Fused with Neon Visual Identity Systems.',
          description:
            'UNO Neon Arena represents a deliberate statement about what a browser-based card game can be when visual identity is treated as a first-class engineering concern. The neon aesthetic system is not a skin applied over a functional core — it is architecturally integrated. Every luminance value, every glow radius, every color-shift on interaction is defined as a design token, enabling the visual system to respond dynamically to game state: pressure moments intensify the palette, victory sequences trigger orchestrated light cascades, and idle states breathe with ambient animation cycles. The rendering pipeline prioritizes GPU compositing to sustain the visual intensity without frame degradation. Real-time multiplayer interaction mechanics were engineered for low-latency responsiveness, with optimistic UI patterns absorbing network variance so players experience zero perceived lag during competitive turns. The project exemplifies the philosophy that engineering constraints and visual ambition need not be adversaries.',
          tech: ['React', 'WebSockets', 'CSS Custom Properties', 'Web Audio API', 'Canvas', 'Vite'],
          metrics: ['Real-Time Multiplayer', 'Dynamic Neon Rendering', 'Ambient Audio System', 'Optimistic UI Patterns'],
        },
        {
          id: '04',
          title: 'S1-AI Platform',
          category: 'AI Application · Next Generation',
          status: 'inProgress',
          headline: 'A Next-Generation AI Implementation Platform Aligned with Future Technology Vectors.',
          description:
            'S1-AI is positioned at the frontier of applied artificial intelligence — a personal AI implementation platform designed to demonstrate deep architectural alignment with modern AI model paradigms. The system integrates Google Gemini for multi-modal conversational intelligence and Pollinations AI for generative image synthesis, creating a unified interface that treats AI as infrastructure rather than novelty. The architecture is built around a multi-language interaction model (Uzbek, Russian, English) — reflecting both a global deployment mindset and the conviction that AI accessibility must not be constrained by language barriers. The UI framework is engineered for mobile-first consumption, with layout intelligence that adapts not just to screen size but to interaction modality. A curated image generation panel with style presets and prompt engineering assists non-technical users in extracting high-quality outputs from generative models. S1-AI is simultaneously a product and a technical thesis: demonstrating that production-ready AI integration is achievable with architectural clarity, principled API design, and a UX layer that makes advanced model capabilities feel intuitive.',
          tech: ['React', 'Vite', 'Google Gemini API', 'Pollinations AI', 'i18n', 'Tailwind CSS'],
          metrics: ['Multi-Model AI Integration', 'Generative Image Synthesis', 'Multilingual Architecture', 'Mobile-Optimized UX'],
        },
      ],
    },
    contact: {
      eyebrow: 'Strategic Collaboration',
      title: 'Let\'s Build Something Significant.',
      subtitle:
        'Whether you require a frontend architecture audit, a full-scale product build, or a visual direction partner for your next campaign — I engage with projects where precision and ambition converge.',
      form: {
        name: 'Full Name',
        email: 'Business Email',
        project: 'Project Brief',
        projectPlaceholder: 'Describe the scope, timeline, and strategic objectives of your engagement...',
        submit: 'Submit Enquiry',
        submitting: 'Transmitting...',
        success: 'Your enquiry has been received. I will respond within 24 hours.',
      },
      links: [
        { label: 'Number', handle: '77-313-78-74' },
        { label: 'Telegram', handle: '@bobur_webb' },
        { label: 'Email', handle: 'boburrahimzanov@gmail.com' },
      ],
    },
    footer: {
      copy: '© 2025 Bobur Rahimjanov. All rights reserved.',
      sub: 'Frontend Architect & Mobilographer — Tashkent, Uzbekistan',
    },
  },

  ru: {
    nav: {
      brand: 'Бобур Рахимжанов',
      brandSub: 'BR',
      links: ['Компетенции', 'О себе', 'Опыт', 'Проекты', 'Контакт'],
      cta: 'Связаться',
    },
    hero: {
      eyebrow: 'Frontend-архитектор · Мобилограф',
      headline1: 'Инжиниринг',
      headline2: 'Цифрового Совершенства.',
      headline3: 'Кадр за Кадром.',
      subheadline:
        'Я проектирую enterprise-grade фронтенд-экосистемы и создаю кинематографические визуальные нарративы — объединяя точность масштабируемого кода с намеренной грамматикой объектива. Каждый интерфейс, который я выпускаю — это конвергенция системного мышления и эстетического намерения.',
      cta1: 'Смотреть проекты',
      cta2: 'Стратегическая консультация',
      badge1: 'Frontend-системы',
      badge2: 'Визуальное направление',
      badge3: 'UX-архитектура',
      scrollLabel: 'Прокрутите для изучения',
    },
    expertise: {
      eyebrow: 'Ключевые компетенции',
      title: 'Двойное мастерство. Единое видение.',
      subtitle:
        'Редкий синтез инженерной дисциплины и визуального сторителлинга — созданный для клиентов, которым необходима как техническая точность, так и эстетический авторитет.',
      cards: [
        {
          icon: '⬡',
          title: 'Frontend-архитектура',
          desc: 'Проектирование масштабируемых компонентных систем, оптимизированных пайплайнов рендеринга и поддерживаемых кодовых баз, обеспечивающих высокую скорость разработки на enterprise-уровне.',
          tags: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'TypeScript'],
        },
        {
          icon: '◎',
          title: 'Мобилография и визуальное направление',
          desc: 'Создание высокоточной мобильной кинематографии с мастерским владением композицией — перевод брендовых нарративов в захватывающие визуальные последовательности коммерческого и редакционного уровня.',
          tags: ['Композиция', 'Цветокоррекция', 'Движение', 'Свет', 'Монтаж'],
        },
        {
          icon: '⬙',
          title: 'UX-системы и дизайн взаимодействий',
          desc: 'Построение фреймворков пользовательского опыта на основе когнитивной психологии, пространственной иерархии и хореографии микровзаимодействий — разработанных для конверсии и ясности в масштабе.',
          tags: ['Design Systems', 'Прототипирование', 'Доступность', 'Motion Design'],
        },
        {
          icon: '◈',
          title: 'Performance-инжиниринг',
          desc: 'Аудит и реструктуризация пайплайнов доставки фронтенда для достижения загрузки менее одной секунды — оптимизация Core Web Vitals, стратегий бандлинга и архитектур рендеринга.',
          tags: ['Core Web Vitals', 'Оптимизация бандла', 'Lazy Loading', 'SSR'],
        },
      ],
    },
    about: {
      eyebrow: 'Профессиональный профиль',
      title: 'Там, где системы думают, а объективы видят.',
      body1:
        'Моя профессиональная идентичность выстроена на пересечении двух дисциплин, которые большинство практиков рассматривают как отдельные вселенные: строгий frontend-инжиниринг и намеренное визуальное мастерство. Я культивировал оба направления с одинаковой интеллектуальной дисциплиной — изучая, как системы масштабируются, как компоненты компонуются, как ведёт себя свет и как кадр коммуницирует до того, как прочитано единственное слово.',
      body2:
        'Объектив обострил мой инжиниринг. Мобилография требует композиционного терпения — намеренного управления негативным пространством, тональной иерархией и темпоральным ритмом. Это не эстетические предпочтения; это аналитические фреймворки. Когда я проектирую пользовательский интерфейс, я применяю идентичные принципы: пространственный каданс, распределение визуального веса и временны́е последовательности, направляющие взгляд и снижающие когнитивную нагрузку. Результат — интерфейсы, которые не просто функционируют, но резонируют.',
      body3:
        'Технически я работаю в рамках всей современной экосистемы React: архитектура компонентов, оркестрация глобального состояния через Zustand, производительные системы анимации, многоязычная инфраструктура и паттерны интеграции API, масштабирующиеся от MVP до enterprise-нагрузки. Я поддерживаю бескомпромиссный стандарт качества кода — не как личное предпочтение, но как профессиональное обязательство перед каждой системой, в которую я вношу вклад.',
      body4:
        'В настоящее время я следую обдуманной карьерной траектории — приобретая широту production-опыта и архитектурную глубину, определяющие senior-уровень инжиниринга. Моя работа точно отражает эту траекторию: каждый проект выходит в production-готовом состоянии, каждое решение задокументировано, каждая кодовая база структурирована для разработчика, который будет её поддерживать через два года.',
      stats: [
        { value: '15+', label: 'Production-проектов' },
        { value: '3', label: 'Языка доставки' },
        { value: '4', label: 'Активных платформы' },
        { value: '∞', label: 'Стремление к совершенству' },
      ],
      quote: '"Точность в коде и точность в композиции — это не два навыка. Это одна дисциплина, применённая к двум медиумам."',
    },
    experience: {
      eyebrow: 'Профессиональный опыт',
      title: 'Организации и Проекты.',
      subtitle: 'Обдуманная карьера, выстроенная через институциональное преподавание и независимое предпринимательство — каждое взаимодействие оттачивает отдельное измерение профессиональных компетенций.',
      items: [
        {
          company: 'S/B Company',
          role: 'Основатель и ведущий инженер',
          period: '2024 — настоящее время',
          type: 'Founder',
          badge: 'Собственный проект',
          description: 'S/B Company — независимая цифровая студия, основанная и возглавляемая Бобуром Рахимжановым — предприятие, созданное для предоставления точно выверенных веб-приложений и услуг визуального производства клиентам, которые требуют измеримого качества. Как основатель, полный операционный и творческий мандат сосредоточен здесь: от привлечения клиентов и стратегического планирования до архитектурных решений, frontend-разработки и финальной сдачи. Студия работает на пересечении технической строгости и визуального мастерства, отражая двойные компетенции, определяющие профессиональную идентичность её основателя.',
          tech: ['React', 'Node.js', 'Tailwind CSS', 'Vite', 'MongoDB', 'Мобилография'],
        },
        {
          company: 'Zero End Teach',
          role: 'Преподаватель Frontend-разработки',
          period: '2023 — настоящее время',
          type: 'Employment',
          badge: 'Преподаватель',
          description: 'В Zero End Teach мандат выходит за рамки технического обучения — он охватывает целенаправленное развитие инженерного мышления у следующего поколения узбекских разработчиков. Разработка учебных программ, демонстрации с живым кодингом, проектно-ориентированные учебные последовательности и индивидуальное наставничество являются основными инструментами профессионального вывода. Подход к обучению с первого дня основан на production-grade стандартах: студенты знакомятся с реальной архитектурой компонентов, парадигмами управления состоянием и соображениями о производительности, а не с поверхностным синтаксисом.',
          tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Дизайн учебных программ'],
        },
      ],
    },
    projects: {
      eyebrow: 'Избранные кейсы',
      title: 'Спроектировано для результата.',
      subtitle:
        'Каждый проект представляет стратегическое задание, реализованное с full-stack дисциплиной — от архитектурных решений до пиксельной точности.',
      status: {
        live: 'В production',
        inProgress: 'В активной разработке',
      },
      items: [
        {
          id: '01',
          title: 'Enterprise CRM-система',
          category: 'Веб-приложение · Enterprise',
          status: 'live',
          headline: 'Масштабируемая интеллектуальная система управления отношениями.',
          description:
            'Эта CRM-платформа была спроектирована с нуля для решения операционного трения, которое стандартные коробочные решения навязывают растущему бизнесу. Система консолидирует пайплайны клиентских данных, автоматизирует маршрутизацию рабочих процессов и поверхностно отображает actionable аналитику через производительный дашборд. Построенная с mobile-first компонентной архитектурой, платформа обеспечивает production-grade нативный app-опыт в веб-контейнере — позволяя полевым командам выполнять CRM-рабочие процессы с той же беглостью, что и операторы на рабочих столах. Каждое UX-решение было получено из наблюдаемого поведения пользователей, а не предположений — снижая трение при онбординге путём реструктуризации информационной иерархии на уровне задач.',
          tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT Auth'],
          metrics: ['Mobile-First архитектура', 'Ролевое управление доступом', 'Синхронизация в реальном времени', 'Автоматизированная отчётность'],
        },
        {
          id: '02',
          title: '101 Карточные Игры',
          category: 'Интерактивная платформа · Игры',
          status: 'live',
          headline: 'Сложная игровая логика с плавной UI-физикой.',
          description:
            'Создание мульти-игровой карточной платформы представляет уникально сложную инженерную задачу: каждый игровой вариант работает по отдельному набору правил, но пользователь должен испытывать единый, когерентный интерфейс без когнитивных разрывов между переходами. Этот проект потребовал глубокого вложения в архитектуру состояния — конструирование изолированных игровых state-машин, которые можно компоновать без интерференции. UI-физика была спроектирована для имитации тактильного веса физического манипулирования картами: spring-анимации, drag-взаимодействия с учётом скорости и пространственное расположение карт, реагирующее на жестовой импульс. Кроссплатформенный паритет был обязательным требованием.',
          tech: ['React', 'Zustand', 'Framer Motion', 'Canvas API', 'Vite', 'PWA'],
          metrics: ['Изоляция состояний игр', 'Движок физики жестов', 'Кроссплатформенный паритет', 'Offline PWA поддержка'],
        },
        {
          id: '03',
          title: 'UNO Neon Arena',
          category: 'Игра в реальном времени · Визуальная идентичность',
          status: 'live',
          headline: 'Продвинутые парадигмы рендеринга, слитые с системами неоновой визуальной идентичности.',
          description:
            'UNO Neon Arena — намеренное заявление о том, чем может быть браузерная карточная игра, когда визуальная идентичность рассматривается как инженерная проблема первого класса. Неоновая эстетическая система архитектурно интегрирована, а не является скином поверх функционального ядра. Каждое значение яркости, каждый радиус свечения, каждый цветовой сдвиг при взаимодействии определяется как design-токен. Пайплайн рендеринга приоритизирует GPU-композитинг для поддержания визуальной интенсивности без деградации кадров. Механика мультиплеера в реальном времени была спроектирована для low-latency отзывчивости с оптимистичными UI-паттернами.',
          tech: ['React', 'WebSockets', 'CSS Custom Properties', 'Web Audio API', 'Canvas', 'Vite'],
          metrics: ['Мультиплеер в реальном времени', 'Динамический неоновый рендеринг', 'Амбиентная аудиосистема', 'Оптимистичные UI-паттерны'],
        },
        {
          id: '04',
          title: 'S1-AI Платформа',
          category: 'AI-приложение · Следующее поколение',
          status: 'inProgress',
          headline: 'Платформа AI-реализации следующего поколения, согласованная с векторами будущих технологий.',
          description:
            'S1-AI позиционируется на передовой прикладного искусственного интеллекта — персональная AI-платформа, демонстрирующая глубокое архитектурное выравнивание с современными парадигмами AI-моделей. Система интегрирует Google Gemini для мультимодального разговорного интеллекта и Pollinations AI для синтеза генеративных изображений, создавая единый интерфейс, который рассматривает AI как инфраструктуру, а не новинку. Архитектура построена вокруг многоязычной модели взаимодействия (узбекский, русский, английский) — отражая глобальное мышление развёртывания и убеждённость в том, что доступность AI не должна ограничиваться языковыми барьерами.',
          tech: ['React', 'Vite', 'Google Gemini API', 'Pollinations AI', 'i18n', 'Tailwind CSS'],
          metrics: ['Интеграция нескольких AI-моделей', 'Синтез генеративных изображений', 'Многоязычная архитектура', 'Mobile-оптимизированный UX'],
        },
      ],
    },
    contact: {
      eyebrow: 'Стратегическое сотрудничество',
      title: 'Давайте создадим нечто значимое.',
      subtitle:
        'Требуется ли вам аудит frontend-архитектуры, полноценная продуктовая разработка или партнёр по визуальному направлению — я работаю с проектами, где точность и амбиция сходятся.',
      form: {
        name: 'Полное имя',
        email: 'Корпоративный email',
        project: 'Описание проекта',
        projectPlaceholder: 'Опишите масштаб, сроки и стратегические цели вашего обращения...',
        submit: 'Отправить запрос',
        submitting: 'Передача...',
        success: 'Ваш запрос получен. Я отвечу в течение 24 часов.',
      },
      links: [
        { label: 'Номер', handle: '77-313-78-74' },
        { label: 'Telegram', handle: '@bobur_webb' },
        { label: 'Email', handle: 'boburrahimzanov@gmail.com' },
      ],
    },
    footer: {
      copy: '© 2025 Бобур Рахимжанов. Все права защищены.',
      sub: 'Frontend-архитектор и мобилограф — Ташкент, Узбекистан',
    },
  },

  uz: {
    nav: {
      brand: 'Bobur Rahimjanov',
      brandSub: 'BR',
      links: ['Kompetensiyalar', 'Men haqimda', 'Tajriba', 'Loyihalar', 'Aloqa'],
      cta: 'Murojaat',
    },
    hero: {
      eyebrow: 'Frontend Arxitektori · Mobilograf',
      headline1: 'Raqamli',
      headline2: 'Mukammallikni',
      headline3: 'Muhandislash.',
      subheadline:
        'Men enterprise darajadagi frontend ekotizimlarini loyihalayman va kinematografik vizual narrativlar yarataman — kengaytiriladigan kod aniqligi bilan ob\'ektiv ataylab tili o\'rtasida ko\'prik qurib. Har bir interfeys men chiqarayotgan narsa — bu tizimli fikrlash va estetik niyatning konvergensiyasi.',
      cta1: 'Loyihalarni Ko\'rish',
      cta2: 'Strategik Konsultatsiya',
      badge1: 'Frontend Tizimlari',
      badge2: 'Vizual Yo\'nalish',
      badge3: 'UX Arxitekturasi',
      scrollLabel: 'O\'rganish uchun aylantirib tuzing',
    },
    expertise: {
      eyebrow: 'Asosiy Kompetensiyalar',
      title: 'Ikki Tomonlama Mahorat. Yagona Ko\'rinish.',
      subtitle:
        'Muhandislik intizomi va vizual hikoya aytishning noyob sintezi — texnik aniqlik ham, estetik obro\'ni ham talab qiladigan mijozlar uchun maxsus yaratilgan.',
      cards: [
        {
          icon: '⬡',
          title: 'Frontend Arxitekturasi',
          desc: 'Kengaytiriladigan komponent tizimlari, optimallashtirilgan render pipeline\'lari va uzoq rivojlanish sikllari davomida enterprise darajadagi mahsulot tezligini saqlab turadigan boshqariladigan kod bazalarini loyihalash.',
          tags: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'TypeScript'],
        },
        {
          icon: '◎',
          title: 'Mobilografiya va Vizual Yo\'nalish',
          desc: 'Kompozitsion mahorat bilan yuqori aniqlikdagi mobil kinematografiya — brend narrativlarini tijorat va tahririyat obro\'siga ega bo\'lgan yorqin vizual ketma-ketliklarga aylantirish.',
          tags: ['Kompozitsiya', 'Rang tuzatish', 'Harakat', 'Yoritish', 'Montaj'],
        },
        {
          icon: '⬙',
          title: 'UX Tizimlari va Interaksiya Dizayni',
          desc: 'Kognitiv psixologiya, fazoviy ierarxiya va mikro-interaksiya koreografiyasiga asoslangan foydalanuvchi tajribasi frameworklarini qurish — keng ko\'lamda konversiya va aniqlik uchun muhandislangan.',
          tags: ['Design Systems', 'Prototiplash', 'Accessibility', 'Motion Design'],
        },
        {
          icon: '◈',
          title: 'Performance Muhandisengi',
          desc: 'Bir soniyadan kam yuklanish uchun frontend yetkazib berish pipeline\'larini audit qilish va qayta tuzish — ishlab chiqarish tizimlari uchun Core Web Vitals, bundle strategiyalari va render arxitekturalarini optimallashtirish.',
          tags: ['Core Web Vitals', 'Bundle Optimizatsiyasi', 'Lazy Loading', 'SSR'],
        },
      ],
    },
    about: {
      eyebrow: 'Professional Profil',
      title: 'Tizimlar O\'ylaydi, Ob\'ektivlar Ko\'radi.',
      body1:
        'Mening professional identifikatsiyam ko\'pchilik amaliyotchilar alohida olamlar deb qaraydigan ikki intizomning kesishmasida qurilgan: qat\'iy frontend muhandisengi va ataylab vizual hunarmandlik. Men ikkalasini ham bir xil intellektual intizom bilan rivojlantirdim — tizimlar qanday kengayadignni, komponentlar qanday tarkib topadignni, yorug\'lik qanday harakat qilishini va ramka birinchi so\'z o\'qilgunga qadar qanday muloqot qilishini o\'rganib.',
      body2:
        'Ob\'ektiv mening muhandisligimni charxladi. Mobilografiya kompozitsion sabr-toqatni talab qiladi — salbiy bo\'shliq, tonal ierarxiya va vaqtinchalik ritm bo\'yicha ataylab boshqarish. Bu estetik afzalliklar emas; bu analitik frameworklar. Men foydalanuvchi interfeysini loyihalaganmda, bir xil tamoyillarni qo\'llayman: fazoviy kadens, vizual og\'irlik taqsimoti va ko\'zni yo\'naltiruvchi va kognitiv yukni kamaytiruvchi vaqtinchalik ketma-ketliklar.',
      body3:
        'Texnik jihatdan men zamonaviy React ekotizimining to\'liq doirasida ishlayman: komponent arxitekturasi, Zustand orqali global holat orkestrlash, samarali animatsiya tizimlari, ko\'p tilli infratuzilma va MVP\'dan enterprise yukiga qadar miqyoslanadigan API integratsiya naqshlari. Kod sifati bo\'yicha murosasiz standartni saqlayman — shaxsiy afzallik sifatida emas, balki men hissa qo\'shadigan har bir tizim oldidagi professional majburiyat sifatida.',
      body4:
        'Hozirda men ataylab martaba yo\'lida ilgarilamoqdaman — senior darajadagi muhandislikni belgilaydigan production tajribasi va arxitektura chuqurligini egallayapman. Ishim bu traektoriyani aniq aks ettiradi: har bir loyiha production-tayyor holatda chiqadi, har bir qaror hujjatlashtirilgan, har bir kod bazasi ikki yildan keyin uni qo\'llab-quvvatlaydigan dasturchi uchun tuzilgan.',
      stats: [
        { value: '15+', label: 'Production Loyihalar' },
        { value: '3', label: 'Etkazib Berilgan Tillar' },
        { value: '4', label: 'Faol Platformalar' },
        { value: '∞', label: 'Mukammallikka Intilish' },
      ],
      quote: '"Koddagi aniqlik va kompozitsiyadagi aniqlik — bu ikki mahorat emas. Bu ikki mediaga qo\'llanilgan bitta intizom."',
    },
    experience: {
      eyebrow: 'Professional Tajriba',
      title: 'Tashkilotlar va Loyihalar.',
      subtitle: 'Institutsional ta\'lim va mustaqil tadbirkorlik orqali qurilgan ataylab martaba — har bir hamkorlik professional imkoniyatlarning alohida o\'lchovini charxlaydi.',
      items: [
        {
          company: 'S/B Company',
          role: 'Asoschi va Bosh Muhandis',
          period: '2024 — Hozirgi kun',
          type: 'Founder',
          badge: 'O\'z Korxonasi',
          description: 'S/B Company — Bobur Rahimjanov tomonidan asos solingan va boshqariladigan mustaqil raqamli studiya — o\'lchov sifatini talab qiladigan mijozlarga aniq muhandislangan veb-ilovalar va vizual ishlab chiqarish xizmatlarini ko\'rsatish uchun tashkil etilgan korxona. Asoschi sifatida to\'liq operatsion va ijodiy vakolat shu yerda to\'plangan: mijozlarni jalb qilish va strategik rejalashtirish dan tortib arxitektura qarorlarigacha, frontend bajarilishi va yakuniy yetkazib berishgacha. Studiya texnik qat\'iylik va vizual hunarmandlikning kesishmasida ishlaydi va asoschisining professional identifikatsiyasini belgilaydigan ikki tomonlama kompetensiyalarni aks ettiradi.',
          tech: ['React', 'Node.js', 'Tailwind CSS', 'Vite', 'MongoDB', 'Mobilografiya'],
        },
        {
          company: 'Zero End Teach',
          role: 'Frontend Dasturlash O\'qituvchisi',
          period: '2023 — Hozirgi kun',
          type: 'Employment',
          badge: 'O\'qituvchi',
          description: 'Zero End Teach\'da vakolat texnik ta\'limdan tashqariga chiqadi — u o\'zbek dasturchilarning keyingi avlodida muhandislik tafakkurini ataylab rivojlantirishni o\'z ichiga oladi. O\'quv dasturlari arxitekturasi, jonli kodlash bilan namoyishlar, loyihaga asoslangan o\'quv ketma-ketliklari va individual mentorlik professional natijaning asosiy vositalari hisoblanadi. O\'qitish yondashuvi birinchi kundan boshlab production-grade standartlarga asoslangan: talabalar yuzaki sintaksis o\'rniga haqiqiy komponent arxitekturasi, holat boshqaruvi paradigmalari va ishlash ko\'rsatkichlari bilan tanishadilar.',
          tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'O\'quv dastur dizayni'],
        },
      ],
    },
    projects: {
      eyebrow: 'Tanlangan Case-Studylar',
      title: 'Ta\'sir uchun muhandislangan.',
      subtitle:
        'Har bir loyiha arxitektura qarorlaridan piksel darajasidagi takomillashuvgacha to\'liq-stack intizom bilan bajarilgan strategik topshiriqni ifodalaydi.',
      status: {
        live: 'Production\'da Jonli',
        inProgress: 'Faol Ishlab Chiqish Jarayonida',
      },
      items: [
        {
          id: '01',
          title: 'Enterprise CRM Tizimi',
          category: 'Veb Ilova · Enterprise',
          status: 'live',
          headline: 'O\'sib borayotgan tashkilotlar uchun kengaytiriladigan munosabat intellekti.',
          description:
            'Bu CRM platformasi standart tayyor echimlar o\'sish bosqichidagi bizneslarga yuklaydigan operatsion ishqalanishni hal qilish uchun birinchi tamoyillardan loyihalandi. Tizim mijoz ma\'lumotlari pipeline\'larini birlashtiradi, ish oqimi marshrutlashini avtomatlashtiradi va samarali dashboard qatlami orqali amaldagi munosabat intellektini ko\'rsatadi. Mobile-first komponent arxitekturasi bilan qurilgan platforma veb-konteyner ichida production-sifatli mahalliy ilova tajribasini taqdim etadi — dala jamoalariga ish stoli operatorlari bilan bir xil ravonlik bilan CRM ish oqimlarini bajarishga imkon beradi. Har bir UX qarori taxminlardan emas, balki kuzatilgan foydalanuvchi xatti-harakatlaridan olingan — vazifa darajasida axborot ierarxiyasini qayta tuzish orqali kirish ishqalanishini kamaytiradi.',
          tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT Auth'],
          metrics: ['Mobile-First Arxitektura', 'Rolo\'ga Asoslangan Kirish Nazorati', 'Real Vaqt Ma\'lumot Sinxronizatsiyasi', 'Avtomatlashtirilgan Hisobotlar'],
        },
        {
          id: '02',
          title: '101 Karta O\'yinlari',
          category: 'Interaktiv Platforma · O\'yin',
          status: 'live',
          headline: 'Suyuq UI fizikasi bilan ko\'rsatilgan murakkab o\'yin mantig\'i.',
          description:
            'Ko\'p o\'yinli karta platformasini yaratish noyob muhandislik muammosini taqdim etadi: har bir o\'yin varianti alohida qoidalar to\'plami asosida ishlaydi, ammo foydalanuvchi o\'tishlar o\'rtasida hech qanday kognitiv uzilishsiz yagona, izchil interfeysni boshdan kechirishi kerak. Bu loyiha holat arxitekturasiga chuqur sarmoya talab qildi — interferensiyasiz tarkib topishi mumkin bo\'lgan izolyatsiya qilingan o\'yin holati mashinalarini qurish. UI fizika qatlami jismoniy karta manipulyatsiyasining taktil og\'irligini taqlid qilish uchun muhandislangan: spring asosidagi animatsiyalar, tezlikni hisobga oladigan drag interaksiyalari va imo-ishorat momentiga javob beradigan fazoviy karta tartibi.',
          tech: ['React', 'Zustand', 'Framer Motion', 'Canvas API', 'Vite', 'PWA'],
          metrics: ['Ko\'p O\'yin Holati Izolyatsiyasi', 'Imo-ishorat Fizika Mexanizmi', 'Platformalararo Paritet', 'Offline PWA Qo\'llab-quvvatlash'],
        },
        {
          id: '03',
          title: 'UNO Neon Arena',
          category: 'Real Vaqt O\'yini · Vizual Identifikatsiya',
          status: 'live',
          headline: 'Neon vizual identifikatsiya tizimlari bilan birlashtirilgan ilg\'or render paradigmalari.',
          description:
            'UNO Neon Arena vizual identifikatsiya birinchi darajali muhandislik muammosi sifatida ko\'rilganida brauzer asosidagi karta o\'yini nima bo\'la olishi haqida ataylab bayonot. Neon estetik tizim funksional yadroning ustiga qo\'yilgan qobiq emas — u arxitektura jihatidan integratsiya qilingan. Har bir yorqinlik qiymati, har bir porlash radiusi, har bir interaksiyadagi rang o\'zgarishi dizayn tokeni sifatida belgilangan. Render pipeline GPU kompozitingni ramka degradatsiyasisiz vizual intensivlikni saqlab turish uchun ustuvor qiladi. Real vaqtli multiplayer interaksiya mexanikalari past kechikishli javob berish uchun muhandislangan.',
          tech: ['React', 'WebSockets', 'CSS Custom Properties', 'Web Audio API', 'Canvas', 'Vite'],
          metrics: ['Real Vaqt Multiplayer', 'Dinamik Neon Renderingi', 'Ambient Audio Tizimi', 'Optimistik UI Naqshlari'],
        },
        {
          id: '04',
          title: 'S1-AI Platformasi',
          category: 'AI Ilovasi · Keyingi Avlod',
          status: 'inProgress',
          headline: 'Kelajak texnologiya vektorlari bilan muvofiq keyingi avlod AI amalga oshirish platformasi.',
          description:
            'S1-AI amaliy sun\'iy intellekt chegarasida joylashtirilgan — zamonaviy AI model paradigmalari bilan chuqur arxitektura muvofiqligini namoyish etish uchun mo\'ljallangan shaxsiy AI amalga oshirish platformasi. Tizim ko\'p modal suhbat intellekti uchun Google Gemini va generativ tasvir sintezi uchun Pollinations AI\'ni birlashtiradi va AI\'ni yangilik emas, infratuzilma sifatida ko\'rib chiqadigan yagona interfeys yaratadi. Arxitektura ko\'p tilli interaksiya modeli (o\'zbek, rus, ingliz) atrofida qurilgan — ham global joylashtirish tafakkurini, ham AI imkoniyatlarini til to\'siqlari bilan cheklanmaslik kerakligini aks ettiradi.',
          tech: ['React', 'Vite', 'Google Gemini API', 'Pollinations AI', 'i18n', 'Tailwind CSS'],
          metrics: ['Ko\'p Model AI Integratsiyasi', 'Generativ Tasvir Sintezi', 'Ko\'p Tilli Arxitektura', 'Mobil Optimallashtirilgan UX'],
        },
      ],
    },
    contact: {
      eyebrow: 'Strategik Hamkorlik',
      title: 'Keling, Muhimini Quraylik.',
      subtitle:
        'Frontend arxitektura auditi, to\'liq mahsulot qurish yoki keyingi kampaniyangiz uchun vizual yo\'nalish hamkori kerakmi — aniqlik va ambitsiya kesishgan loyihalar bilan shug\'ullanaman.',
      form: {
        name: 'To\'liq Ism',
        email: 'Biznes Email',
        project: 'Loyiha Tavsifi',
        projectPlaceholder: 'Murojatingizning ko\'lami, muddati va strategik maqsadlarini tavsiflang...',
        submit: 'So\'rov Yuborish',
        submitting: 'Uzatilmoqda...',
        success: 'So\'rovingiz qabul qilindi. 24 soat ichida javob beraman.',
      },
      links: [
        { label: 'Raqam', handle: '+77-313-78-74' },
        { label: 'Telegram', handle: '@bobur_webb' },
        { label: 'Email', handle: 'boburrahimzanov@gmail.com' },
      ],
    },
    footer: {
      copy: '© 2025 Bobur Rahimjanov. Barcha huquqlar himoyalangan.',
      sub: 'Frontend Arxitektori va Mobilograf — Toshkent, O\'zbekiston',
    },
  },
};
