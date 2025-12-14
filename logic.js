 let menuIcon = document.querySelector('#menu-icon');
        let navbar = document.querySelector('.navbar');

        menuIcon.onclick = () => {
            menuIcon.classList.toggle('fa-xmark');
            navbar.classList.toggle('active');
        };

        let navLinks = document.querySelectorAll('.navbar a');
        navLinks.forEach(link => {
            link.onclick = () => {
                menuIcon.classList.remove('fa-xmark');
                navbar.classList.remove('active');
            };
        });

        var tablinks = document.getElementsByClassName("tab-links");
        var tabcontents = document.getElementsByClassName("tab-contents");

        function opentab(tabname){
            for(tablink of tablinks){
                tablink.classList.remove("active-link");
            }
            for(tabcontent of tabcontents){
                tabcontent.classList.remove("active-tab");
            }
            event.currentTarget.classList.add("active-link");
            document.getElementById(tabname).classList.add("active-tab");
            
            const hiddenElements = document.getElementById(tabname).querySelectorAll('.scroll-reveal');
            hiddenElements.forEach((el) => {
                el.classList.remove('show');
                setTimeout(() => el.classList.add('show'), 100); 
            });
        }

        const textElement = document.getElementById('typing-text');
        const words = ["Data Scientist ", "ML Engineer ", "Data Analyst ", "Data Engineer "];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                textElement.textContent = currentWord.substring(0, charIndex--);
            } else {
                textElement.textContent = currentWord.substring(0, charIndex++);
            }
            let typeSpeed = isDeleting ? 100 : 200;
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true; typeSpeed = 2000; 
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false; wordIndex = (wordIndex + 1) % words.length; typeSpeed = 500;
            }
            setTimeout(typeEffect, typeSpeed);
        }
        document.addEventListener('DOMContentLoaded', typeEffect);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { entry.target.classList.add('show'); }
            });
        });
        const hiddenElements = document.querySelectorAll('.scroll-reveal');
        hiddenElements.forEach((el) => observer.observe(el));

        let sections = document.querySelectorAll('section');
        let navLinksHeader = document.querySelectorAll('header nav a');
        window.onscroll = () => {
            sections.forEach(sec => {
                let top = window.scrollY;
                let offset = sec.offsetTop - 150;
                let height = sec.offsetHeight;
                let id = sec.getAttribute('id');
                if(top >= offset && top < offset + height) {
                    navLinksHeader.forEach(links => {
                        links.classList.remove('active');
                        let target = document.querySelector('header nav a[href*=' + id + ']');
                        if(target) target.classList.add('active');
                    });
                }
            });
            let header = document.querySelector('header');
            header.classList.toggle('sticky', window.scrollY > 100);
            
            menuIcon.classList.remove('fa-xmark');
            navbar.classList.remove('active');
        };