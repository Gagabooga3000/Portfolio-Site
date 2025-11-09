const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.7)';
        navbar.style.boxShadow = 'none';
    }
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (currentScroll >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    lastScroll = currentScroll;
});

const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.querySelector('.skills');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            skillsObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px'
});

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

const cubeContainer = document.querySelector('.cube-container');
if (cubeContainer) {
    let mouseX = 0;
    let mouseY = 0;
    let cubeX = 0;
    let cubeY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) / 50;
        mouseY = (e.clientY - window.innerHeight / 2) / 50;
    });

    const animateCube = () => {
        cubeX += (mouseX - cubeX) * 0.1;
        cubeY += (mouseY - cubeY) * 0.1;
        cubeContainer.style.transform = `rotateX(${cubeY}deg) rotateY(${cubeX}deg)`;
        requestAnimationFrame(animateCube);
    };
    animateCube();
}

const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        hero.style.transform = `translateY(${rate}px)`;
    });
}

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.about-card, .skill-card, .project-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        observer.observe(element);
    });
};

window.addEventListener('load', () => {
    animateOnScroll();
});

const createCursorTrail = () => {
    const trail = [];
    const trailLength = 20;
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.cssText = `position: fixed; width: 4px; height: 4px; background: rgba(99, 102, 241, ${1 - i / trailLength}); border-radius: 50%; pointer-events: none; z-index: 9999; transition: transform 0.1s ease;`;
        document.body.appendChild(dot);
        trail.push({ element: dot, x: 0, y: 0 });
    }
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    const animateTrail = () => {
        let prevX = mouseX;
        let prevY = mouseY;
        
        trail.forEach((dot, index) => {
            const nextX = index === 0 ? mouseX : trail[index - 1].x;
            const nextY = index === 0 ? mouseY : trail[index - 1].y;
            
            dot.x = prevX;
            dot.y = prevY;
            dot.element.style.transform = `translate(${dot.x}px, ${dot.y}px)`;
            
            prevX = nextX;
            prevY = nextY;
        });
        
        requestAnimationFrame(animateTrail);
    };
    
    animateTrail();
};

if (window.innerWidth > 768) {
    createCursorTrail();
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `position: absolute; width: ${size}px; height: ${size}px; border-radius: 50%; background: rgba(255, 255, 255, 0.3); left: ${x}px; top: ${y}px; transform: scale(0); animation: ripple 0.6s ease-out; pointer-events: none;`;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

const style = document.createElement('style');
style.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
document.head.appendChild(style);

const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

window.addEventListener('scroll', throttle(() => {}, 100));

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.opacity = '1';
        }, 1000);
    }
});

const progressBar = document.getElementById('progressBar');
if (progressBar) {
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

const scrollToTopBtn = document.getElementById('scrollToTop');
if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

const animateStats = () => {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    stats.forEach(stat => {
        observer.observe(stat);
    });
};

window.addEventListener('load', () => {
    setTimeout(animateStats, 1500);
});

const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const guessResult = document.getElementById('guessResult');
const guessAttempts = document.getElementById('guessAttempts');
const resetGuess = document.getElementById('resetGuess');

guessBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        guessResult.textContent = 'Введите число от 1 до 100!';
        guessResult.style.color = '#ef4444';
        return;
    }
    
    attempts++;
    guessAttempts.textContent = attempts;
    
    if (guess === secretNumber) {
        guessResult.textContent = `🎉 Поздравляю! Вы угадали за ${attempts} попыток!`;
        guessResult.style.color = '#10b981';
        guessBtn.disabled = true;
    } else if (guess < secretNumber) {
        guessResult.textContent = '📈 Слишком мало! Попробуйте больше.';
        guessResult.style.color = '#f59e0b';
    } else {
        guessResult.textContent = '📉 Слишком много! Попробуйте меньше.';
        guessResult.style.color = '#f59e0b';
    }
    
    guessInput.value = '';
    guessInput.focus();
});

resetGuess.addEventListener('click', () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    guessAttempts.textContent = '0';
    guessResult.textContent = '';
    guessInput.value = '';
    guessBtn.disabled = false;
    guessInput.focus();
});

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        guessBtn.click();
    }
});

const reactionBox = document.getElementById('reactionBox');
const reactionStart = document.getElementById('reactionStart');
const reactionClick = document.getElementById('reactionClick');
const reactionResult = document.getElementById('reactionResult');
const bestReaction = document.getElementById('bestReaction');

let startTime = 0;
let bestTime = localStorage.getItem('bestReaction') || null;

if (bestTime) {
    bestReaction.textContent = bestTime;
}

reactionStart.addEventListener('click', () => {
    reactionBox.className = 'reaction-box waiting';
    reactionBox.innerHTML = '<p>Ждите...</p>';
    reactionStart.disabled = true;
    reactionClick.disabled = true;
    
    const waitTime = Math.random() * 3000 + 2000;
    
    setTimeout(() => {
        reactionBox.className = 'reaction-box ready';
        reactionBox.innerHTML = '<p>НАЖМИТЕ СЕЙЧАС!</p>';
        reactionClick.disabled = false;
        startTime = Date.now();
    }, waitTime);
});

reactionClick.addEventListener('click', () => {
    if (reactionBox.classList.contains('ready')) {
        const reactionTime = Date.now() - startTime;
        reactionResult.textContent = `Ваша реакция: ${reactionTime} мс`;
        reactionResult.style.color = '#10b981';
        
        if (!bestTime || reactionTime < bestTime) {
            bestTime = reactionTime;
            bestReaction.textContent = bestTime;
            localStorage.setItem('bestReaction', bestTime);
        }
        
        reactionBox.className = 'reaction-box';
        reactionBox.innerHTML = '<p>Нажми "Старт" и жди зеленого цвета</p>';
        reactionStart.disabled = false;
        reactionClick.disabled = true;
    } else {
        reactionResult.textContent = 'Слишком рано! Дождитесь зеленого цвета.';
        reactionResult.style.color = '#ef4444';
        reactionBox.className = 'reaction-box';
        reactionBox.innerHTML = '<p>Нажми "Старт" и жди зеленого цвета</p>';
        reactionStart.disabled = false;
        reactionClick.disabled = true;
    }
});

const mathQuestion = document.getElementById('mathQuestion');
const mathAnswer = document.getElementById('mathAnswer');
const mathSubmit = document.getElementById('mathSubmit');
const mathStart = document.getElementById('mathStart');
const mathScore = document.getElementById('mathScore');
const mathTime = document.getElementById('mathTime');

let score = 0;
let timeLeft = 30;
let gameInterval = null;
let currentAnswer = 0;

function generateQuestion() {
    const num1 = Math.floor(Math.random() * 50) + 1;
    const num2 = Math.floor(Math.random() * 50) + 1;
    const operations = ['+', '-', '*'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    
    let answer;
    switch(op) {
        case '+':
            answer = num1 + num2;
            break;
        case '-':
            answer = num1 - num2;
            break;
        case '*':
            answer = num1 * num2;
            break;
    }
    
    mathQuestion.textContent = `${num1} ${op} ${num2} = ?`;
    currentAnswer = answer;
    return answer;
}

mathStart.addEventListener('click', () => {
    score = 0;
    timeLeft = 30;
    mathScore.textContent = '0';
    mathTime.textContent = '30';
    mathStart.disabled = true;
    mathSubmit.disabled = false;
    mathAnswer.disabled = false;
    mathAnswer.focus();
    
    generateQuestion();
    
    gameInterval = setInterval(() => {
        timeLeft--;
        mathTime.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            mathStart.disabled = false;
            mathSubmit.disabled = true;
            mathAnswer.disabled = true;
            mathQuestion.textContent = `Игра окончена! Правильных ответов: ${score}`;
            mathAnswer.value = '';
        }
    }, 1000);
});

mathSubmit.addEventListener('click', () => {
    const userAnswer = parseInt(mathAnswer.value);
    
    if (userAnswer === currentAnswer) {
        score++;
        mathScore.textContent = score;
        mathAnswer.value = '';
        generateQuestion();
        mathAnswer.focus();
    } else {
        mathAnswer.value = '';
        mathAnswer.focus();
    }
});

mathAnswer.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        mathSubmit.click();
    }
});

