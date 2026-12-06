(() => {
  const form = document.getElementById("signup-form");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const submit = form.querySelector('button[type="submit"]');
  const status = document.getElementById("signup-status");
  let completed = false;

  function showError(field, hasError) {
    document.getElementById(field.id + "-error").hidden = !hasError;
    if (hasError) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function invalidEmail() {
    // Native email validity plus a public address with a dotted domain.
    return !email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  }

  name.addEventListener("input", () => {
    if (name.getAttribute("aria-invalid") === "true") showError(name, !name.value.trim());
  });
  email.addEventListener("input", () => {
    if (email.getAttribute("aria-invalid") === "true") showError(email, invalidEmail());
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (completed) return;
    const invalidName = !name.value.trim();
    const badEmail = invalidEmail();
    showError(name, invalidName);
    showError(email, badEmail);
    if (invalidName || badEmail) {
      (invalidName ? name : email).focus();
      return;
    }

    completed = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: "generate_lead", plan: "starter"});
    form.reset();
    name.disabled = true;
    email.disabled = true;
    submit.disabled = true;
    status.textContent = "Success! Your demo signup for Starter is complete. No details were sent.";
  });

  submit.disabled = false;
})();
