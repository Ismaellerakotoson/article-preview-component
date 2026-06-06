const btn = document.querySelectorAll(".btn");
const mobile = document.getElementById("mobile");
const activeDesktop = document.querySelector(".active-desktop");
const mobile_normal = document.querySelector(".normal");

btn.forEach((button) => {
  button.addEventListener("click", () => {
    const isDesktop = window.innerWidth >= 768;
    if (isDesktop) {
      activeDesktop.classList.toggle("show");
    } else {
      mobile.classList.toggle("show");
      mobile_normal.classList.toggle("hidden");
    }
  });
});
