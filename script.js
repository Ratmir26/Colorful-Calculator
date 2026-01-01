const searchButton = document.querySelector('.search button');

searchButton.addEventListener('click', () => {
    const searchInput = document.querySelector('.search input');
    alert(`Вы искали: ${searchInput.value}`);
});

document.getElementById('year').textContent = new Date().getFullYear();
