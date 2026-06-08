function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) mobileMenu.classList.toggle('hidden');
}

const observerOptions = { root: null, threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const words = ['цифровую жизнь.', 'приватность.', 'переписку.', 'репутацию.'];
let typeIndex = 0;
let typeTimer;

function typingEffect() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;
    let word = words[typeIndex].split('');
    const loopTyping = function() {
        if (word.length > 0) {
            target.innerHTML += word.shift();
            typeTimer = setTimeout(loopTyping, 100);
        } else {
            setTimeout(deletingEffect, 2000);
        }
    };
    loopTyping();
}

function deletingEffect() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;
    let word = words[typeIndex].split('');
    const loopDeleting = function() {
        if (word.length > 0) {
            word.pop();
            target.innerHTML = word.join('');
            typeTimer = setTimeout(loopDeleting, 50);
        } else {
            typeIndex = (typeIndex + 1) % words.length;
            setTimeout(typingEffect, 500);
        }
    };
    loopDeleting();
}

document.querySelectorAll('.tilt-wrapper').forEach(wrapper => {
    const el = wrapper.querySelector('.tilt-element');
    if (!el) return;
    wrapper.addEventListener('mousemove', e => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    wrapper.addEventListener('mouseleave', () => {
        el.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
});

function updateTgMockup(type, value) {
    const findSection = document.getElementById('tg-find-section');
    if (type === 'visibility') {
        ['all', 'contacts', 'nobody'].forEach(v => {
            const icon = document.getElementById('tg-vis-' + v);
            if (icon) icon.className = 'far fa-circle text-gray-300 text-2xl transition-colors';
        });
        const currentIcon = document.getElementById('tg-vis-' + value);
        if (currentIcon) currentIcon.className = 'fas fa-check-circle text-[#1c93d9] text-2xl transition-all scale-110';
        if (findSection) {
            if (value === 'nobody' || value === 'contacts') {
                findSection.style.maxHeight = '500px';
                findSection.style.opacity = '1';
            } else {
                findSection.style.maxHeight = '0px';
                findSection.style.opacity = '0';
            }
        }
    } else if (type === 'find') {
        ['all', 'contacts'].forEach(v => {
            const icon = document.getElementById('tg-find-' + v);
            if (icon) icon.className = 'far fa-circle text-gray-300 text-2xl transition-colors';
        });
        const currentIcon = document.getElementById('tg-find-' + value);
        if (currentIcon) currentIcon.className = 'fas fa-check-circle text-[#1c93d9] text-2xl transition-all scale-110';
    }
}

function toggleVkPrivate() {
    const toggle = document.getElementById('vk-private-toggle');
    const badge = document.getElementById('vk-status-badge');
    if (!toggle || !badge) return;
    toggle.classList.toggle('on');
    if (toggle.classList.contains('on')) {
        badge.textContent = 'Закрыт';
        badge.className = 'bg-emerald-100 text-emerald-700 px-3 py-1 rounded-lg text-sm font-bold transition-colors duration-300';
    } else {
        badge.textContent = 'Открыт';
        badge.className = 'bg-rose-100 text-rose-700 px-3 py-1 rounded-lg text-sm font-bold transition-colors duration-300';
    }
}

function updateProgress() {
    const platforms = ['tg', 'vk', 'wa'];
    let totalChecked = 0;
    let totalCheckboxes = 0;

    platforms.forEach(platform => {
        const checkboxes = document.querySelectorAll(`.custom-checkbox[data-platform="${platform}"]`);
        const checked = document.querySelectorAll(`.custom-checkbox[data-platform="${platform}"]:checked`).length;
        const total = checkboxes.length;
        totalCheckboxes += total;
        totalChecked += checked;
        const progressElement = document.getElementById(`cl-${platform}-progress`);
        if (progressElement) {
            progressElement.textContent = `${checked}/${total}`;
            progressElement.classList.remove('bg-emerald-500', 'border-emerald-500', 'text-white');
            if (platform === 'vk') {
                progressElement.classList.add('text-[#0077ff]', 'border-blue-100');
            } else if (platform === 'wa') {
                progressElement.classList.add('text-[#25d366]', 'border-green-100');
            } else {
                progressElement.classList.add('text-[#0088cc]', 'border-blue-100');
            }
            if (checked === total && total > 0) {
                progressElement.classList.add('bg-emerald-500', 'border-emerald-500', 'text-white');
            }
        }
    });

    const percentage = totalCheckboxes === 0 ? 0 : Math.round((totalChecked / totalCheckboxes) * 100);
    const circle = document.getElementById('global-progress-circle');
    const text = document.getElementById('global-progress-text');
    const label = document.getElementById('global-progress-label');

    if (text) text.textContent = `${percentage}%`;
    if (circle) circle.setAttribute('stroke-dasharray', `${percentage}, 100`);
    if (label) {
        if (percentage === 0) {
            label.textContent = 'Уязвимость';
            label.className = 'font-extrabold text-lg text-slate-400';
            if (circle) circle.setAttribute('stroke', '#cbd5e1');
        } else if (percentage < 50) {
            label.textContent = 'Базовая настройка';
            label.className = 'font-extrabold text-lg text-amber-500';
            if (circle) circle.setAttribute('stroke', '#f59e0b');
        } else if (percentage < 100) {
            label.textContent = 'Хорошая защита';
            label.className = 'font-extrabold text-lg text-blue-500';
            if (circle) circle.setAttribute('stroke', '#3b82f6');
        } else {
            label.textContent = 'Полный контроль!';
            label.className = 'font-extrabold text-lg text-emerald-500';
            if (circle) circle.setAttribute('stroke', '#10b981');
            if (text) text.classList.add('text-emerald-500');
            setTimeout(() => text.classList.remove('text-emerald-500'), 1000);
        }
    }
}

function resetChecklists() {
    document.querySelectorAll('.custom-checkbox').forEach(cb => cb.checked = false);
    updateProgress();
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (document.getElementById('typewriter-text')) typingEffect();
    }, 1000);
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    const vkToggle = document.getElementById('vk-private-toggle');
    if (vkToggle) { vkToggle.classList.add('on'); toggleVkPrivate(); toggleVkPrivate(); }
});
