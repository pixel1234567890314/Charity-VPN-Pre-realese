const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || "";

            let current = 0;
            const duration = 2000; 
            const increment = target / (duration / 16);

            function updateCounter() {
                current += increment;

                if (current < target) {
                    counter.textContent =
                        Math.floor(current).toLocaleString("ru-RU") + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent =
                        target.toLocaleString("ru-RU") + suffix;
                }
            }

            updateCounter();

            observer.unobserve(counter);
        }
    });
}, {
    threshold: 0.5 
});

counters.forEach(counter => observer.observe(counter));


const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
    question.addEventListener("click", () => {

        const item = question.parentElement;

        item.classList.toggle("active");

    });
});