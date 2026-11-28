// Главный скрипт для сайта "Баня на Пушкина"

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех компонентов
    initPreloader();
    initNavigation();
    initScrollAnimations();
    initHeroEffects();
    initFormValidation();
    initInteractiveElements();
    initHoverEffects();
    initAOS();
});

// Прелоадер с прогрессом
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (preloader && progressFill && progressText) {
        let progress = 0;
        const totalTime = 2000; // 2 секунды
        const intervalTime = 30; // обновлять каждые 30ms
        const steps = totalTime / intervalTime;
        const increment = 100 / steps;
        
        const progressInterval = setInterval(() => {
            progress += increment;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                
                // Завершаем загрузку
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }, 600);
                }, 300);
            }
            
            // Обновляем прогресс
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.round(progress) + '%';
            
            // Обновляем статус в зависимости от прогресса
            const statusElement = document.querySelector('.preloader-status');
            if (statusElement) {
                if (progress < 30) {
                    statusElement.textContent = 'Загрузка ресурсов...';
                } else if (progress < 60) {
                    statusElement.textContent = 'Подготовка контента...';
                } else if (progress < 90) {
                    statusElement.textContent = 'Инициализация интерфейса...';
                } else {
                    statusElement.textContent = 'Готово!';
                }
            }
        }, intervalTime);
    } else {
        // Fallback если элементы не найдены
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 600);
            }
        }, 1500);
    }
}

// Навигация
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Плавный скролл
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Обновляем активную ссылку
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Определение активной секции при скролле
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Изменение навигации при скролле
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.padding = '15px 40px';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
            navbar.style.padding = '20px 40px';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Анимации при скролле
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Особые анимации для разных элементов
                if (entry.target.classList.contains('feature-card')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
                
                if (entry.target.classList.contains('award-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, entry.target.dataset.delay || 0);
                }
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами
    document.querySelectorAll('.feature-card, .award-card, .feature-highlight, .gallery-item').forEach((el, index) => {
        el.style.transform = 'translateY(30px)';
        el.style.opacity = '0';
        el.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
        
        if (el.classList.contains('award-card')) {
            el.dataset.delay = (index % 4) * 100;
        }
        
        observer.observe(el);
    });
}

// Эффекты в геро-секции
function initHeroEffects() {
    const heroImage = document.querySelector('.hero-image');
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroImage) {
        // Параллакс эффект
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(${scrolled * 0.05}px)`;
            
            if (heroTitle) {
                heroTitle.style.transform = `translateY(${scrolled * 0.1}px)`;
            }
        });
    }
    
    // Анимация статистики
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + (stat.textContent.includes('%') ? '%' : '');
        }, 30);
    });
}

// Валидация формы
function initFormValidation() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const inputs = this.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
            } else {
                input.style.borderColor = 'rgba(212, 175, 55, 0.3)';
            }
            
            // Проверка телефона
            if (input.type === 'tel') {
                const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
                if (!phoneRegex.test(input.value)) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                }
            }
        });
        
        if (isValid) {
            // Симуляция отправки
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Успешно!';
                submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = 'linear-gradient(135deg, #d4af37 0%, #f4e4a6 100%)';
                    form.reset();
                    
                    // Показать уведомление
                    showNotification('Бронирование успешно отправлено!');
                }, 2000);
            }, 1500);
        } else {
            showNotification('Пожалуйста, заполните все поля правильно', 'error');
        }
    });
}

// Интерактивные элементы
function initInteractiveElements() {
    // Кнопки бронирования
    const bookingBtns = document.querySelectorAll('.btn-book, .btn-cta-primary');
    bookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
            const form = document.querySelector('#booking-form input');
            if (form) form.focus();
        });
    });
    
    // Кнопка виртуального тура
    const tourBtn = document.querySelector('.btn-cta-secondary');
    if (tourBtn) {
        tourBtn.addEventListener('click', () => {
            showNotification('Виртуальный тур в разработке...');
        });
    }
    
    // Карточки наград - эффект при наведении
    const awardCards = document.querySelectorAll('.award-card');
    awardCards.forEach(card => {
        const badge = card.querySelector('.award-badge');
        
        card.addEventListener('mouseenter', () => {
            if (badge) {
                badge.style.transform = 'scale(1.1) rotate(5deg)';
                badge.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (badge) {
                badge.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Эффекты при наведении
function initHoverEffects() {
    // Градиентные тексты
    const gradientTexts = document.querySelectorAll('.hero-title, .section-title, .contact-title');
    
    gradientTexts.forEach(text => {
        text.addEventListener('mouseenter', function() {
            this.style.transition = 'background-position 0.8s ease';
            this.style.backgroundPosition = '100% 50%';
        });
        
        text.addEventListener('mouseleave', function() {
            this.style.backgroundPosition = '0% 50%';
        });
    });
    
    // Кнопки с эффектом свечения
    const buttons = document.querySelectorAll('.btn-cta-primary, .btn-submit, .btn-book');
    
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 32px rgba(212, 175, 55, 0.3)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

// Инициализация AOS-like эффектов
function initAOS() {
    const elements = document.querySelectorAll('.feature-card, .award-card, .feature-highlight');
    
    elements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });
}

// Всплывающие уведомления
function showNotification(message, type = 'success') {
    // Удаляем старые уведомления
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(n => n.remove());
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Стили
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)' : 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
        color: 'white',
        padding: '15px 25px',
        borderRadius: '8px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        zIndex: '10000',
        transform: 'translateX(150%)',
        transition: 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    });
    
    // Показываем
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Скрываем через 4 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 4000);
}

// Добавляем стили для уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        font-weight: 500;
    }
    
    .notification-content i {
        font-size: 20px;
    }
`;
document.head.appendChild(notificationStyles);

// Инициализация текущей даты в форме
function initDatePicker() {
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
        // Устанавливаем минимальную дату - сегодня
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        
        // Устанавливаем значение по умолчанию - завтра
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }
}

// Инициализация времени
function initTimePicker() {
    const timeInput = document.querySelector('input[type="time"]');
    if (timeInput) {
        // Устанавливаем значение по умолчанию - 18:00
        timeInput.value = '18:00';
        
        // Минимальное и максимальное время работы
        timeInput.min = '10:00';
        timeInput.max = '23:00';
    }
}

// Запускаем инициализацию полей даты и времени
setTimeout(() => {
    initDatePicker();
    initTimePicker();
}, 100);

// Простой консольный лог для отладки
console.log('Сайт "Баня на Пушкина" инициализирован');
console.log('Версия: 1.0.0');
console.log('Дата сборки: ' + new Date().toLocaleDateString('ru-RU'));