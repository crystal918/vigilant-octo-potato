// Portfolio site interactivity example
// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
	link.addEventListener('click', function(e) {
		const target = document.querySelector(this.getAttribute('href'));
		if (target) {
			e.preventDefault();
			target.scrollIntoView({ behavior: 'smooth' });
		}
	});
});

// Console greeting
console.log('Welcome to my portfolio!');
