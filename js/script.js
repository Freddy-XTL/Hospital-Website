// Event-listener pattern reference: W3Schools DOM event listeners, https://www.w3schools.com/js/js_htmldom_eventlistener.asp.
// preventDefault reference: MDN, https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault. The message is local demo behavior; no request is sent.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const formStatus = document.querySelector("#form-status");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "Thanks for your message. This demonstration form does not send messages.";
    });
}