// Select the header element
const header = document.querySelector('header');

// Listen for the scroll event
window.addEventListener('scroll', () => {
    // Check if vertical scroll position is greater than 50 pixels
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});