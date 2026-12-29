
// ==========================================
// SALONI SINGH - PORTFOLIO JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && navMenu) {

        navToggle.addEventListener("click", function () {
            navToggle.classList.toggle("active");
            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                navToggle.classList.remove("active");
                navMenu.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !navToggle.contains(event.target) &&
                !navMenu.contains(event.target)
            ) {
                navToggle.classList.remove("active");
                navMenu.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // ======================================
    // 2. NAVBAR SCROLL EFFECT
    // ======================================

    const navbar = document.getElementById("navbar");

    function handleNavbarScroll() {
        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavbarScroll);
    handleNavbarScroll();


    // ======================================
    // 3. ACTIVE NAVIGATION ON SCROLL
    // ======================================

    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    window.addEventListener("load", updateActiveLink);


    // ======================================
    // 4. SMOOTH SCROLLING
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // ======================================
    // 5. PORTFOLIO FILTER
    // ======================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filterValue = this.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            portfolioItems.forEach(function (item) {

                const categories = (item.getAttribute("data-category") || "").split(/\s+/);

                if (
                    filterValue === "all" ||
                    categories.includes(filterValue)
                ) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });
        });
    });


    // ======================================
    // 6. AOS SCROLL ANIMATIONS
    // ======================================

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 800,
            easing: "ease-out",
            once: true,
            offset: 70,
            delay: 50
        });
    }


    // ======================================
    // 7. DYNAMIC FOOTER YEAR
    // ======================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ======================================
    // 8. PROFILE IMAGE CHECK
    // ======================================

    const profileImage = document.querySelector(".profile-image");

    if (profileImage) {

        profileImage.addEventListener("error", function () {
            console.warn(
                "Profile image not found. Check images/salonisingh.jpg"
            );
        });
    }


    // ======================================
    // 9. INITIALIZE NAVIGATION
    // ======================================

    updateActiveLink();

});
