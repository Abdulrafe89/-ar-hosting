const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-plan]").forEach(link => {
  link.addEventListener("click", () => {
    const plan = link.dataset.plan;
    const select = document.getElementById("plan");
    if (select) select.value = `${plan} — ${plan === "Dirt" ? "2" : plan === "Grass" ? "4" : "6"} GB concept`;
  });
});

const form = document.getElementById("waitlistForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const entry = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    edition: form.edition.value,
    plan: form.plan.value,
    createdAt: new Date().toISOString()
  };
  if (!entry.name || !entry.email) {
    status.textContent = "PLEASE COMPLETE YOUR NAME AND EMAIL.";
    return;
  }
  try {
    const entries = JSON.parse(localStorage.getItem("arHostingWaitlist") || "[]");
    entries.push(entry);
    localStorage.setItem("arHostingWaitlist", JSON.stringify(entries));
    status.textContent = "SAVED ON THIS DEVICE ✓ — THIS IS NOT A LIVE SUBMISSION.";
    form.reset();
  } catch (error) {
    status.textContent = "BROWSER STORAGE UNAVAILABLE. PLEASE TRY ANOTHER BROWSER.";
  }
});
document.querySelectorAll(".faq-list details").forEach(item => {
  item.addEventListener("toggle", () => {
    const sign = item.querySelector("summary span");
    if (sign) sign.textContent = item.open ? "−" : "+";
  });
});
