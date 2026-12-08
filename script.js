const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Replace this with your actual business email address.
const BUSINESS_EMAIL = "yourbusiness@email.com";

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const message = document.getElementById("customerMessage").value.trim();

  if (!name || !message) return;

  if (BUSINESS_EMAIL === "yourbusiness@email.com") {
    alert("Please update BUSINESS_EMAIL in script.js with your business email first.");
    return;
  }

  const subject = encodeURIComponent("Order inquiry from " + name);
  const body = encodeURIComponent("Name: " + name + "\n\nMessage / Order:\n" + message);
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
