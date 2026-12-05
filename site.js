const navigation = [...document.querySelectorAll(".nav-links a")];
const sections = navigation.map((link) => document.querySelector(link.hash));
const header = document.querySelector(".site-nav");
let pendingFrame = false;

function updateNavigation() {
    pendingFrame = false;
    const boundary = header.getBoundingClientRect().bottom + 32;
    const scrollRoot = document.scrollingElement;
    const atBottom = window.scrollY > 0 && scrollRoot.scrollHeight - window.scrollY - window.innerHeight < 2;
    const current = atBottom ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= boundary);

    navigation.forEach((link, index) => {
        if (sections[index] === (current ?? sections[0])) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function queueNavigationUpdate() {
    if (!pendingFrame) {
        pendingFrame = true;
        requestAnimationFrame(updateNavigation);
    }
}

document.querySelector("[data-year]").textContent = String(new Date().getFullYear());
window.addEventListener("scroll", queueNavigationUpdate, { passive: true });
window.addEventListener("resize", queueNavigationUpdate);
window.addEventListener("pageshow", queueNavigationUpdate);
updateNavigation();
