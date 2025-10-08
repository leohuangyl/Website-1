const buttons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".tab-panel");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    const panel = document.getElementById(target);
    const isOpen = !panel.hidden;

    panels.forEach(p => p.hidden = true);
    buttons.forEach(b => b.classList.remove("pressed"));
    if (!isOpen) {
      panel.hidden = false;               
      btn.classList.add("pressed");       
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("story-form");
const feedback = document.getElementById("form-feedback");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim() || "Friend";
  feedback.textContent = `Thanks, ${name}! I’ll add your ideas to my Shanghai list.`;
  form.reset();
});