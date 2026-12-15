(function () {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    var progressBar = document.getElementById('scroll-progress-bar');
    var backTop = document.getElementById('back-top');

    function onScroll() {
        var y = window.scrollY || document.documentElement.scrollTop;
        if (nav) {
            if (y > 10) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }
        if (progressBar) {
            var h = document.documentElement.scrollHeight - window.innerHeight;
            var pct = h > 0 ? (y / h) * 100 : 0;
            progressBar.style.width = pct + '%';
        }
        if (backTop) {
            if (y > 500) backTop.classList.add('visible');
            else backTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            var isOpen = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        links.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    if (backTop) {
        backTop.addEventListener('click', function () {
            var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }

    var revealTargets = document.querySelectorAll(
        '.project-card, .timeline-item, .skill-group, .cert-card, .about-portrait, .about-body, .contact-copy, .contact-aside, .stat'
    );

    revealTargets.forEach(function (el) {
        el.classList.add('reveal');
    });

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        revealTargets.forEach(function (el) {
            el.classList.add('visible');
        });
    }

  // i18n
  var langBtn = document.getElementById('lang-toggle');
  var currentLang = 'es';
  var translations = {
    en: {
      "nav.projects":"Projects","nav.timeline":"Background","nav.skills":"Skills","nav.certs":"Certificates","nav.about":"About","nav.contact":"Contact",
      "hero.eyebrow":"Software development \u00b7 Biotechnology",
      "hero.title":"I build digital solutions with rigor and scientific curiosity.",
      "hero.lead":"I'm AllDays, an 11-year-old self-taught developer. Over two years I have built 73 projects that integrate programming, design, and science, with the goal of creating useful, purposeful tools.",
      "hero.cta1":"View projects","hero.cta2":"Contact",
      "hero.stat1":"Projects","hero.stat2":"Years of practice","hero.stat3":"Technologies",
      "projects.eyebrow":"Selected projects","projects.title":"Featured work","projects.lead":"A selection of projects that reflect my technical approach and my interest in science.",
      "p1.type":"3D visualization \u00b7 Education",
      "p1.desc":"An educational application that combines a 3D cell simulator with historical scenes from Mexico. The project includes camera-movement control and was presented at the Pauta Science Fair, where it advanced to the national stage.",
      "p1.b1":"Computer-vision interaction to manipulate the scene.","p1.b2":"Real-time modeling and rendering with Three.js.","p1.b3":"Recognition: top scores and advancement to the national stage.",
      "p2.type":"Web application \u00b7 Authentication",
      "p2.desc":"An ATM simulator with sign-up and sign-in powered by Firebase. This project solidified my understanding of authentication flows and data persistence in web applications.",
      "p2.b1":"Authentication and session handling with Firebase.","p2.b2":"Functional interface designed for clarity of use.","p2.b3":"My first public video demo of my work.",
      "p3.type":"Web application \u00b7 AI",
      "p3.desc":"A video game encyclopedia built with Next.js that integrates AI-assisted content generation and local storage with SQLite. It represents my work with more complete full-stack architectures.",
      "p3.b1":"Generative AI integration for content creation.","p3.b2":"Data persistence with SQLite.","p3.b3":"Component-based architecture with React and Next.js.",
      "projects.note":"Beyond these projects, I have built games, simulations, web tools, and 3D/AR experiments, totaling 73 documented projects.",
      "timeline.eyebrow":"Background","timeline.title":"Learning and growth","timeline.lead":"A self-taught journey, built through consistent practice and progressive learning.",
      "t1.title":"Programming fundamentals","t1.desc":"I started programming at age 9 with Scratch. I then explored Roblox Studio (Lua) and 3D Constructor, which laid the foundation for my interest in building interactive experiences.",
      "t2.title":"Transition to web development","t2.desc":"After losing my first projects to a hardware failure, I resumed learning with HTML, CSS, and JavaScript. This stage strengthened my discipline and my ability to start over with better judgment.",
      "t3.title":"Technical consolidation","t3.desc":"Built more than 50 projects across games and web applications. I added Python, Firebase, and LOVE 2D. I published my first video demo of an app with authentication.",
      "t4.title":"Specialization and scientific focus","t4.desc":"Moved to React and Next.js, with projects in Three.js and augmented reality. Presented a 3D simulator at the Pauta Science Fair, advancing to the national stage. I am currently deepening my knowledge of Python, frameworks, and databases.",
      "skills.eyebrow":"Skills","skills.title":"Technical knowledge","skills.lead":"Technologies and tools I use to build my projects.",
      "skills.g1":"Languages & fundamentals","skills.g2":"Frameworks & libraries","skills.g3":"Tools & practice",
      "skills.note":"Currently in continuous learning: Python, frameworks, and databases.",
      "certs.eyebrow":"Certificates","certs.title":"Recognitions and credentials","certs.lead":"Documents that support my training and participation in academic and scientific activities.",
      "c1.type":"Certificate","c1.title":"Programming","c1.desc":"Certifies knowledge and skills in software development and programming.","c1.link":"View document",
      "c2.type":"Certificate","c2.title":"Technology","c2.desc":"Validates training and competencies in technology and web development.","c2.link":"View document",
      "c3.type":"Workshop","c3.title":"Pauta Workshop","c3.desc":"Certifies completion of the Pauta workshop.","c3.link":"View document",
      "c4.type":"Recognition","c4.title":"Top scores at the state fair","c4.desc":"Recognition for achieving one of the highest scores at the state fair.","c4.link":"View document",
      "c5.type":"Recognition","c5.title":"Advancement to the national stage","c5.desc":"Recognition for advancing to the national stage and completing the state stage.","c5.link":"View document",
      "c6.type":"Recognition","c6.title":"Codédex Monthly Challenge (November)","c6.desc":"Winner of the UGC Video Challenge in the Codédex community.","c6.link":"View challenge","c6.proof":"View screenshot",
      "about.eyebrow":"About me","about.title":"AllDays",
      "about.lead":"An 11-year-old self-taught developer with a particular interest in the intersection of technology and biotechnology.",
      "about.p1":"I began programming at age 9 and have since maintained a consistent practice of learning and creating. My education is self-directed, complemented by structured classes and one hour of daily practice. I am interested in building solutions that are clear, functional, and useful.",
      "about.p2":"My professional goal is to become a biotechnologist and apply software development to real scientific problems.",
      "about.locLabel":"Location","about.locValue":"Mexico","about.eduLabel":"Education","about.eduValue":"Homeschooler, self-taught in software development","about.focusLabel":"Focus","about.focusValue":"Biotechnology and web development","about.langLabel":"Languages","about.langValue":"Spanish (native); English and Japanese (learning)",
      "contact.eyebrow":"Contact","contact.title":"Let's connect","contact.lead":"I am open to learning opportunities, collaboration, and purpose-driven projects. If my work is of interest, I would be glad to talk.",
      "contact.mail":"Email","contact.availLabel":"Availability","contact.availText":"Open to learning opportunities, mentorship, and collaboration on technology and science projects.",
      "footer.copy":"\u00a9 2026 AllDays. Software development and biotechnology.",
      "backtop":"Back to top"
    }
  };

  // store original Spanish
  var original = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    original[el.getAttribute('data-i18n')] = el.innerHTML;
  });

  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'es';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (lang === 'en' && translations.en[key]) {
        el.innerHTML = translations.en[key];
      } else if (lang === 'es' && original[key]) {
        el.innerHTML = original[key];
      }
    });
    if (langBtn) {
      langBtn.textContent = lang === 'en' ? 'ES' : 'EN';
      langBtn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a espa\u00f1ol' : 'Switch to English');
      langBtn.title = lang === 'en' ? 'Espa\u00f1ol' : 'English';
    }
    if (backTop) {
      var label = lang === 'en' ? translations.en.backtop : 'Volver al inicio';
      backTop.setAttribute('aria-label', label);
      backTop.setAttribute('title', label);
    }
    document.title = lang === 'en'
      ? 'AllDays | Software Development & Biotechnology'
      : 'AllDays | Desarrollo de software y biotecnolog\u00eda';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', lang === 'en'
        ? 'Portfolio of AllDays, a software developer focused on biotechnology. Projects in web development, 3D visualization, and interactive applications.'
        : 'Portafolio de AllDays, desarrolladora de software con enfoque en biotecnología. Proyectos en desarrollo web, visualización 3D y aplicaciones interactivas.');
    }
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLang(currentLang === 'es' ? 'en' : 'es');
    });
  }

})();
