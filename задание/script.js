const closePromo = document.getElementById('closePromo');
const promoBar = document.getElementById('promoBar');

if (closePromo && promoBar) {
  closePromo.addEventListener('click', () => {
    promoBar.style.display = 'none';
    document.body.style.paddingTop = '76px';
  });
}

let count = 0;
const cartCount = document.getElementById('cartCount');
const addButtons = document.querySelectorAll('.add-cart-btn');

addButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;
    btn.textContent = 'Добавлено ✓';
    setTimeout(() => {
      btn.textContent = '+ В корзину';
    }, 1000);
  });
});

const favButtons = document.querySelectorAll('.fav-btn');

favButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.innerHTML = btn.classList.contains('active') ? '&#9829;' : '&#9825;';
  });
});

const searchInput = document.getElementById('searchInput');
const productCards = document.querySelectorAll('.product-card');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    productCards.forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      card.style.display = name.includes(query) ? 'block' : 'none';
    });
  });
}

const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMsg = document.getElementById('formMsg');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (emailInput.value.trim()) {
      formMsg.textContent = 'Спасибо! Вы подписаны на новости SHOP.CO.';
      emailInput.value = '';
    }
  });
}