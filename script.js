/* ==========================================================================
   TASNIM ABUBAKAR ALHASSAN - PORTFOLIO INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. TYPEWRITER EFFECT
    // ==========================================================================
    const typingText = document.getElementById('typingText');
    const professions = [
        "Library & Information Science Specialist",
        "Digital Archivist & Librarian",
        "Records & Knowledge Manager",
        "Information Retrieval Specialist"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 150;

    function type() {
        const currentWord = professions[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            delay = 50;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            delay = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            delay = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % professions.length;
            delay = 500; // Pause before typing next word
        }

        setTimeout(type, delay);
    }
    
    if (typingText) {
        setTimeout(type, 1000);
    }


    // ==========================================================================
    // 2. SCROLL REVEAL & SKILLS PROGRESS ANIMATION
    // ==========================================================================
    const reveals = document.querySelectorAll('.reveal');
    const skillFills = document.querySelectorAll('.skill-fill');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If the entry contains skill fills, trigger skill bar animation
                const skills = entry.target.querySelectorAll('.skill-fill');
                skills.forEach(skill => {
                    const width = skill.getAttribute('data-width');
                    skill.style.width = width;
                });
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });


    // ==========================================================================
    // 3. NAVIGATION ACTIVE HIGHLIGHT & MOBILE TOGGLE
    // ==========================================================================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinksList = document.querySelector('.nav-links');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            const icon = mobileMenuToggle.querySelector('i');
            navLinksList.style.display = navLinksList.style.display === 'flex' ? 'none' : 'flex';
            if (navLinksList.style.display === 'flex') {
                navLinksList.style.position = 'absolute';
                navLinksList.style.top = '80px';
                navLinksList.style.left = '0';
                navLinksList.style.right = '0';
                navLinksList.style.flexDirection = 'column';
                navLinksList.style.background = 'var(--bg-secondary)';
                navLinksList.style.padding = '20px';
                navLinksList.style.borderBottom = '1px solid var(--border-color)';
                navLinksList.style.zIndex = '999';
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close menu when link is clicked on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinksList.style.display = 'none';
                if (mobileMenuToggle) {
                    mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            }
        });
    });


    // ==========================================================================
    // 4. STYLE & THEME CONTROLLER PANEL
    // ==========================================================================
    const customizerToggleBtn = document.getElementById('customizerToggleBtn');
    const customizerPanel = document.getElementById('customizerPanel');
    const customizerCloseBtn = document.getElementById('customizerCloseBtn');
    
    // Panel Toggles
    if (customizerToggleBtn && customizerPanel) {
        customizerToggleBtn.addEventListener('click', () => {
            customizerPanel.classList.add('open');
        });
    }
    if (customizerCloseBtn && customizerPanel) {
        customizerCloseBtn.addEventListener('click', () => {
            customizerPanel.classList.remove('open');
        });
    }

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (customizerPanel && !customizerPanel.contains(e.target) && !customizerToggleBtn.contains(e.target)) {
            customizerPanel.classList.remove('open');
        }
    });

    // --- Dynamic Theme Selection ---
    const themeButtons = document.querySelectorAll('[data-theme-opt]');
    const quickThemeToggle = document.getElementById('themeQuickToggle');
    const quickThemeIcon = document.getElementById('quickThemeIcon');

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update customizer button active states
        themeButtons.forEach(btn => {
            if (btn.getAttribute('data-theme-opt') === theme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update quick theme icon
        if (quickThemeIcon) {
            if (theme === 'light') {
                quickThemeIcon.className = 'fa-solid fa-sun';
            } else if (theme === 'mixed') {
                quickThemeIcon.className = 'fa-solid fa-compass-drafting';
            } else {
                quickThemeIcon.className = 'fa-solid fa-moon';
            }
        }
    }

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedTheme = btn.getAttribute('data-theme-opt');
            applyTheme(selectedTheme);
        });
    });

    // Quick Theme Toggle Header Button
    if (quickThemeToggle) {
        quickThemeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let nextTheme = 'dark';
            if (currentTheme === 'dark') nextTheme = 'light';
            else if (currentTheme === 'light') nextTheme = 'mixed';
            
            applyTheme(nextTheme);
        });
    }

    // --- Dynamic Accent Color Selection ---
    const accentDots = document.querySelectorAll('[data-accent-opt]');

    accentDots.forEach(dot => {
        dot.addEventListener('click', () => {
            accentDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            const selectedAccent = dot.getAttribute('data-accent-opt');
            document.documentElement.setAttribute('data-accent', selectedAccent);
        });
    });

    // --- Dynamic Layout Style Selection ---
    const styleButtons = document.querySelectorAll('[data-style-opt]');

    styleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            styleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const selectedStyle = btn.getAttribute('data-style-opt');
            
            // Remove previous style classes
            document.body.className = '';
            document.body.classList.add(`style-${selectedStyle}`);
        });
    });


    // ==========================================================================
    // 5. DOWNLOAD PROFESSIONAL CV (PRINT CONVERSION)
    // ==========================================================================
    const downloadCvBtn = document.getElementById('downloadCvBtn');
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', () => {
            window.print();
        });
    }


    // ==========================================================================
    // 6. CERTIFICATES GALLERY MODAL LOGIC
    // ==========================================================================
    const certCards = document.querySelectorAll('.cert-card');
    const certModal = document.getElementById('certModal');
    const certModalClose = document.getElementById('certModalClose');
    const certModalBody = document.getElementById('certModalBody');

    const certificateDatabase = {
        koha: {
            title: "Introduction to Koha Library Management Software",
            header: "STEMLAB KANO CERTIFICATION",
            recipient: "Tasnim Abubakar Alhassan",
            issuer: "STEMLAB KANO Directorate",
            date: "25th February 2025",
            certNo: "KOHA/004",
            image: "certificates/koha_certificate.jpeg",
            rotate: true,
            desc: "This is to certify that the participant has satisfactorily learned all introductory necessary library automation skills, including KOHA installation, KOHA interface, OPAC interface, cataloguing, and library management system during five weeks."
        },
        nysc: {
            title: "Certificate of National Service",
            header: "NATIONAL YOUTH SERVICE CORPS",
            recipient: "Tasnim Abubakar Alhassan",
            issuer: "Director-General, NYSC Scheme",
            date: "26th November 2025",
            certNo: "A 005933097 (Ref: KN/NWU/2024/297485)",
            image: "certificates/nysc_certificate.jpg",
            rotate: true,
            desc: "This is to certify that the above-named has satisfactorily completed one year of national service from 27th November 2024 to 26th November 2025 in accordance with Section 11 of the National Youth Service Corps Act, Cap N84, LFN 2004."
        },
        yusu: {
            title: "Bachelor of Science (B.Sc.) Degree",
            header: "YUSUF MAITAMA SULE UNIVERSITY, KANO",
            recipient: "Tasnim Abubakar Alhassan",
            issuer: "The Vice Chancellor & Registrar",
            date: "6th May 2024",
            certNo: "YMSU/SCI/LIS/18/3097",
            image: "certificates/university_certificate.jpeg",
            rotate: true,
            desc: "Having successfully completed the prescribed course of study in Library & Information Science and passed the required examinations, the candidate is awarded the Degree of Bachelor of Science with honours."
        },
        ssce: {
            title: "Senior Secondary School Testimonial",
            header: "KANO CAPITAL SENIOR SECONDARY SCHOOL",
            recipient: "Tasnim Abubakar Alhassan",
            issuer: "The Principal, KCSS Kano",
            date: "11th August 2017",
            certNo: "KCSS/SSCE/2017/1058",
            image: "certificates/ssce_certificate.jpeg",
            rotate: true,
            desc: "This is to certify that the pupil attended this school from September 2014 to July 2017 and completed the Senior Secondary School program, demonstrating satisfactory conduct and academic excellence."
        },
        primary: {
            title: "Primary School Testimonial",
            header: "YANDUTSE NURSERY AND PRIMARY SCHOOL",
            recipient: "Tasnim Abubakar Alhassan",
            issuer: "Head Teacher & Director",
            date: "July 2011",
            certNo: "YNPS/PS/2011/10429",
            image: "certificates/primary_testimonial.jpeg",
            rotate: true,
            desc: "This certifies that the pupil has been in the school from 2006 to 2011, and has successfully completed his/her Primary Education, exhibiting obedient and hardworking conduct throughout."
        }
    };

    // Print certificate handler
    window.printCertificate = function() {
        const img = document.getElementById('certScanImg');
        let oldTransform = '';
        if (img) {
            oldTransform = img.style.transform;
            // Extract the rotate(...) part of the current transform to print in the selected orientation
            const match = img.style.transform.match(/rotate\([^)]+\)/);
            img.style.transform = match ? `${match[0]} scale(1)` : 'none';
        }
        
        document.body.classList.add('printing-certificate');
        window.print();
        
        if (img && oldTransform) {
            img.style.transform = oldTransform;
        }
    };
    window.addEventListener('afterprint', () => {
        document.body.classList.remove('printing-certificate');
    });

    function initCertModalInteractive(data) {
        const tabBtns = document.querySelectorAll('.cert-tab-btn');
        const tabContents = document.querySelectorAll('.cert-tab-content');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const targetTab = btn.getAttribute('data-tab');
                tabContents.forEach(content => {
                    if (content.id === `cert-tab-${targetTab}`) {
                        content.classList.add('active');
                    } else {
                        content.classList.remove('active');
                    }
                });
            });
        });
        
        // Zoom, Pan & Rotate functionality
        const img = document.getElementById('certScanImg');
        const zoomInBtn = document.getElementById('zoomInBtn');
        const zoomOutBtn = document.getElementById('zoomOutBtn');
        const zoomResetBtn = document.getElementById('zoomResetBtn');
        const rotateBtn = document.getElementById('rotateBtn');
        const container = img.parentElement;
        
        let scale = 1;
        let isDragging = false;
        let startX, startY;
        let translateX = 0, translateY = 0;
        let currentRotation = data.rotate ? 180 : 0;
        
        function updateTransform() {
            img.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${currentRotation}deg)`;
        }
        
        // Initial call to set orientation if rotated
        updateTransform();
        
        zoomInBtn.addEventListener('click', () => {
            scale = Math.min(scale + 0.25, 4);
            updateTransform();
        });
        
        zoomOutBtn.addEventListener('click', () => {
            scale = Math.max(scale - 0.25, 0.5);
            if (scale <= 1) {
                translateX = 0;
                translateY = 0;
            }
            updateTransform();
        });
        
        zoomResetBtn.addEventListener('click', () => {
            scale = 1;
            translateX = 0;
            translateY = 0;
            updateTransform();
        });
        
        if (rotateBtn) {
            rotateBtn.addEventListener('click', () => {
                currentRotation = (currentRotation + 90) % 360;
                updateTransform();
            });
        }
        
        // Drag and Pan
        container.addEventListener('mousedown', (e) => {
            if (scale > 1) {
                isDragging = true;
                img.style.cursor = 'grabbing';
                startX = e.clientX - translateX;
                startY = e.clientY - translateY;
                e.preventDefault();
            }
        });
        
        window.addEventListener('mousemove', (e) => {
            if (isDragging) {
                translateX = e.clientX - startX;
                translateY = e.clientY - startY;
                updateTransform();
            }
        });
        
        window.addEventListener('mouseup', () => {
            isDragging = false;
            if (img) img.style.cursor = 'grab';
        });
        
        // Touch Support for mobile
        container.addEventListener('touchstart', (e) => {
            if (scale > 1 && e.touches.length === 1) {
                isDragging = true;
                startX = e.touches[0].clientX - translateX;
                startY = e.touches[0].clientY - translateY;
            }
        }, { passive: true });
        
        container.addEventListener('touchmove', (e) => {
            if (isDragging && e.touches.length === 1) {
                translateX = e.touches[0].clientX - startX;
                translateY = e.touches[0].clientY - startY;
                updateTransform();
            }
        }, { passive: true });
        
        container.addEventListener('touchend', () => {
            isDragging = false;
        });
    }

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const certKey = card.getAttribute('data-cert');
            const data = certificateDatabase[certKey];
            
            if (data) {
                let modalHtml = '';
                
                if (data.image) {
                    // Show ONLY the official scan directly with zoom/pan controls
                    modalHtml += `
                        <div class="scan-container">
                            <img src="${data.image}" alt="${data.title}" class="cert-scan-img" id="certScanImg">
                            <div class="scan-controls">
                                <button class="scan-control-btn" id="zoomOutBtn" title="Zoom Out"><i class="fa-solid fa-magnifying-glass-minus"></i></button>
                                <button class="scan-control-btn" id="zoomResetBtn" title="Reset Zoom"><i class="fa-solid fa-arrows-to-eye"></i></button>
                                <button class="scan-control-btn" id="rotateBtn" title="Rotate 90°"><i class="fa-solid fa-rotate-right"></i></button>
                                <button class="scan-control-btn" id="zoomInBtn" title="Zoom In"><i class="fa-solid fa-magnifying-glass-plus"></i></button>
                            </div>
                        </div>
                        <div style="text-align: center; margin-top: 24px;">
                            <button class="btn-primary" onclick="printCertificate()"><i class="fa-solid fa-print"></i> Print Scan</button>
                        </div>
                    `;
                } else {
                    // No official scan uploaded — show a clean placeholder notice
                    modalHtml += `
                        <div style="
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            gap: 20px;
                            padding: 60px 32px;
                            text-align: center;
                            background: var(--bg-secondary);
                            border: 2px dashed var(--border-color);
                            border-radius: var(--radius-lg);
                            min-height: 320px;
                        ">
                            <div style="
                                width: 80px; height: 80px;
                                border-radius: 50%;
                                background: var(--accent-light);
                                display: flex; align-items: center; justify-content: center;
                                font-size: 36px;
                                color: var(--accent);
                            ">
                                <i class="fa-solid fa-file-image"></i>
                            </div>
                            <div>
                                <h3 style="
                                    font-family: var(--font-heading);
                                    color: var(--text-primary);
                                    font-size: 20px;
                                    margin-bottom: 8px;
                                ">${data.title}</h3>
                                <p style="
                                    color: var(--text-secondary);
                                    font-size: 14px;
                                    line-height: 1.7;
                                    max-width: 380px;
                                ">
                                    The official scanned copy of this certificate has not been uploaded yet.
                                    Please check back soon or contact Tasnim directly for verification.
                                </p>
                            </div>
                            <div style="
                                font-family: 'Fira Code', monospace;
                                font-size: 12px;
                                color: var(--text-muted);
                                background: var(--bg-tertiary);
                                padding: 8px 16px;
                                border-radius: var(--radius-sm);
                                border: 1px solid var(--border-color);
                            ">
                                Issuer: ${data.issuer} &nbsp;|&nbsp; Ref: ${data.certNo}
                            </div>
                        </div>
                    `;
                }
                
                certModalBody.innerHTML = modalHtml;
                certModal.classList.add('open');
                
                if (data.image) {
                    initCertModalInteractive(data);
                }
            }
        });
    });

    if (certModalClose) {
        certModalClose.addEventListener('click', () => {
            certModal.classList.remove('open');
        });
    }

    // ==========================================================================
    // 7. INTERACTIVE PROJECT DEMO SIMULATIONS
    // ==========================================================================
    const projectDemoBtns = document.querySelectorAll('.project-demo-btn');
    const projectModal = document.getElementById('projectModal');
    const projectModalClose = document.getElementById('projectModalClose');
    const projectModalBody = document.getElementById('projectModalBody');

    projectDemoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectType = btn.getAttribute('data-project');
            
            if (projectType === 'koha') {
                loadKohaDemo();
            } else if (projectType === 'archival') {
                loadArchivalDemo();
            }
            projectModal.classList.add('open');
        });
    });

    if (projectModalClose) {
        projectModalClose.addEventListener('click', () => {
            projectModal.classList.remove('open');
        });
    }

    // Close Modals when clicking overlay
    window.addEventListener('click', (e) => {
        if (e.target === certModal) certModal.classList.remove('open');
        if (e.target === projectModal) projectModal.classList.remove('open');
    });

    // --- Koha LMS Interactive Simulator ---
    function loadKohaDemo() {
        projectModalBody.innerHTML = `
            <div style="font-family: 'Inter', sans-serif;">
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--accent); padding-bottom: 12px; margin-bottom: 20px;">
                    <h3 style="font-family: var(--font-heading); color: var(--text-primary);"><i class="fa-solid fa-database" style="color: var(--accent);"></i> Koha OPAC Interactive Simulator</h3>
                    <span style="font-family: 'Fira Code', monospace; font-size: 11px; background: var(--accent-light); padding: 4px 8px; border-radius: var(--radius-sm); color: var(--accent);">v23.11 // Online</span>
                </div>
                
                <p style="color: var(--text-secondary); font-size: 13px; margin-bottom: 20px;">
                    Simulate how library catalogues are queried using standard MARC tags and titles. Try searching or cataloging books below.
                </p>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                    <!-- Panel Left: Search Catalogue -->
                    <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-md);">
                        <h4 style="font-size: 14px; margin-bottom: 12px; font-family: var(--font-heading); color: var(--accent);"><i class="fa-solid fa-search"></i> Query Library Catalogue</h4>
                        <div class="form-group" style="margin-bottom: 15px;">
                            <input type="text" id="kohaSearchInput" class="form-input" placeholder="Search by title, author, or tag..." style="padding: 10px;">
                        </div>
                        <button class="btn-primary" id="kohaSearchBtn" style="width: 100%; justify-content: center; padding: 10px;"><i class="fa-solid fa-search"></i> Query Database</button>
                    </div>

                    <!-- Panel Right: Add MARC21 Record -->
                    <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-md);">
                        <h4 style="font-size: 14px; margin-bottom: 12px; font-family: var(--font-heading); color: var(--accent);"><i class="fa-solid fa-plus-square"></i> Catalog New Book (MARC)</h4>
                        <div style="display: grid; grid-template-columns: 80px 1fr; gap: 10px; font-size: 12px;">
                            <strong style="margin-top: 8px;">Tag 245:</strong>
                            <input type="text" id="marcTitle" class="form-input" placeholder="Title (e.g. Modern Library Science)" style="padding: 6px 10px; margin-bottom: 6px;">
                            <strong style="margin-top: 8px;">Tag 100:</strong>
                            <input type="text" id="marcAuthor" class="form-input" placeholder="Author (e.g. Tasnim Alhassan)" style="padding: 6px 10px; margin-bottom: 6px;">
                            <strong style="margin-top: 8px;">Tag 082:</strong>
                            <input type="text" id="marcClass" class="form-input" placeholder="DDC Class (e.g. 020)" style="padding: 6px 10px;">
                        </div>
                        <button class="btn-secondary" id="kohaCatalogBtn" style="width: 100%; justify-content: center; padding: 10px; margin-top: 12px; font-size: 12px;"><i class="fa-solid fa-barcode"></i> Process MARC Record</button>
                    </div>
                </div>

                <!-- Simulation Results Output -->
                <div style="background: var(--bg-tertiary); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px;">
                    <div style="display: flex; justify-content: space-between; font-size: 11px; text-transform: uppercase; color: var(--text-muted); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 12px;">
                        <span>Koha Console Output</span>
                        <span id="kohaTimestamp">Ready</span>
                    </div>
                    <div id="kohaConsole" style="font-family: 'Fira Code', monospace; font-size: 12px; color: var(--text-primary); line-height: 1.6; max-height: 180px; overflow-y: auto;">
                        &gt; Koha SQL Engine active.<br>
                        &gt; Indexed 1,429 bibliographic files successfully.<br>
                        &gt; Enter a keyword or add a catalog card above.
                    </div>
                </div>
            </div>
        `;

        // Interactive logic for Koha
        const console = document.getElementById('kohaConsole');
        const kohaTimestamp = document.getElementById('kohaTimestamp');
        
        let libraryData = [
            { title: "Introduction to Library Science", author: "Dr. Abubakar Hussain", ddc: "020.1", tag: "MARC 245$a" },
            { title: "Cataloging and Classification Essentials", author: "Tasnim A. Alhassan", ddc: "025.3", tag: "MARC 245$b" },
            { title: "Digital Archiving in Modern Nigeria", author: "Tasnim A. Alhassan", ddc: "025.04", tag: "MARC 245$a" },
            { title: "Koha Library Management Guide", author: "C. R. Lancaster", ddc: "025.002", tag: "MARC 245$c" }
        ];

        function logConsole(message) {
            const time = new Date().toLocaleTimeString();
            kohaTimestamp.textContent = `Active - ${time}`;
            console.innerHTML += `<br>&gt; <span style="color: var(--accent);">${time}</span> - ${message}`;
            console.scrollTop = console.scrollHeight;
        }

        document.getElementById('kohaSearchBtn').addEventListener('click', () => {
            const query = document.getElementById('kohaSearchInput').value.trim().toLowerCase();
            if (!query) {
                logConsole("Error: Search query cannot be blank.");
                return;
            }

            logConsole(`Executing SELECT FROM library_catalogue WHERE keyword LIKE '%${query}%'...`);
            
            const results = libraryData.filter(item => 
                item.title.toLowerCase().includes(query) || 
                item.author.toLowerCase().includes(query) ||
                item.ddc.includes(query)
            );

            if (results.length > 0) {
                logConsole(`Found ${results.length} record(s) matching your query:`);
                results.forEach(res => {
                    logConsole(`<strong style="color: #fff;">[DDC: ${res.ddc}]</strong> ${res.title} by ${res.author} (Tagged ${res.tag})`);
                });
            } else {
                logConsole(`Zero bibliographic records match keyword "${query}". Try searching "Archiving", "Koha" or "Cataloging".`);
            }
        });

        document.getElementById('kohaCatalogBtn').addEventListener('click', () => {
            const title = document.getElementById('marcTitle').value.trim();
            const author = document.getElementById('marcAuthor').value.trim();
            const ddc = document.getElementById('marcClass').value.trim();

            if (!title || !author || !ddc) {
                logConsole("MARC Validator: Missing mandatory tag parameters (100a or 245a). Processing aborted.");
                return;
            }

            const newRec = { title, author, ddc, tag: "MARC 245$a // User Input" };
            libraryData.push(newRec);
            
            logConsole("Parsing fields through MARC21 parser...");
            logConsole(`Generating Leader record: 01048cam a2200301 a 4500`);
            logConsole(`Tag 100 Added: Authorized Author -> ${author}`);
            logConsole(`Tag 245 Added: Main Title -> ${title}`);
            logConsole(`Tag 082 Added: DDC Class -> ${ddc}`);
            logConsole(`<span style="color: #10b981; font-weight: bold;">✔ SUCCESS: Catalog card indexed in SQL Cluster!</span>`);
            
            // clear inputs
            document.getElementById('marcTitle').value = '';
            document.getElementById('marcAuthor').value = '';
            document.getElementById('marcClass').value = '';
        });
    }

    // --- Digital Library Archival System Simulator ---
    function loadArchivalDemo() {
        projectModalBody.innerHTML = `
            <div style="font-family: 'Inter', sans-serif;">
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--accent); padding-bottom: 12px; margin-bottom: 20px;">
                    <h3 style="font-family: var(--font-heading); color: var(--text-primary);"><i class="fa-solid fa-book-bookmark" style="color: var(--accent);"></i> Dewey Decimal Classification (DDC) Interactive Tool</h3>
                    <span style="font-family: 'Fira Code', monospace; font-size: 11px; background: var(--accent-light); padding: 4px 8px; border-radius: var(--radius-sm); color: var(--accent);">DDC Edition 23</span>
                </div>
                
                <p style="color: var(--text-secondary); font-size: 13px; margin-bottom: 20px;">
                    Librarians utilize DDC numbers to organize physical assets. Select a major class block to explore subdivisions and catalog items.
                </p>

                <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 20px;">
                    <!-- Left: Select Class List -->
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <button class="option-btn ddc-class-btn active" data-class="000" style="text-align: left; padding: 10px 14px; font-weight: 600;">000 Computer Science, Info & General Works</button>
                        <button class="option-btn ddc-class-btn" data-class="100" style="text-align: left; padding: 10px 14px; font-weight: 600;">100 Philosophy & Psychology</button>
                        <button class="option-btn ddc-class-btn" data-class="200" style="text-align: left; padding: 10px 14px; font-weight: 600;">200 Religion & Theology</button>
                        <button class="option-btn ddc-class-btn" data-class="300" style="text-align: left; padding: 10px 14px; font-weight: 600;">300 Social Sciences & Education</button>
                        <button class="option-btn ddc-class-btn" data-class="800" style="text-align: left; padding: 10px 14px; font-weight: 600;">800 Literature & Rhetoric</button>
                    </div>

                    <!-- Right: Subdivisions & Indexed Works -->
                    <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-md); display: flex; flex-direction: column; justify-content: space-between; min-height: 280px;">
                        <div>
                            <h4 id="ddcClassTitle" style="font-size: 15px; margin-bottom: 12px; font-family: var(--font-heading); color: var(--accent);">Class 000 Details</h4>
                            
                            <div style="margin-bottom: 16px;">
                                <strong>Common Subdivisions:</strong>
                                <ul id="ddcSubdivisions" style="font-size: 13px; color: var(--text-secondary); margin-top: 8px; padding-left: 16px; list-style-type: square; display: flex; flex-direction: column; gap: 6px;">
                                    <li>020 - Library & Information Sciences</li>
                                    <li>025 - Library Administration & Cataloging</li>
                                    <li>090 - Rare Manuscripts & Manuscripts</li>
                                </ul>
                            </div>
                        </div>

                        <div>
                            <strong style="font-size: 13px; display: block; border-top: 1px solid var(--border-color); padding-top: 12px; margin-bottom: 8px;">Sample Catalog Shelf Holdings:</strong>
                            <div id="ddcHoldings" style="font-family: 'Fira Code', monospace; font-size: 12px; color: var(--text-primary); background: var(--bg-tertiary); padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                                [020.94] "Tasnim's Archival Records Guide"
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const ddcDatabase = {
            "000": {
                title: "Class 000 - Computer Science, Information & General Works",
                subs: [
                    "020 - Library & Information Sciences (General)",
                    "025.3 - Bibliographic Classification & Indexing Techniques",
                    "027.5 - State and Government Libraries (Kano Case Study)",
                    "090 - Rare books and Historical manuscript archiving"
                ],
                holdings: '[025.3] "Principles of Records Retrieval" by Tasnim Alhassan<br>[020.94] "State Library Reference Catalog"'
            },
            "100": {
                title: "Class 100 - Philosophy & Psychology",
                subs: [
                    "150 - Pure Psychology & Human behavior analysis",
                    "160 - Classical Logic & Critical Deductive methods",
                    "170 - Professional Ethics & Information Responsibility"
                ],
                holdings: '[174.9] "Information Ethics in Academic Libraries" by Dr. YMSU'
            },
            "200": {
                title: "Class 200 - Religion & Theology",
                subs: [
                    "297 - Islamic Studies, History & Jurisprudence",
                    "297.09 - History of Islamic Institutions in Northern Nigeria"
                ],
                holdings: '[297.09] "Historical Centers of Learning in Kano" (Reference archive)'
            },
            "300": {
                title: "Class 300 - Social Sciences & Education",
                subs: [
                    "370 - Modern Educational Principles",
                    "373.669 - Secondary Schools setup in Northern Nigeria",
                    "352.38 - Records management in government agencies"
                ],
                holdings: '[373.669] "Curriculum Records of Kano Capital Secondary School"'
            },
            "800": {
                title: "Class 800 - Literature & Rhetoric",
                subs: [
                    "808.5 - Effective Speech, Lectures & Professional Communication",
                    "896 - Oral traditions and Literatures of African Origin (Hausa lore)"
                ],
                holdings: '[896.39] "Grammar and Structure of Classical Hausa" (Catalog 2023)'
            }
        };

        const ddcClassBtns = document.querySelectorAll('.ddc-class-btn');
        const ddcClassTitle = document.getElementById('ddcClassTitle');
        const ddcSubdivisions = document.getElementById('ddcSubdivisions');
        const ddcHoldings = document.getElementById('ddcHoldings');

        ddcClassBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                ddcClassBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const ddcKey = btn.getAttribute('data-class');
                const data = ddcDatabase[ddcKey];

                if (data) {
                    ddcClassTitle.textContent = data.title;
                    ddcSubdivisions.innerHTML = data.subs.map(sub => `<li>${sub}</li>`).join('');
                    ddcHoldings.innerHTML = data.holdings;
                }
            });
        });
    }


    // ==========================================================================
    // 8. CONTACT FORM SECURE SUBMISSION SIMULATOR
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    const contactError = document.getElementById('contactError');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            // Basic validation check
            if (!name || !email || !message) {
                contactError.style.display = 'block';
                contactSuccess.style.display = 'none';
                
                // Hide alert after 5 seconds
                setTimeout(() => {
                    contactError.style.display = 'none';
                }, 5000);
                return;
            }

            // Simulate sending message
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Encrypting & Dispatching...`;
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Show Success Message
                contactSuccess.style.display = 'block';
                contactError.style.display = 'none';
                
                // Reset Form Fields
                contactForm.reset();
                
                // Hide alert after 6 seconds
                setTimeout(() => {
                    contactSuccess.style.display = 'none';
                }, 6000);

            }, 2000);
        });
    }
});
