const whatsappNumber = '5511999999999'; // substitua pelo número do restaurante
const products = {
  pizzas: [
    ['Margherita', 'Tomate italiano, mozzarella fresca, manjericão e azeite.', 'R$ 49', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80'],
    ['Pepperoni', 'Molho da casa, mozzarella, pepperoni artesanal e orégano.', 'R$ 55', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80'],
    ['Quatro Queijos', 'Mozzarella, gorgonzola, parmesão e provolone defumado.', 'R$ 58', 'https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=700&q=80'],
    ['Frango com Catupiry', 'Frango assado, catupiry cremoso, cebola roxa e ervas.', 'R$ 54', 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80']
  ],
  massas: [
    ['Carbonara', 'Spaghetti, guanciale crocante, gema caipira e pecorino.', 'R$ 48', 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=700&q=80'],
    ['Bolonhesa artesanal', 'Pappardelle fresco, ragù de carne cozido lentamente e parmesão.', 'R$ 46', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80'],
    ['Pasta ao molho de tomate', 'Penne artesanal, tomate italiano assado e manjericão fresco.', 'R$ 42', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80']
  ],
  bebidas: [
    ['Refrigerante', 'Lata 350ml, servido bem gelado.', 'R$ 7', 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=80'],
    ['Suco natural', 'Laranja, limão ou frutas vermelhas.', 'R$ 10', 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=700&q=80'],
    ['Água', 'Com ou sem gás, 500ml.', 'R$ 5', 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=700&q=80']
  ]
};
const productGrid = document.querySelector('#products');
function whatsapp(message) { window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener'); }
function renderProducts(category) { productGrid.innerHTML = products[category].map(([name, desc, price, image]) => `<article class="product-card"><div class="product-img"><img src="${image}" alt="${name}" loading="lazy"></div><div class="product-body"><div><h3>${name}</h3><p>${desc}</p></div><div class="product-bottom"><strong>${price}</strong><button class="order-item" data-item="${name}">Pedir <span>↗</span></button></div></div></article>`).join(''); }
renderProducts('pizzas');
document.querySelectorAll('.menu-tabs button').forEach(button => button.addEventListener('click', () => { document.querySelector('.menu-tabs .active').classList.remove('active'); document.querySelector('.menu-tabs [aria-selected="true"]').setAttribute('aria-selected', 'false'); button.classList.add('active'); button.setAttribute('aria-selected', 'true'); renderProducts(button.dataset.category); }));
document.addEventListener('click', (event) => { const item = event.target.closest('.order-item'); const generic = event.target.closest('[data-order]'); if (item) whatsapp(`Olá! Gostaria de pedir ${item.dataset.item} do Forno 27.`); if (generic) { event.preventDefault(); whatsapp(generic.dataset.order); } });
const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', !open); toggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu'); nav.classList.toggle('open'); });
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
