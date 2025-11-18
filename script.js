document.addEventListener('DOMContentLoaded', function() {

    const menuItems = document.querySelectorAll('.menu-item');
    const foodCards = document.querySelectorAll('.food-card');
    const settingsCards = document.querySelector('.settings-cards');
    const categoryButtons = document.querySelectorAll('.category-btn');


    document.querySelector('.menu-item[data-target="menu-products"]').classList.add('active');
    document.querySelector('.category-btn[data-category="all"]').classList.add('active');


    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            foodCards.forEach(card => {
                card.style.display = (category === 'all' || card.getAttribute('data-category') === category)
                    ? 'block'
                    : 'none';
            });
        });
    });

 
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');

            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            this.classList.add('active');

            
            if (target === 'settings') {
                foodCards.forEach(card => card.style.display = 'none');
                document.querySelector('.category-buttons').style.display = 'none';
                settingsCards.style.display = 'block';
            } else {
                document.querySelector('.category-buttons').style.display = 'flex';
                settingsCards.style.display = 'none';
                foodCards.forEach(card => card.style.display = 'block');
                document.querySelector('.category-btn[data-category="all"]').classList.add('active');
            }
        });
    });
});