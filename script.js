const elements = document.querySelectorAll(
    ".about, .spots-header, .spot-card, .gallery-header, .gallery-item, .final-content, .safety"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

elements.forEach((element) => {
    element.classList.add("hidden");
    observer.observe(element);
});const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width = scrollPercent + "%";
});