const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll("[data-plan]").forEach(link => {
  link.addEventListener("click", () => {
    const plan = link.dataset.plan;
    const select = document.getElementById("plan");
    if (select) select.value = `${plan} — ${plan === "Dirt" ? "2" : plan === "Grass" ? "4" : "6"} GB concept`;
  });
});

const cfg = window.AR_HOSTING_CONFIG || {};
const configured = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
  !cfg.SUPABASE_URL.startsWith("PASTE_") && !cfg.SUPABASE_ANON_KEY.startsWith("PASTE_");
const supabaseClient = configured && window.supabase
  ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY)
  : null;

const form = document.getElementById("waitlistForm");
const status = document.getElementById("formStatus");
if (form && status) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const entry = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim().toLowerCase()
    };
    if (!entry.name || !entry.email) {
      status.textContent = "PLEASE ENTER YOUR NAME AND EMAIL.";
      return;
    }
    if (!supabaseClient) {
      status.textContent = "DATABASE NOT CONFIGURED YET. Add your Supabase URL and public anon key in config.js.";
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    status.textContent = "SUBMITTING...";
    const { error } = await supabaseClient.from("waitlist").insert(entry);
    if (button) button.disabled = false;
    if (error) {
      status.textContent = "SUBMISSION FAILED: " + error.message;
      return;
    }
    status.textContent = "YOU'RE ON THE EARLY-ACCESS LIST. THANK YOU!";
    form.reset();
  });
}
document.querySelectorAll(".faq-list details").forEach(item => {
  item.addEventListener("toggle", () => {
    const sign = item.querySelector("summary span");
    if (sign) sign.textContent = item.open ? "−" : "+";
  });
});
