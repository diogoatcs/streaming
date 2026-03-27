// Gerenciar tema (escuro/claro)
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;

// Verificar tema salvo ou preferência do sistema
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    setTheme(theme);
}

// Definir tema
function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateIcon(theme);
}

// Atualizar ícone do botão
function updateIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Alternar tema
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

// Inicializar tema ao carregar
initTheme();

// Gerenciar seleção de perfil
const profileLinks = document.querySelectorAll('.profile-link');

profileLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        
        // Obter dados do perfil
        const profileName = link.getAttribute('data-profile-name');
        const profileImage = link.getAttribute('data-profile-image');
        
        // Armazenar no localStorage
        localStorage.setItem('activeProfile', JSON.stringify({
            name: profileName,
            image: profileImage
        }));
        
        // Redirecionar para a página de catálogo
        const href = link.getAttribute('href');
        window.location.href = href;
    });
});
