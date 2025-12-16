// script.js

// 1. Add Filter Buttons (You'll need to create these in index.html first)
// Example filter button HTML: <button class="filter-btn" data-filter="Python">Python</button>

document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function() {
        const filterTech = this.getAttribute('data-filter');
        const projectCards = document.querySelectorAll('.project-card');

        // Toggle 'active' class on buttons
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        // Loop through projects and apply visibility logic
        projectCards.forEach(card => {
            const cardTech = card.getAttribute('data-tech');
            
            if (filterTech === 'All' || cardTech.includes(filterTech)) {
                card.style.display = 'block'; // Show the card
            } else {
                card.style.display = 'none';  // Hide the card
            }
        });
    });
});