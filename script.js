// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // Mettre en évidence la page active dans la navigation
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.bottom-nav a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentLocation.includes(linkPath)) {
            link.classList.add('active');
        }
    });

    // Animation d'entrée pour le contenu principal
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.style.opacity = '0';
        setTimeout(() => {
            mainContent.style.transition = 'opacity 0.5s ease';
            mainContent.style.opacity = '1';
        }, 100);
    }

    // Effet interactif sur les cartes
    const cards = document.querySelectorAll('.card, .grid-item, .chapitre-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Ne pas appliquer si c'est un lien qu'on veut suivre normalement
            if (this.tagName === 'A') return;
            
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // Barre de progression de lecture
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Gestion des erreurs d'images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/1200x400?text=Image+non+disponible';
        });
    });

    // Effet de survol pour les icônes
    const icons = document.querySelectorAll('.icon-box i');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Initialiser la FAQ
    initializeFaq();

    console.log('🌍 Site sur la modernité chargé avec succès !');
});

// Fonction pour la FAQ
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
    
    // Fermer les autres questions (optionnel)
    // const allFaqItems = document.querySelectorAll('.faq-item');
    // allFaqItems.forEach(item => {
    //     if (item !== faqItem) {
    //         item.classList.remove('active');
    //     }
    // });
}

// Initialiser la FAQ
function initializeFaq() {
    // S'assurer que toutes les FAQ sont fermées au départ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.classList.remove('active');
    });
}

// Fonction pour remonter en haut de page
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Ajouter un bouton "Retour en haut"
window.addEventListener('scroll', function() {
    const existingBtn = document.getElementById('scroll-top');
    
    if (window.scrollY > 500) {
        if (!existingBtn) {
            const btn = document.createElement('button');
            btn.id = 'scroll-top';
            btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            btn.setAttribute('aria-label', 'Retour en haut');
            btn.onclick = scrollToTop;
            document.body.appendChild(btn);
        }
    } else {
        if (existingBtn) {
            existingBtn.remove();
        }
    }
});

// Animation au défilement
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.grid-item, .card, .timeline-item');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // Si l'élément est visible dans la fenêtre
        if (position.top < window.innerHeight - 100 && position.bottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});
// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================================
    // 1. NAVIGATION - PAGE ACTIVE
    // ===========================================
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.bottom-nav a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        // Vérifier si le lien correspond à la page actuelle
        if (currentLocation.includes(linkPath) || 
            (currentLocation.endsWith('/') && linkPath === 'index.html')) {
            link.classList.add('active');
        }
    });

    // ===========================================
    // 2. ANIMATION D'ENTRÉE
    // ===========================================
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.style.opacity = '0';
        setTimeout(() => {
            mainContent.style.transition = 'opacity 0.6s ease';
            mainContent.style.opacity = '1';
        }, 100);
    }

    // ===========================================
    // 3. EFFETS INTERACTIFS SUR LES CARTES
    // ===========================================
    const cards = document.querySelectorAll('.card, .grid-item, .chapitre-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(212, 175, 55, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.05)';
        });
        
        // Effet de clic
        card.addEventListener('click', function(e) {
            // Ne pas appliquer si c'est un lien qu'on veut suivre normalement
            if (this.tagName === 'A') return;
            
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // ===========================================
    // 4. BARRE DE PROGRESSION DE LECTURE
    // ===========================================
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #d4af37, #1a2634);
        z-index: 1000;
        transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ===========================================
    // 5. GESTION DES ERREURS D'IMAGES
    // ===========================================
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/1200x400?text=Image+non+disponible';
            this.alt = 'Image non disponible';
        });
    });

    // ===========================================
    // 6. EFFETS DE SURVOL POUR LES ICÔNES
    // ===========================================
    const icons = document.querySelectorAll('.icon-box i');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===========================================
    // 7. INITIALISATION DE LA FAQ (si présente)
    // ===========================================
    initializeFaq();

    // ===========================================
    // 8. INITIALISATION DU QUIZ (si présent)
    // ===========================================
    initializeQuiz();

    // ===========================================
    // 9. BOUTON "RETOUR EN HAUT"
    // ===========================================
    setupScrollToTop();

    // ===========================================
    // 10. ANIMATION AU DÉFILEMENT
    // ===========================================
    setupScrollAnimation();

    console.log('🌍 Site sur la modernité chargé avec succès !');
});

// ===============================================
// FONCTION POUR LA FAQ
// ===============================================
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
    
    // Changer l'icône
    const icon = element.querySelector('i.fa-chevron-down, i.fa-chevron-up');
    if (icon) {
        if (faqItem.classList.contains('active')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    }
}

function initializeFaq() {
    // S'assurer que toutes les FAQ sont fermées au départ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.classList.remove('active');
    });
}

// ===============================================
// FONCTIONS POUR LE QUIZ
// ===============================================

// Réponses correctes pour le quiz
const correctAnswers = {
    'q1': 'B',
    'q2': 'A',
    'q3': 'B',
    'q4': 'A',
    'q5': 'B',
    'q6': 'B'
};

let answeredQuestions = {};
let score = 0;

function checkAnswer(element, questionId, selectedOption) {
    // Empêcher de répondre plusieurs fois
    if (answeredQuestions[questionId]) {
        // Petite animation pour indiquer que c'est déjà répondu
        element.style.transform = 'scale(0.98)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
        return;
    }

    const questionDiv = document.getElementById(questionId);
    const options = questionDiv.querySelectorAll('.option');
    const explanation = document.getElementById('exp' + questionId.slice(1));
    
    // Désactiver toutes les options
    options.forEach(opt => {
        opt.classList.add('disabled');
    });

    // Vérifier la réponse
    const isCorrect = (selectedOption === correctAnswers[questionId]);
    
    if (isCorrect) {
        element.classList.add('correct');
        element.querySelector('.feedback-icon').innerHTML = '<i class="fas fa-check-circle"></i>';
        score++;
        
        // Effet sonore (simulé)
        console.log('✅ Bonne réponse !');
    } else {
        element.classList.add('wrong');
        element.querySelector('.feedback-icon').innerHTML = '<i class="fas fa-times-circle"></i>';
        
        // Montrer la bonne réponse
        options.forEach(opt => {
            const letter = opt.querySelector('.option-letter').textContent;
            if (letter === correctAnswers[questionId]) {
                opt.classList.add('correct');
                opt.querySelector('.feedback-icon').innerHTML = '<i class="fas fa-check-circle"></i>';
            }
        });
        
        console.log('❌ Mauvaise réponse');
    }

    // Marquer comme répondu
    answeredQuestions[questionId] = true;
    
    // Mettre à jour le score
    updateScore();
    
    // Afficher l'explication
    if (explanation) {
        explanation.classList.add('show');
        
        // Faire défiler jusqu'à l'explication
        setTimeout(() => {
            explanation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
    }
}

function updateScore() {
    const scoreBox = document.getElementById('scoreBox');
    if (!scoreBox) return;
    
    const totalQuestions = Object.keys(correctAnswers).length;
    scoreBox.textContent = `Score: ${score} / ${totalQuestions}`;
    
    // Changer la couleur selon le score
    if (score === totalQuestions) {
        scoreBox.style.background = '#28a745';
        scoreBox.innerHTML = '🎉 Parfait ! ' + score + '/' + totalQuestions + ' 🎉';
        
        // Confettis (effet visuel simple)
        confettiEffect();
    } else if (score >= totalQuestions - 2) {
        scoreBox.style.background = '#17a2b8';
    } else {
        scoreBox.style.background = '#1a2634';
    }
}

function resetQuiz() {
    // Réinitialiser les variables
    answeredQuestions = {};
    score = 0;
    
    // Réinitialiser l'affichage
    const quizItems = document.querySelectorAll('.quiz-item');
    quizItems.forEach(item => {
        const options = item.querySelectorAll('.option');
        const explanation = item.querySelector('.explanation-box');
        
        options.forEach(opt => {
            opt.classList.remove('correct', 'wrong', 'disabled');
            opt.querySelector('.feedback-icon').innerHTML = '';
        });
        
        if (explanation) {
            explanation.classList.remove('show');
        }
    });
    
    // Réinitialiser le score
    const scoreBox = document.getElementById('scoreBox');
    if (scoreBox) {
        scoreBox.style.background = '#1a2634';
        scoreBox.textContent = 'Score: 0 / ' + Object.keys(correctAnswers).length;
    }
    
    console.log('🔄 Quiz réinitialisé');
}

function initializeQuiz() {
    // Vérifier si on est sur la page quiz
    if (document.getElementById('quizContainer')) {
        resetQuiz();
    }
}

// Effet de confettis simplifié
function confettiEffect() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -10px;
            width: 8px;
            height: 8px;
            background: ${['#d4af37', '#1a2634', '#28a745'][Math.floor(Math.random() * 3)]};
            border-radius: 50%;
            z-index: 9999;
            pointer-events: none;
            animation: fall ${Math.random() * 3 + 2}s linear forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
    
    // Ajouter l'animation si elle n'existe pas
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===============================================
// FONCTION POUR LE BOUTON RETOUR EN HAUT
// ===============================================
function setupScrollToTop() {
    window.addEventListener('scroll', function() {
        const existingBtn = document.getElementById('scroll-top');
        
        if (window.scrollY > 500) {
            if (!existingBtn) {
                const btn = document.createElement('button');
                btn.id = 'scroll-top';
                btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
                btn.setAttribute('aria-label', 'Retour en haut');
                btn.style.cssText = `
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: #d4af37;
                    color: #1a2634;
                    border: none;
                    cursor: pointer;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                    z-index: 999;
                    font-size: 1.2rem;
                    transition: all 0.3s ease;
                    opacity: 0;
                    transform: scale(0.8);
                `;
                
                // Animation d'apparition
                setTimeout(() => {
                    btn.style.opacity = '1';
                    btn.style.transform = 'scale(1)';
                }, 50);
                
                btn.onclick = scrollToTop;
                
                btn.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.1)';
                    this.style.background = '#1a2634';
                    this.style.color = '#d4af37';
                });
                
                btn.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                    this.style.background = '#d4af37';
                    this.style.color = '#1a2634';
                });
                
                document.body.appendChild(btn);
            }
        } else {
            if (existingBtn) {
                existingBtn.style.opacity = '0';
                existingBtn.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    if (existingBtn && existingBtn.parentNode) {
                        existingBtn.remove();
                    }
                }, 300);
            }
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===============================================
// ANIMATION AU DÉFILEMENT
// ===============================================
function setupScrollAnimation() {
    // Observer les éléments pour les animer à l'apparition
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.grid-item, .card, .timeline-item, .chapitre-card, .faq-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===============================================
// FONCTIONS UTILITAIRES
// ===============================================

// Afficher un message de bienvenue dans la console
console.log('%c🏛️ Site sur la Modernité', 'font-size: 20px; color: #d4af37; font-weight: bold');
console.log('%cRéalisé par Sophie, Lucas, Emma, Thomas et Léa', 'font-size: 14px; color: #1a2634');
console.log('%cCliquez sur les questions pour voir les réponses !', 'font-size: 12px; color: #666');

// Détecter si l'utilisateur est sur mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Adapter certains comportements pour mobile
if (isMobile()) {
    console.log('📱 Version mobile détectée');
}

// Sauvegarder le score dans localStorage (optionnel)
function saveScore(score) {
    const bestScore = localStorage.getItem('bestScore');
    if (!bestScore || score > parseInt(bestScore)) {
        localStorage.setItem('bestScore', score);
        console.log('🏆 Nouveau record !');
    }
}

// Charger le meilleur score
function loadBestScore() {
    const bestScore = localStorage.getItem('bestScore');
    if (bestScore) {
        console.log(`🏆 Meilleur score: ${bestScore}/6`);
    }
}

// ===============================================
// GESTION DES ÉVÉNEMENTS GLOBAUX
// ===============================================

// Sauvegarder la position de défilement quand on quitte la page
window.addEventListener('beforeunload', function() {
    sessionStorage.setItem('scrollPosition', window.scrollY);
});

// Restaurer la position de défilement quand on revient
window.addEventListener('load', function() {
    const savedPosition = sessionStorage.getItem('scrollPosition');
    if (savedPosition) {
        window.scrollTo(0, parseInt(savedPosition));
    }
});

// Détecter les changements de taille d'écran
window.addEventListener('resize', function() {
    if (isMobile()) {
        console.log('📱 Mode mobile');
    } else {
        console.log('💻 Mode desktop');
    }
});