/**
 * ROLE-ROTATOR.JS
 * Smoothly cycles through role titles with a clean fade-and-slide animation.
 */

export function initRoleRotator() {
  const roleEl = document.getElementById("heroRoleText");
  if (!roleEl) return;

  const roles = [
    "Fullstack Developer",
    "IoT Engineer",
    "Cybersecurity Engineer",
    "Backend Developer",
    "System Administrator",
    "Cat Dad"
  ];

  let currentIndex = 0;

  function cycleRole() {
    roleEl.classList.add("role-exit");

    setTimeout(() => {
      currentIndex = (currentIndex + 1) % roles.length;
      roleEl.textContent = roles[currentIndex];
      roleEl.classList.remove("role-exit");
      roleEl.classList.add("role-enter");

      setTimeout(() => {
        roleEl.classList.remove("role-enter");
      }, 400);
    }, 400);
  }

  // Rotate every 2.8 seconds
  setInterval(cycleRole, 2800);
}
