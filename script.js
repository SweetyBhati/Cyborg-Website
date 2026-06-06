document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Custom Hardware Tracking Cursor Logic ---
    const cursor = document.querySelector('.custom-cursor');
    const interactiveElements = document.querySelectorAll('a, button, .card');

    if(window.innerWidth > 968) { // Only track cursor on desktop viewports
        window.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
        });
    }

    // --- 2. Action Hook: UI Scan Emulation Logic ---
    const scanBtn = document.querySelector('.trigger-scan');
    const syncData = document.querySelector('.hud-data');
    let dynamicInterval = null;

    scanBtn.addEventListener('click', () => {
        if(dynamicInterval) clearInterval(dynamicInterval);
        
        scanBtn.innerText = "SCANNING NERVES...";
        scanBtn.style.background = 'var(--neon-pink)';
        
        let counter = 0;
        dynamicInterval = setInterval(() => {
            counter += Math.floor(Math.random() * 7) + 1;
            if(counter >= 100) {
                counter = 100;
                clearInterval(dynamicInterval);
                scanBtn.innerText = "SYNAPSE MATCHED";
                scanBtn.style.background = '#00ff66';
            }
            syncData.innerText = `${counter}.2%`;
        }, 80);
    });

    // --- 3. Matrix Decrypt Effect on Scrolled Headlines ---
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                decryptText(entry.target);
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    const sectionTitle = document.querySelector('.section-title');
    observer.observe(sectionTitle);

    function decryptText(element) {
        const originalText = element.innerText;
        const cyberChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_//_++--';
        let iterations = 0;
        
        const interval = setInterval(() => {
            element.innerText = originalText.split("").map((char, idx) => {
                if(idx < iterations) return originalText[idx];
                if(char === " ") return " ";
                return cyberChars[Math.floor(Math.random() * cyberChars.length)];
            }).join("");
            
            if(iterations >= originalText.length) clearInterval(interval);
            iterations += 1 / 3; // Speeds up or slows down the execution
        }, 30);
    }
});