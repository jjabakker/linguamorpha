// The introduction clip on the home page starts by itself while it is on the screen, and has one button to pause it.
// It stays still for people who have asked their device for less motion; they can start it with the same button.
// Without this script it is an ordinary clip with the browser's own controls.
document.addEventListener("DOMContentLoaded", function () {
  var video = document.querySelector(".intro-clip video"), button = document.querySelector(".intro-clip button");
  if (!video || !button) return;
  var wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches, visible = false;
  function label() {
    button.setAttribute("aria-label", video.paused ? "Play the clip" : "Pause the clip");
    button.classList.toggle("paused", video.paused);
  }
  function follow() {
    if (wanted && visible) { var p = video.play(); if (p) p.catch(label); } else video.pause();
  }
  function toggle() { wanted = video.paused; visible = true; follow(); }
  video.controls = false;
  video.muted = true;
  button.hidden = false;
  button.addEventListener("click", toggle);
  video.addEventListener("click", toggle);
  video.addEventListener("play", label);
  video.addEventListener("pause", label);
  label();
  new IntersectionObserver(function (seen) { visible = seen[seen.length - 1].isIntersecting; follow(); }, { threshold: 0.3 }).observe(video);
});
