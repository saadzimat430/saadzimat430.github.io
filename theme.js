(() => {
    const storageKey = "portfolio-theme";
    const root = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const darkThemeColor = themeColor.content;
    let toggle;

    function savedTheme() {
        try {
            return localStorage.getItem(storageKey);
        } catch {
            return null;
        }
    }

    function applyTheme(theme) {
        const isDark = theme !== "light";
        root.dataset.theme = isDark ? "dark" : "light";
        themeColor.content = isDark ? darkThemeColor : "#f6f8fc";
        toggle?.setAttribute("aria-checked", String(isDark));
    }

    applyTheme(savedTheme());

    document.addEventListener("DOMContentLoaded", () => {
        toggle = document.querySelector(".theme-toggle");
        applyTheme(root.dataset.theme);
        toggle.hidden = false;

        toggle.addEventListener("click", () => {
            const theme = root.dataset.theme === "light" ? "dark" : "light";
            applyTheme(theme);

            try {
                localStorage.setItem(storageKey, theme);
            } catch {
                // The current page can still switch themes when storage is disabled.
            }
        });
    });

    window.addEventListener("storage", (event) => {
        if (event.key === storageKey || event.key === null) {
            applyTheme(savedTheme());
        }
    });

    window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
            applyTheme(savedTheme() ?? root.dataset.theme);
        }
    });
})();
