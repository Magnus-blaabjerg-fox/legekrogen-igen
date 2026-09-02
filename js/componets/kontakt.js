export function kontaktform() {
  const form = document.querySelector("#contactForm");
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const formMessage = document.querySelector("#formMessage");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    function isValidEmail(email) {
      return email.includes("@") && email.includes(".");
    }

    function showMessage(text, type) {
      formMessage.textContent = text;
      formMessage.className = "form-message " + type;
    }

    if (name === "" || email === "" || message === "") {
      showMessage("udfyld venligst alle felter.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage("Skriv venligst en gyldig email.", "error");
      return;
    }

    window.location.href = "kontaktsidesubmit.html";

    /*  showMessage("Din besked er sendt", "success"); */

    form.reset();
  });
  
}
