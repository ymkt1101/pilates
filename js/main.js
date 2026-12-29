"use strict";

const faqButtons = document.querySelectorAll(".faq__q button");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const answer = button.closest(".faq__qa").querySelector(".faq__a");
        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));
        answer.hidden = isOpen;
    });
});

const maternityBtns = document.querySelectorAll(".btn--maternity");
if (maternityBtns.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-drawn");
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.6 },
    );

    maternityBtns.forEach((el) => observer.observe(el));
}

const modalOpenButtons = document.querySelectorAll("[data-modal-open]");

modalOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.modalOpen;
        const modal = document.querySelector(`[data-modal = "${name}"]`);

        document.querySelectorAll("[data-modal]").forEach((other) => {
            other.hidden = true;
        });

        modal.hidden = false;
        button.setAttribute("aria-expanded", true);
    });
});

const modalCloseButtons = document.querySelectorAll("[data-modal-close]");

modalCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const modal = button.closest("[data-modal]");
        modal.hidden = true;
    });
});

const modals = document.querySelectorAll("[data-modal]");

modals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.hidden = true;
        }
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modals.forEach((modal) => {
            modal.hidden = true;
        });
    }
});

const menuLinks = document.querySelectorAll(".menu__nav a[href^='#']");

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelector(`[data-modal="menu"]`).hidden = true;
    });
});

const heroCta = document.querySelector(".hero .btn__cta");
const stickyCta = document.querySelector(".btn__fixed-wrap");

if (heroCta && stickyCta && "IntersectionObserver" in window) {
    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            stickyCta.classList.toggle("is-visible", !entry.isIntersecting);
        });
    });

    ctaObserver.observe(heroCta);
}

const footer = document.querySelector(".footer");

if (footer && stickyCta && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            stickyCta.classList.toggle("is-hidden", entry.isIntersecting);
        });
    });
    footerObserver.observe(footer);
}

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
    },
);
reveals.forEach((el) => revealObserver.observe(el));
