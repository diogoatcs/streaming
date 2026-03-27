// Recuperar e exibir o perfil ativo do localStorage
document.addEventListener('DOMContentLoaded', () => {
    const activeProfile = localStorage.getItem('activeProfile');
    
    if (activeProfile) {
        try {
            const profile = JSON.parse(activeProfile);
            
            // Atualizar nome do perfil
            const profileNameElement = document.getElementById('active-profile-name');
            if (profileNameElement) {
                profileNameElement.textContent = profile.name;
            }
            
            // Atualizar imagem do perfil
            const profileImageElement = document.getElementById('active-profile-image');
            if (profileImageElement) {
                profileImageElement.src = profile.image;
                profileImageElement.alt = `Perfil: ${profile.name}`;
            }
        } catch (error) {
            console.error('Erro ao recuperar perfil do localStorage:', error);
        }
    }
});
