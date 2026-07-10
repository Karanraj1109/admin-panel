// script.js
document.addEventListener("DOMContentLoaded", () => {
    // 1. Remove Loading Screen
    const loader = document.getElementById('loading-screen');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }, 1200);

    // 2. Sidebar Toggle (Mobile)
    const sidebar = document.querySelector('.sidebar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const closeSidebar = document.getElementById('closeSidebar');

    mobileToggle.addEventListener('click', () => sidebar.classList.add('open'));
    closeSidebar.addEventListener('click', () => sidebar.classList.remove('open'));

    // 3. Notification Toggle
    const notifBtn = document.getElementById('notif-btn');
    const notifPanel = document.getElementById('notif-panel');
    const notifList = document.getElementById('notif-list');

    const dummyNotifs = [
        { icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>', text: "Order #ORD-7352 confirmed", time: "2 mins ago" },
        { icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle>', text: "New user registration", time: "1 hour ago" },
        { icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>', text: "Payment of $1,249 received", time: "3 hours ago" }
    ];

    notifList.innerHTML = dummyNotifs.map(n => `
        <div class="notif-item">
            <div class="notif-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">${n.icon}</svg>
            </div>
            <div class="notif-content">
                <p>${n.text}</p>
                <span>${n.time}</span>
            </div>
        </div>
    `).join('');

    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
            notifPanel.classList.remove('show');
        }
    });

    // 4. Reveal Animation on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) {
                reveal.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    setTimeout(revealOnScroll, 100);

    // 5. Counter Animation
    const counters = document.querySelectorAll('.counter');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const isDecimal = counter.hasAttribute('data-decimal');
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    if(isDecimal) {
                        counter.innerText = current.toFixed(1) + '%';
                    } else if (target > 10000) {
                        counter.innerText = '$' + Math.ceil(current).toLocaleString() + '.00';
                    } else {
                        counter.innerText = Math.ceil(current).toLocaleString();
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    if(isDecimal) counter.innerText = target + '%';
                    else if (target > 10000) counter.innerText = '$' + target.toLocaleString() + '.00';
                    else counter.innerText = target.toLocaleString();
                }
            };
            updateCounter();
        });
    };
    setTimeout(animateCounters, 1500);

    // 6. Custom Canvas Chart (Pure JS, No Libs)
    const canvas = document.getElementById('revenueChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const data = [30, 45, 35, 60, 50, 80, 70, 95, 85, 110, 90, 130];
        const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            canvas.width = parent.clientWidth - 48;
            drawChart();
        };

        const drawChart = () => {
            const w = canvas.width;
            const h = canvas.height;
            const padX = 40;
            const padY = 30;
            const maxVal = 150;
            
            ctx.clearRect(0, 0, w, h);
            
            // Grid lines
            ctx.strokeStyle = 'rgba(255,255,255,0.05)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for(let i=0; i<=5; i++) {
                const y = h - padY - (i * (h - padY - 20) / 5);
                ctx.moveTo(padX, y);
                ctx.lineTo(w, y);
                
                ctx.fillStyle = '#a1a1aa';
                ctx.font = '10px -apple-system, sans-serif';
                ctx.fillText('$' + (i * maxVal / 5) + 'k', 0, y + 4);
            }
            ctx.stroke();

            // Gradient for line
            const grad = ctx.createLinearGradient(0, 0, w, 0);
            grad.addColorStop(0, '#3b82f6');
            grad.addColorStop(1, '#8b5cf6');

            // Draw line
            ctx.beginPath();
            ctx.strokeStyle = grad;
            ctx.lineWidth = 3;
            const stepX = (w - padX) / (data.length - 1);
            
            data.forEach((val, i) => {
                const x = padX + (i * stepX);
                const y = h - padY - ((val / maxVal) * (h - padY - 20));
                
                if (i === 0) ctx.moveTo(x, y);
                else {
                    const prevX = padX + ((i-1) * stepX);
                    const prevY = h - padY - ((data[i-1] / maxVal) * (h - padY - 20));
                    const cpX = (prevX + x) / 2;
                    ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
                }
            });
            ctx.stroke();

            // Area under curve
            const areaGrad = ctx.createLinearGradient(0, 0, 0, h);
            areaGrad.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
            areaGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
            
            ctx.lineTo(w, h - padY);
            ctx.lineTo(padX, h - padY);
            ctx.fillStyle = areaGrad;
            ctx.fill();

            // Draw labels
            ctx.fillStyle = '#a1a1aa';
            ctx.textAlign = 'center';
            labels.forEach((lbl, i) => {
                const x = padX + (i * stepX);
                if (w > 600 || i % 2 === 0) {
                    ctx.fillText(lbl, x, h - 10);
                }
            });
        };

        window.addEventListener('resize', resizeCanvas);
        setTimeout(resizeCanvas, 500); // Initial draw
    }

    // 7. Calendar Generator
    const calGrid = document.getElementById('mini-calendar');
    if (calGrid) {
        let daysHtml = '';
        // 2 muted days from prev month
        daysHtml += `<div class="cal-cell muted">28</div><div class="cal-cell muted">29</div><div class="cal-cell muted">30</div>`;
        for(let i=1; i<=31; i++) {
            const isActive = i === 24 ? 'active' : '';
            daysHtml += `<div class="cal-cell ${isActive}">${i}</div>`;
        }
        // 1 muted day next month
        daysHtml += `<div class="cal-cell muted">1</div>`;
        calGrid.innerHTML = daysHtml;
    }

    // 8. Back to Top
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
    });
    
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
