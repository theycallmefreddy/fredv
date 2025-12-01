// Smooth scroll for navigation links
const links = document.querySelectorAll('nav ul li a');

links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        // Get the target ID from href
        const targetID = link.getAttribute('href');
        const target = document.querySelector(targetID);

        // Only scroll if target exists
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        } else {
            console.warn(`Target not found: ${targetID}`);
        }
    });
});
