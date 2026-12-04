document.addEventListener('DOMContentLoaded', () => {
  const triggerBtn = document.getElementById('a11y-trigger');
  const dialog = document.getElementById('a11y-menu-dialog');
  const closeBtn = document.getElementById('a11y-close-btn');
  const resetBtn = document.getElementById('a11y-reset-btn');
  const toggles = document.querySelectorAll('.a11y-toggle');
  
  // Obter elementos focáveis para o Focus Trap (para utilizadores de teclado)
  const focusableElements = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  if (!triggerBtn || !dialog) return;
  // 1. Lógica para Abrir e Fechar o menu
  const toggleMenu = (open) => {
    if (open) {
      dialog.classList.remove('hidden');
      triggerBtn.setAttribute('aria-expanded', 'true');
      firstFocusable.focus();
    } else {
      dialog.classList.add('hidden');
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.focus();
    }
  };

  triggerBtn.addEventListener('click', () => toggleMenu(dialog.classList.contains('hidden')));
  closeBtn.addEventListener('click', () => toggleMenu(false));

  // Fechar o menu com a tecla ESC
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMenu(false);
  });

  // 2. Focus Trap (Não deixa o TAB sair do menu enquanto ele estiver aberto)
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    
    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  });

  // 3. Aplicar as classes no HTML/Body
  const applySettings = (action, isActive) => {
    const target = action === 'toggle-text-size' ? document.documentElement : document.body;
    const className = `a11y-${action.replace('toggle-', '')}`; 
    
    if (isActive) {
      target.classList.add(className);
    } else {
      target.classList.remove(className);
    }
  };

  // Carregar preferências quando a página abre (da navegação anterior)
  const loadPreferences = () => {
    toggles.forEach(btn => {
      const action = btn.getAttribute('data-action');
      const isSavedActive = localStorage.getItem(action) === 'true';
      
      btn.setAttribute('aria-pressed', isSavedActive);
      applySettings(action, isSavedActive);
    });
  };

  // 4. Detetar cliques nos botões de opções
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const isCurrentlyActive = btn.getAttribute('aria-pressed') === 'true';
      const newState = !isCurrentlyActive;

      btn.setAttribute('aria-pressed', newState);
      applySettings(action, newState);
      localStorage.setItem(action, newState);
    });
  });

  // 5. Botão "Repor Definições" (Limpa tudo)
  resetBtn.addEventListener('click', () => {
    toggles.forEach(btn => {
      const action = btn.getAttribute('data-action');
      btn.setAttribute('aria-pressed', 'false');
      applySettings(action, false);
      localStorage.removeItem(action);
    });
  });

  // Executar a função de carregamento
  loadPreferences();
});