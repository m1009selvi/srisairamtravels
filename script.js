function handleBooking(e) {
    e.preventDefault();

    let t = document.getElementById("name")?.value || "",
        n = document.getElementById("phone")?.value || "",
        l = document.getElementById("vehicle")?.value || "",
        a = document.getElementById("service")?.value || "",
        i = document.getElementById("date")?.value || "",
        o = document.getElementById("time")?.value || "",
        c = document.getElementById("pickup")?.value || "";

    let r = `Hi Sri Sai Ram Travels, I would like to book a taxi.

Name: ${t}
Phone: ${n}
Vehicle: ${l}
Service: ${a}
Date: ${i}
Time: ${o}
Pickup: ${c}

Please confirm availability.`;

    let s = `https://wa.me/918778493654?text=${encodeURIComponent(r)}`;

    window.open(s, "_blank");

    alert("Redirecting to WhatsApp to complete your booking...");

    document.getElementById("bookingForm")?.reset();
}

function handleContact(e) {
    e.preventDefault();

    let t = document.getElementById("contactName")?.value || "",
        n = document.getElementById("contactPhone")?.value || "",
        l = document.getElementById("contactEmail")?.value || "",
        a = document.getElementById("contactMessage")?.value || "";

    let i = `Hi! I have an inquiry.

*Contact Details:*
- Name: ${t}
- Phone: ${n}
- Email: ${l}

*Message:*
${a}`;

    let o = `https://wa.me/918778493654?text=${encodeURIComponent(i)}`;

    window.open(o, "_blank");

    alert("Redirecting to WhatsApp...");

    document.getElementById("contactForm")?.reset();
}

document.addEventListener("DOMContentLoaded", function () {

    console.log("JS Loaded ✅");

    // BOOKING FORM
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", handleBooking);
    }

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", handleContact);
    }

    // DATE MIN
    const dateInput = document.getElementById("date");

    if (dateInput) {
        dateInput.min = new Date().toISOString().split("T")[0];
    }

    // RENTAL BUTTONS
    const rentalBtns = document.querySelectorAll(".rental-type-btn");

    rentalBtns.forEach((btn) => {
        btn.addEventListener("click", function () {

            rentalBtns.forEach((b) => b.classList.remove("active"));

            this.classList.add("active");

            console.log("Selected:", this.dataset.type);
        });
    });

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

        anchor.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#" || !targetId) return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // NAVBAR SCROLL EFFECT
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.style.background = "rgba(255,255,255,0.98)";
        } else {
            navbar.style.background = "var(--white)";
        }
    });

    // MOBILE MENU
    const mobileMenu = document.querySelector(".mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    if (mobileMenu && navLinks) {

        mobileMenu.addEventListener("click", function () {

            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach((link) => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
            });
        });
    }
});