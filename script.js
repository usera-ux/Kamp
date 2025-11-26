
        const welcomeOverlay = document.getElementById('welcomeOverlay');
        
     
        const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
        
        if (!hasSeenWelcome) {
            
            setTimeout(() => {
                welcomeOverlay.classList.add('hidden');
                localStorage.setItem('hasSeenWelcome', 'true');
            }, 3000)
        } else {
            
            welcomeOverlay.style.display = 'none';
        }

   
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        });

      
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        
        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        
        setInterval(nextSlide, 5000);

     
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
               
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
          
                item.classList.toggle('active');
            });
        });

   
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideUp 0.6s ease forwards';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card, .event-item, .accordion-item').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });


        const pollOptions = document.querySelectorAll('.poll-option');
        const pollBtn = document.querySelector('.poll-btn');
        const pollResults = document.querySelector('.poll-results');
        const pollStats = document.querySelector('.poll-stats');

        let hasVoted = false;

        pollOptions.forEach(option => {
            option.addEventListener('click', function() {
                if (hasVoted) return;
                
               
                pollOptions.forEach(opt => opt.classList.remove('selected'));
                
                
                this.classList.add('selected');
                
             
                pollBtn.disabled = false;
            });
        });

        pollBtn.addEventListener('click', function() {
            if (hasVoted) return;
            
            const selectedOption = document.querySelector('.poll-option.selected');
            
            if (selectedOption) {
                hasVoted = true;
                
             
                pollResults.style.display = 'block';
                pollBtn.textContent = '✓ Голос учтен';
                pollBtn.style.background = '#10b981';
                pollBtn.disabled = true;
                
                
                const currentVotes = parseInt(pollStats.textContent);
                pollStats.textContent = (currentVotes + 1) + ' голосов';
                
                
                setTimeout(() => {
                    const resultFills = document.querySelectorAll('.result-fill');
                    resultFills.forEach(fill => {
                        const width = fill.getAttribute('data-width') + '%';
                        fill.style.width = width;
                    });
                }, 100);
            }
        });

        
        const partnersScroll = document.querySelector('.partners-scroll');
        partnersScroll.addEventListener('mouseenter', () => {
            partnersScroll.style.animationPlayState = 'paused';
        });
        
        partnersScroll.addEventListener('mouseleave', () => {
            partnersScroll.style.animationPlayState = 'running';
        });

       
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMain = document.querySelector('.nav-main');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMain.style.display = navMain.style.display === 'flex' ? 'none' : 'flex';
        });

      
        document.addEventListener('DOMContentLoaded', function() {
            const dropdowns = document.querySelectorAll('.dropdown, .modern-dropdown, .nested-dropdown');
            
            dropdowns.forEach(dropdown => {
                dropdown.addEventListener('mouseenter', function() {
                    const menu = this.querySelector('.dropdown-menu, .modern-menu, .nested-menu');
                    if (menu) {
                        menu.style.display = 'block';
                        menu.style.opacity = '1';
                        menu.style.visibility = 'visible';
                    }
                });
                
                dropdown.addEventListener('mouseleave', function() {
                    const menu = this.querySelector('.dropdown-menu, .modern-menu, .nested-menu');
                    if (menu) {
                        setTimeout(() => {
                            if (!menu.matches(':hover') && !this.matches(':hover')) {
                                menu.style.display = 'none';
                                menu.style.opacity = '0';
                                menu.style.visibility = 'hidden';
                            }
                        }, 100);
                    }
                });
            });

        
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.modern-dropdown') && !e.target.closest('.nested-dropdown')) {
                    document.querySelectorAll('.modern-menu, .nested-menu').forEach(menu => {
                        menu.style.display = 'none';
                        menu.style.opacity = '0';
                        menu.style.visibility = 'hidden';
                    });
                }
            });

         
            document.querySelectorAll('.modern-item, .menu-card').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.stopPropagation();
                    document.querySelectorAll('.modern-menu, .nested-menu').forEach(menu => {
                        menu.style.display = 'none';
                        menu.style.opacity = '0';
                        menu.style.visibility = 'hidden';
                    });
                });
            });
        });
      
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    const navMain = document.querySelector('.nav-main');
    navMain.classList.toggle('mobile-open');
});


document.querySelectorAll('.dropdown-toggle').forEach(function(toggle) {
    toggle.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const submenu = this.nextElementSibling;
            submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
        }
    });
});
