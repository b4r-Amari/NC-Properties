// js/tabs.js
document.addEventListener('DOMContentLoaded', () => {
  // 1. Select all tab buttons and panels
  const tabs   = document.querySelectorAll('.btn-action button');
  const panels = document.querySelectorAll('.tabs .btn-option');

  // 2. Add click listener to each button
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');

      // a) Reset all buttons
      tabs.forEach(b => {
        b.classList.remove('tab-btn-active');
        b.classList.add('tab-btn');
      });

      // b) Hide all panels
      panels.forEach(p => p.classList.remove('active'));

      // c) Activate the clicked button
      btn.classList.add('tab-btn-active');
      btn.classList.remove('tab-btn');

      // d) Show the corresponding panel
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
});
