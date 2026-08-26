const serviceCards = document.querySelectorAll(".service-card");

const serviceObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                setTimeout(() => {
                    entry.target.classList.add("show");
                }, index * 100);

                serviceObserver.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);


serviceCards.forEach(card => {
    serviceObserver.observe(card);
});