// Navigation links
const navLinks = document.querySelectorAll(".nav-link");

// Page sections
const sections = document.querySelectorAll("section[id]");

// Close mobile menu after clicking a link
navLinks.forEach(link => {
    link.addEventListener("click", () => {

        const menu = document.getElementById("navbarMenu");
        const collapse = bootstrap.Collapse.getInstance(menu);

        if (collapse) {
            collapse.hide();
        }

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// Highlight active navigation link on scroll
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );

                });

            }

        });

    }, {
        rootMargin: "-20% 0px -55% 0px"
    });

    sections.forEach(section => {
        observer.observe(section);
    });

}

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();