// Animation helpers for Macno Design

/**
 * Intersection Observer for scroll animations
 */
export function setupScrollAnimations(scope: Document | Element = document) {
    if (typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px',
        }
    );

    scope.querySelectorAll('.scroll-reveal').forEach((el) => {
        observer.observe(el);
    });

    return observer;
}

/**
 * Counter animation
 */
export function animateCounter(
    element: HTMLElement,
    start: number,
    end: number,
    duration: number = 2000
) {
    const startTime = performance.now();
    const range = end - start;

    function update(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + range * easeOut);

        element.textContent = current.toString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = end.toString();
        }
    }

    requestAnimationFrame(update);
}

/**
 * Typing effect
 */
export function typingEffect(
    element: HTMLElement,
    text: string,
    speed: number = 50
): Promise<void> {
    return new Promise((resolve) => {
        let index = 0;
        element.textContent = '';

        const interval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(interval);
                resolve();
            }
        }, speed);
    });
}

/**
 * Parallax controller
 */
export function setupParallax() {
    if (typeof window === 'undefined') return;

    const parallaxElements = document.querySelectorAll('.parallax');

    function updateParallax() {
        const scrollY = window.pageYOffset;

        parallaxElements.forEach((element) => {
            const speed = parseFloat(element.getAttribute('data-speed') || '0.5');
            const yPos = -(scrollY * speed);
            (element as HTMLElement).style.transform = `translateY(${yPos}px)`;
        });
    }

    window.addEventListener('scroll', () => {
        requestAnimationFrame(updateParallax);
    });

    updateParallax();
}

/**
 * Stagger animation
 */
export function staggerAnimation(
    elements: NodeListOf<Element> | Element[],
    animationClass: string,
    delay: number = 100
) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add(animationClass);
        }, index * delay);
    });
}

/**
 * Reveal text by lines
 */
export function revealTextByLines(
    element: HTMLElement,
    delay: number = 100
): void {
    const text = element.textContent || '';
    const lines = text.split('\n');
    element.innerHTML = '';

    lines.forEach((line, index) => {
        const lineElement = document.createElement('div');
        lineElement.textContent = line;
        lineElement.style.opacity = '0';
        lineElement.style.transform = 'translateY(20px)';
        lineElement.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.appendChild(lineElement);

        setTimeout(() => {
            lineElement.style.opacity = '1';
            lineElement.style.transform = 'translateY(0)';
        }, index * delay);
    });
}
