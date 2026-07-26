const projects = [
    { name: "ajedrez", desc: "Juego de ajedrez completo en el navegador", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Battalla", desc: "Juego de batalla por turnos", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "bob it", desc: "Juego estilo Bop It - reflejos y memoria", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "candy crush 2.0", desc: "Clon de Candy Crush", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "carrera de motos", desc: "Juego de carreras de motos con assets multimedia", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Cells", desc: "Simulación de células biológicas", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "dino", desc: "Clon del juego del dinosaurio de Chrome", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Ecosistema", desc: "Simulador de ecosistema natural", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "emoji chef", desc: "Juego de cocina con emojis", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "games 2", desc: "12 minijuegos: snake, tetris, pong, memory, y más", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "gato 2026", desc: "Juego del gato (tres en línea) en un solo HTML", tags: ["HTML"], category: "game", status: "🟡" },
    { name: "gato nuevo", desc: "Otra versión del juego del gato", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "juego", desc: "Juego híbrido Python + JavaScript", tags: ["HTML", "CSS", "JS", "Python"], category: "game", status: "🟡" },
    { name: "juego de carreras", desc: "Juego de carreras simple", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Juego-con-mi-hermana", desc: "Proyecto colaborativo con mi hermana", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Juego-de-mesa", desc: "Juego de mesa digital", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "javascript-tetris", desc: "Tetris clásico portado de jakesgordon.com", tags: ["HTML", "JS"], category: "game", status: "🟢" },
    { name: "memorama", desc: "Juego de memoria con cartas", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Pelea de robots", desc: "Juego de peleas de robots con sprites", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "sorpresa", desc: "Página sorpresa", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "tetris", desc: "Otra implementación de Tetris", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "terminal-quest", desc: "Juego para aprender comandos Linux y PowerShell - 25 niveles", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Videojuego-dificil", desc: "Videojuego tipo space shooter con múltiples modos", tags: ["HTML", "CSS", "JS"], category: "game", status: "🟡" },
    { name: "Amistad", desc: "App de lista de amigos", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "ayuda-escuela", desc: "Ayudante para tareas escolares", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Cajero", desc: "Cajero automático con autenticación Firebase", tags: ["HTML", "CSS", "JS", "Firebase"], category: "web", status: "🟡" },
    { name: "Club de ciencias", desc: "Página del club de ciencias", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Gumball", desc: "Página fan de Gumball (Cartoon Network)", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "independencia de mexico", desc: "Quiz de la Independencia de México", tags: ["HTML", "CSS", "JS", "Python"], category: "web", status: "🟡" },
    { name: "Nueva carpeta", desc: "App web simple", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Nuevo proyecto", desc: "App de mascota zen", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "nuevo proyecto dibujo", desc: "App generadora de ideas de dibujo", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Pagina web", desc: "Página web genérica", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Pinguinos", desc: "App de pingüinos con backend Firebase", tags: ["HTML", "CSS", "JS", "Firebase"], category: "web", status: "🟡" },
    { name: "proyecto-fungis", desc: "Proyecto de hongos", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "proyecto2lego", desc: "Proyecto relacionado con LEGO", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Relax", desc: "App de relajación y bienestar", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Study-space", desc: "Espacio de estudio virtual", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Tienda", desc: "App de tienda / comercio", tags: ["HTML", "CSS", "JS"], category: "web", status: "🟡" },
    { name: "Arti", desc: "App safe-creative con Vite", tags: ["Vite", "JS"], category: "react", status: "🟡" },
    { name: "Hongos", desc: "App educativa sobre hongos con Next.js", tags: ["Next.js", "React"], category: "react", status: "🟢" },
    { name: "Juego-Interesante", desc: "Hub de juegos 3D con Three.js y Framer Motion", tags: ["Next.js", "Three.js", "TypeScript"], category: "3d", status: "🟡" },
    { name: "lego3 otra vez", desc: "App de ideas de sets LEGO con React", tags: ["React", "Vite"], category: "react", status: "🟢" },
    { name: "paint2.0", desc: "App de dibujo con soporte multi-idioma (i18n)", tags: ["React", "i18next"], category: "react", status: "🟡" },
    { name: "Proyecto-de-videojuego", desc: "Juego Survival Horizon con Vite", tags: ["Vite", "JS"], category: "game", status: "🟡" },
    { name: "wikigamer", desc: "Wiki de videojuegos con IA generativa y SQLite", tags: ["Next.js", "React", "AI", "SQLite"], category: "react", status: "🟢" },
    { name: "Applicacion-enserio-no-web", desc: "Juegos de consola retro en Python (Pacman, Tetris, Snake)", tags: ["Python"], category: "python", status: "🟡" },
    { name: "Juego-para-moviles", desc: "Juegos Pong y Snake en Python", tags: ["Python"], category: "python", status: "🟡" },
    { name: "mascota.py", desc: "Mascota virtual en Python con Pygame", tags: ["Python"], category: "python", status: "🟡" },
    { name: "bio-historia-3d", desc: "App educativa 3D con simulador de célula y escenas históricas de México", tags: ["Next.js", "Three.js", "TypeScript"], category: "3d", status: "🟢" },
    { name: "3d-hongos", desc: "Visualizador 3D de modelo PLY", tags: ["HTML", "3D"], category: "3d", status: "🟡" },
    { name: "Hongos-Vr-1-prueba", desc: "Prueba de realidad aumentada con AR.js", tags: ["HTML", "JS", "AR.js"], category: "3d", status: "🟡" },
    { name: "Visualizador3D", desc: "Visualizador de modelos 3D (GLB)", tags: ["HTML", "3D"], category: "3d", status: "🟡" },
    { name: "PrinceJS", desc: "Reimplementación del Prince of Persia original con Phaser 3", tags: ["Phaser", "JS"], category: "game", status: "🟢" },
];

const skills = [
    { name: "Scratch", level: 95, emoji: "🐱", projects: "Donde todo empezó" },
    { name: "Roblox Studio", level: 70, emoji: "🏗️", projects: "Juegos 3D" },
    { name: "Lua / LOVE 2D", level: 65, emoji: "💜", projects: "Juegos 2D" },
    { name: "HTML/CSS", level: 95, emoji: "🎨", projects: "40+" },
    { name: "JavaScript", level: 90, emoji: "⚡", projects: "40+" },
    { name: "React", level: 70, emoji: "⚛️", projects: "5+" },
    { name: "Next.js", level: 65, emoji: "▲", projects: "4" },
    { name: "TypeScript", level: 55, emoji: "🔷", projects: "3" },
    { name: "Python", level: 60, emoji: "🐍", projects: "5+" },
    { name: "Firebase", level: 55, emoji: "🔥", projects: "2" },
    { name: "Three.js", level: 50, emoji: "🧊", projects: "3" },
    { name: "Git", level: 60, emoji: "🔀", projects: "10+" },
];

let currentFilter = 'all';

function renderProjects(filter = 'all') {
    const grid = document.getElementById('portfolio-grid');
    const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(p => {
        const tagClass = p.category === 'game' ? 'game' : 
                         p.category === 'react' ? 'react' : 
                         p.category === 'python' ? 'python' : 
                         p.category === '3d' ? 'three-d' : '';
        return `
        <div class="portfolio-card">
            <div class="card-header">
                <h3>${p.name}</h3>
                <span class="status">${p.status}</span>
            </div>
            <p>${p.desc}</p>
            <div class="tech-tags">
                ${p.tags.map(t => `<span class="tech-tag ${tagClass}">${t}</span>`).join('')}
            </div>
        </div>
    `}).join('');
}

function filterProjects(category, btn) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(category);
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    container.innerHTML = skills.map(s => `
        <div class="skill-card">
            <div class="skill-card-header">
                <h3>${s.name}</h3>
                <span class="skill-emoji">${s.emoji}</span>
            </div>
            <div class="skill-bar-container">
                <div class="skill-bar" style="width: 0%" data-level="${s.level}"></div>
            </div>
            <div class="skill-info">
                <span>${s.projects} proyectos</span>
                <span>${s.level}%</span>
            </div>
        </div>
    `).join('');

    setTimeout(() => {
        document.querySelectorAll('.skill-bar').forEach(bar => {
            bar.style.width = bar.dataset.level + '%';
        });
    }, 300);
}

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.portfolio-card, .timeline-card, .skill-card, .blog-card, .certificate-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

renderProjects();
renderSkills();
setTimeout(animateOnScroll, 100);
