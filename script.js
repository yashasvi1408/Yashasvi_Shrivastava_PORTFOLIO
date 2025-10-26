// For future animations (planet drift, parallax, etc.)
console.log("Portfolio main page loaded ✨");

// Animate progress bars on page load
window.addEventListener('DOMContentLoaded', () => {
  const progressBars = document.querySelectorAll('.progress');
  
  progressBars.forEach(bar => {
    // Get the target width from inline style (e.g., 66%)
    const targetWidth = bar.style.width;
    bar.style.width = '0%'; // Start from 0

    // Small delay for smoother animation
    setTimeout(() => {
      bar.style.transition = 'width 2s ease-in-out';
      bar.style.width = targetWidth;
    }, 100);
  });
});

