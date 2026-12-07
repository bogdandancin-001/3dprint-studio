const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz-la-2ZDDv7aKnm4NrL-sohMhd3LTUVgdL7r3IAb2PgpT4yPYw2U_jPepbec9l6bNDHQ/exec';

document.addEventListener('DOMContentLoaded', () => {
    // 0. Автоматически добавляем пункт FAQ в навигацию на всех страницах (если его ещё нет)
    const navList = document.querySelector('header nav ul');
    if (navList && !navList.querySelector('a[href="faq.html"]')) {
        const faqLi = document.createElement('li');
        faqLi.innerHTML = '<a href="faq.html">FAQ</a>';
        const contactLink = navList.querySelector('a[href="contact.html"]');
        if (contactLink && contactLink.parentElement) {
            navList.insertBefore(faqLi, contactLink.parentElement);
        } else {
            navList.appendChild(faqLi);
        }
    }

    // 1. Подсветка активной вкладки в шапке
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // 2. Плавное появление элементов при прокрутке
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;
        revealElements.forEach(el => {
            if (el.getBoundingClientRect().top < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // 3. Фильтрация проектов на странице projects.html
    const filterButtons = document.querySelectorAll('[data-filter]');
    const projectItems = document.querySelectorAll('.project-item');
    if (filterButtons.length > 0 && projectItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');
                projectItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // 4. Отправка формы заказа (на главной index.html и в контактах contact.html)
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        localStorage.removeItem('last3DOrder');

        orderForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = orderForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.disabled = true;
            btn.textContent = 'Отправка...';

            const formData = new FormData(orderForm);
            const payload = {
                name: formData.get('name'),
                contact: formData.get('contact'),
                service: formData.get('service'),
                infillAndWeight: 'Уточнить по модели',
                deliveryInfo: 'Указано в комментарии',
                calculatedPrice: 'По запросу',
                message: formData.get('message')
            };

            try {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });
                btn.textContent = 'Заявка принята! Свяжемся с вами ✓';
                btn.style.background = '#10b981';
                orderForm.reset();
            } catch (error) {
                btn.textContent = 'Ошибка отправки, попробуйте снова';
                btn.style.background = '#ef4444';
            } finally {
                setTimeout(() => {
                    btn.disabled = false;
                    btn.textContent = originalText;
                    btn.style.background = '';
                }, 4000);
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const headerContainer = document.querySelector('header .container');
    const nav = document.querySelector('header nav');
    if (!headerContainer || !nav) return;

    const burger = document.createElement('button');
    burger.className = 'burger-btn';
    burger.setAttribute('aria-label', 'Открыть меню');
    burger.innerHTML = '☰';

    const ctaBtn = headerContainer.querySelector('.btn');
    headerContainer.insertBefore(burger, ctaBtn || null);
    if (ctaBtn) {
    const mobileCta = ctaBtn.cloneNode(true);
    mobileCta.classList.add('mobile-menu-cta');
    nav.appendChild(mobileCta);
                }
    burger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        burger.innerHTML = isOpen ? '✕' : '☰';
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const headerContainer = document.querySelector('header .container');
    const nav = document.querySelector('header nav');
    if (!headerContainer || !nav || headerContainer.querySelector('.burger-btn')) return;

    const burger = document.createElement('button');
    burger.className = 'burger-btn';
    burger.setAttribute('aria-label', 'Открыть меню');
    burger.innerHTML = '☰';

    const ctaBtn = headerContainer.querySelector('.btn');
    headerContainer.insertBefore(burger, ctaBtn || null);

    if (ctaBtn) {
        const mobileCta = ctaBtn.cloneNode(true);
        mobileCta.classList.add('mobile-menu-cta');
        mobileCta.style.display = 'none';
        nav.appendChild(mobileCta);
    }

    burger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        burger.innerHTML = isOpen ? '✕' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            burger.innerHTML = '☰';
        });
    });
});
