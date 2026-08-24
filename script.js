/* ==========================================================================
   GOUTHAMI - MODERN AI & DATA PORTFOLIO SCRIPT ENGINE
   Features: Neural Node Canvas, Ask My Portfolio AI Chatbot, Case Study Modal,
   Toast Notifications, Editable Link Handlers, & Scroll Animations.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. STICKY NAVBAR & MOBILE MENU TOGGLE
       ---------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll Navbar Background Change
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // Mobile Menu Toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close Mobile Menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (navToggle) {
                    navToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            }
        });
    });

    // Active Section Scrollspy
    const sections = document.querySelectorAll('section[id]');
    function highlightActiveSection() {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }


    /* ----------------------------------------------------------------------
       2. HERO CANVAS - INTERACTIVE NEURAL NODE GRAPH
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        const particleCount = 45;
        let mouse = { x: null, y: null, radius: 120 };

        function resizeCanvas() {
            width = canvas.parentElement.clientWidth;
            height = canvas.parentElement.clientHeight;
            canvas.width = width;
            canvas.height = height;
            initParticles();
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
                this.radius = Math.random() * 2.2 + 1.2;
                this.color = Math.random() > 0.5 ? '#8B5CF6' : '#06B6D4';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse interaction
                if (mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        let force = (mouse.radius - dist) / mouse.radius;
                        this.x -= (dx / dist) * force * 3;
                        this.y -= (dy / dist) * force * 3;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dx = particles[i].x - particles[j].x;
                    let dy = particles[i].y - particles[j].y;
                    let dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        let opacity = 1 - (dist / 110);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.35})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            connectParticles();
            requestAnimationFrame(animateCanvas);
        }

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        canvas.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateCanvas();
    }


    /* ----------------------------------------------------------------------
       3. ASK MY PORTFOLIO — INTERACTIVE AI ASSISTANT
       ---------------------------------------------------------------------- */
    const aiChatWindow = document.getElementById('ai-chat-window');
    const aiInputForm = document.getElementById('ai-input-form');
    const aiUserInput = document.getElementById('ai-user-input');
    const aiChips = document.querySelectorAll('.ai-chip');

    // Portfolio Knowledge Base
    const portfolioKB = {
        who: "Gouthami is a final-year B.Tech Computer Science and Engineering student graduating in 2027 with a CGPA of 8.2. She is passionate about problem solving, Python programming, SQL, data analytics, and architecting practical technology solutions.",
        skills: "Gouthami's core technical toolkit includes:\n• Programming & Data: Python, SQL, SQLite\n• Web Development: HTML, CSS, Flask\n• Tools & Version Control: VS Code, GitHub\n• Core Strengths: Problem Solving, Quick Learning, Team Collaboration, Communication, and Continuous Learning.",
        careergenie: "CareerGenie is Gouthami's flagship project—a rule-based career guidance and placement support system designed using Python, Flask, SQLite, HTML, and CSS. It provides structured career exploration, skill gap analysis, resume evaluation, and personalized role roadmaps. (Note: CareerGenie is built explicitly as a deterministic rule-based system).",
        projects: "Gouthami has developed impressive technical projects:\n1. CareerGenie: A smart rule-based placement guide and resume evaluator (Flask + SQLite).\n2. Smart Task Manager: A Python task management application with JSON storage persistence, task status tracking, and CRUD capabilities.",
        technologies: "She actively works with Python, SQL, SQLite, HTML, CSS, Flask, JSON, VS Code, and GitHub. Her domain interests span Data Analytics, Artificial Intelligence, and Software Engineering.",
        contact: "You can connect with Gouthami via LinkedIn (linkedin.com/in/gouthami), GitHub (github.com/gouthami), or Email (gouthami@example.com). She welcomes inquiries regarding internships, campus recruitment, and tech collaborations!",
        education: "Gouthami is pursuing her B.Tech in Computer Science and Engineering (Final Year, Class of 2027) with a CGPA of 8.2.",
        certifications: "She holds the 'Python Essentials 1' certification from Cisco Networking Academy, demonstrating strong foundational knowledge in Python syntax, data structures, and functions.",
        resume: "You can download Gouthami's full resume using the 'Download Resume' button in the top navigation header!"
    };

    // Chip Click Handlers
    aiChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const questionText = chip.getAttribute('data-question');
            processUserQuery(questionText);
        });
    });

    // Form Submit Handler
    if (aiInputForm) {
        aiInputForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = aiUserInput.value.trim();
            if (query) {
                processUserQuery(query);
                aiUserInput.value = '';
            }
        });
    }

    function processUserQuery(userQuery) {
        // Render User Message
        appendMessage('user', userQuery);

        // Match Query to Knowledge Base
        const lowerQuery = userQuery.toLowerCase();
        let answer = "";

        if (lowerQuery.includes('who') || lowerQuery.includes('gouthami') || lowerQuery.includes('about') || lowerQuery.includes('bio')) {
            answer = portfolioKB.who;
        } else if (lowerQuery.includes('skill') || lowerQuery.includes('language') || lowerQuery.includes('stack')) {
            answer = portfolioKB.skills;
        } else if (lowerQuery.includes('careergenie') || lowerQuery.includes('guidance') || lowerQuery.includes('resume evaluator')) {
            answer = portfolioKB.careergenie;
        } else if (lowerQuery.includes('project') || lowerQuery.includes('built') || lowerQuery.includes('work')) {
            answer = portfolioKB.projects;
        } else if (lowerQuery.includes('tech') || lowerQuery.includes('tools') || lowerQuery.includes('flask') || lowerQuery.includes('python')) {
            answer = portfolioKB.technologies;
        } else if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach') || lowerQuery.includes('linkedin') || lowerQuery.includes('hire')) {
            answer = portfolioKB.contact;
        } else if (lowerQuery.includes('education') || lowerQuery.includes('cgpa') || lowerQuery.includes('b.tech') || lowerQuery.includes('college') || lowerQuery.includes('graduat')) {
            answer = portfolioKB.education;
        } else if (lowerQuery.includes('certif') || lowerQuery.includes('cisco') || lowerQuery.includes('course')) {
            answer = portfolioKB.certifications;
        } else if (lowerQuery.includes('resume') || lowerQuery.includes('cv')) {
            answer = portfolioKB.resume;
        } else {
            answer = `I found information on Gouthami's portfolio related to your query! Gouthami is a final-year CSE student (2027 grad) specializing in Python, SQL, and Data Analytics. Her main project is CareerGenie (a rule-based placement guide). Feel free to ask about her skills, CareerGenie, or contact details!`;
        }

        // Render AI Streaming Response
        setTimeout(() => {
            streamAssistantResponse(answer);
        }, 300);
    }

    function appendMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}-message`;
        
        const avatarIcon = sender === 'assistant' ? 'fa-solid fa-robot' : 'fa-solid fa-user';
        
        msgDiv.innerHTML = `
            <div class="msg-avatar"><i class="${avatarIcon}"></i></div>
            <div class="msg-content"><p>${escapeHTML(text)}</p></div>
        `;
        
        aiChatWindow.appendChild(msgDiv);
        aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
    }

    function streamAssistantResponse(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message assistant-message';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'msg-content';
        const pElem = document.createElement('p');
        
        msgDiv.innerHTML = `<div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>`;
        contentDiv.appendChild(pElem);
        msgDiv.appendChild(contentDiv);
        aiChatWindow.appendChild(msgDiv);

        let i = 0;
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        pElem.appendChild(cursor);

        const formattedText = text.replace(/\n/g, '<br>');
        
        // Fast typewriter effect
        const timer = setInterval(() => {
            if (i < text.length) {
                pElem.innerHTML = escapeHTML(text.substring(0, i + 1)).replace(/\n/g, '<br>') + '<span class="typing-cursor"></span>';
                i++;
                aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
            } else {
                clearInterval(timer);
                pElem.innerHTML = escapeHTML(text).replace(/\n/g, '<br>');
                aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
            }
        }, 12);
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }


    /* ----------------------------------------------------------------------
       4. CAREERGENIE ARCHITECTURE MODAL
       ---------------------------------------------------------------------- */
    const modal = document.getElementById('careergenie-modal');
    const btnOpenDetails = document.getElementById('btn-details-careergenie');
    const btnCloseModal = document.getElementById('modal-close-btn');
    const btnDoneModal = document.getElementById('modal-done-btn');

    if (modal && btnOpenDetails) {
        btnOpenDetails.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });

        const closeModalFunc = () => modal.classList.remove('active');

        if (btnCloseModal) btnCloseModal.addEventListener('click', closeModalFunc);
        if (btnDoneModal) btnDoneModal.addEventListener('click', closeModalFunc);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModalFunc();
        });
    }


    /* ----------------------------------------------------------------------
       5. EDITABLE LINK CLICK NOTIFICATIONS & TOAST SYSTEM
       ---------------------------------------------------------------------- */
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, icon = 'fa-solid fa-circle-info') {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Editable links listener for demonstration
    const editableLinks = [
        { id: 'download-resume-btn', label: 'Resume download link is editable! Update href attribute with your PDF URL.' },
        { id: 'btn-demo-careergenie', label: 'CareerGenie live demo link is ready for your deployment URL.' },
        { id: 'btn-github-careergenie', label: 'CareerGenie GitHub repository link is editable.' },
        { id: 'btn-demo-taskmanager', label: 'Task Manager project link is editable.' },
        { id: 'btn-code-taskmanager', label: 'Task Manager code repository link is editable.' },
        { id: 'contact-email-link', label: 'Email address link updated: gouthami@example.com' },
        { id: 'contact-linkedin-link', label: 'LinkedIn profile link is editable.' },
        { id: 'contact-github-link', label: 'GitHub profile link is editable.' }
    ];

    editableLinks.forEach(item => {
        const elem = document.getElementById(item.id);
        if (elem) {
            elem.addEventListener('click', (e) => {
                const href = elem.getAttribute('href');
                if (href === '#' || href === 'mailto:gouthami@example.com' || href.includes('your-profile') || href.includes('your-username')) {
                    if (href === '#') e.preventDefault();
                    showToast(item.label, 'fa-solid fa-pen-to-square');
                }
            });
        }
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            showToast(`Thank you ${name}! Your message has been sent successfully.`, 'fa-solid fa-circle-check');
            contactForm.reset();
        });
    }

    /* ----------------------------------------------------------------------
       6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ---------------------------------------------------------------------- */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.glass-card, .section-header, .hero-content');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        revealObserver.observe(el);
    });

});
