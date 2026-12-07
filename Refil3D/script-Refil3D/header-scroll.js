const header = document.querySelector(".site-header");
const scrollThreshold = 6;
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 0) {
        header.classList.remove("site-header--hidden");
        lastScrollY = currentScrollY;
        return;
    }

    const scrollDelta = currentScrollY - lastScrollY;
    if (Math.abs(scrollDelta) < scrollThreshold) {
        return;
    }

    header.classList.toggle("site-header--hidden", scrollDelta > 0);
    lastScrollY = currentScrollY;
}, { passive: true });