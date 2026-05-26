let clickCount = 0;
let lastClickTime = 0;
const REQUIRED_CLICKS = 5;
const TIME_LIMIT = 3000;

document.addEventListener('DOMContentLoaded', () => {
    const logo = document.getElementById('logo-easter-egg');

    if (logo) {
        logo.addEventListener('click', (e) => {
            const currentTime = new Date().getTime();

            if (currentTime - lastClickTime > TIME_LIMIT) {
                clickCount = 0;
            }

            clickCount++;
            lastClickTime = currentTime;

            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.inset = '0';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.4)';
            ripple.style.transform = 'scale(0)';
            ripple.style.transition = 'transform 0.4s, opacity 0.4s';
            logo.appendChild(ripple);

            setTimeout(() => {
                ripple.style.transform = 'scale(2)';
                ripple.style.opacity = '0';
            }, 10);
            setTimeout(() => ripple.remove(), 400);

            if (clickCount >= REQUIRED_CLICKS) {
                activateProMode();
                clickCount = 0;
            }
        });
    }

    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase() || e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateMatrixMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
});

function activateProMode() {

    document.body.style.transition = 'all 1s ease';
    document.documentElement.style.setProperty('--accent', '#fbbf24');
    document.documentElement.style.setProperty('--blue', '#f59e0b');
    document.documentElement.style.setProperty('--accent-glow', 'rgba(251, 191, 36, 0.4)');
    document.documentElement.style.setProperty('--bg', '#111827');

    showMagicToast('🚀 تم تفعيل وضع المحترفين (Pro Mode)');
}

function activateMatrixMode() {

    document.documentElement.style.setProperty('--accent', '#22c55e');
    document.documentElement.style.setProperty('--blue', '#16a34a');
    document.documentElement.style.setProperty('--accent-glow', 'rgba(34, 197, 94, 0.6)');
    document.documentElement.style.setProperty('--bg', '#000000');

    showMagicToast('👨‍💻 تم تفعيل وضع الهاكر!');

    const orbs = document.querySelectorAll('.ambient-orb');
    orbs.forEach(orb => {
        orb.style.borderRadius = '0';
        orb.style.animationDuration = '2s';
        orb.style.filter = 'blur(20px)';
    });
}

function showMagicToast(message) {
    let toast = document.createElement('div');
    toast.innerHTML = message;
    toast.style.position = 'fixed';
    toast.style.top = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%) translateY(-50px)';
    toast.style.background = 'var(--glass2)';
    toast.style.color = '#fff';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '99px';
    toast.style.boxShadow = '0 10px 30px var(--accent-glow)';
    toast.style.zIndex = '9999';
    toast.style.fontWeight = 'bold';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.5s var(--spring)';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.border = '1px solid var(--accent)';

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(-50px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

window.addEventListener('offline', function() {
    showMagicToast('<i class="fa-solid fa-wifi" style="text-decoration:line-through;color:#ef4444;"></i> النت فصل! إجاباتك محفوظة محلياً وهتترفع أول ما النت يرجع.');
});

window.addEventListener('online', function() {
    showMagicToast('<i class="fa-solid fa-wifi" style="color:#22c55e;"></i> النت رجع! تمت المزامنة بنجاح.');
});
