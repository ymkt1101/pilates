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
