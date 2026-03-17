// ==================== მონაცემები 
const menu = [
  { id: 1,  name: "მარგარიტა",          cat: "პიცა",       price: 18.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/4890_44023033410_b7ede6e697_z_600_400_nofilter.jpg" },
  { id: 2,  name: "პეპერონი",           cat: "პიცა",       price: 22.5,  isVeg: false,  img: "https://loremflickr.com/cache/resized/65535_52233544391_9b4a844822_c_600_400_nofilter.jpg" },
  { id: 3,  name: "4 სეზონი",           cat: "პიცა",       price: 24.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/3007_2944597907_27f2cb5749_z_600_400_nofilter.jpg" },
  { id: 4,  name: "ჰავაიანური",         cat: "პიცა",       price: 21.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/2748_4041790555_533349d210_z_600_400_nofilter.jpg" },

  { id: 5,  name: "კლასიკური ბურგერი",  cat: "ბურგერი",    price: 15.9,  isVeg: false,  img: "https://loremflickr.com/cache/resized/65535_54185659913_90c347ea75_z_600_400_nofilter.jpg" },
  { id: 6,  name: "ჩიზბურგერი",        cat: "ბურგერი",    price: 17.9,  isVeg: false,  img: "https://loremflickr.com/cache/resized/65535_53881120485_fd61165370_z_600_400_nofilter.jpg" },
  { id: 7,  name: "ქათმის ბურგერი",     cat: "ბურგერი",    price: 16.5,  isVeg: false,  img: "https://loremflickr.com/cache/resized/4029_4676060466_d4f62b40c8_z_600_400_nofilter.jpg" },

  { id: 8,  name: "ბერძნული სალათა",    cat: "სალათა",     price: 13.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/7285_8736856229_473d63aec3_z_600_400_nofilter.jpg" },
  { id: 9,  name: "სეზარი სალათა",      cat: "სალათა",     price: 15.9,  isVeg: false,  img: "https://loremflickr.com/cache/resized/1844_30548011308_fb1ef9ce1e_z_600_400_nofilter.jpg" },
  { id: 10, name: "ვეგეტარიანული სალათა", cat: "სალათა",   price: 12.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/65535_54298039545_53edda269a_z_600_400_nofilter.jpg" },

  { id: 11, name: "კარტოფილი ფრი",      cat: "სნექი",      price: 8.9,   isVeg: true,   img: "https://loremflickr.com/cache/resized/65535_54578506950_9c28aca8c0_z_600_400_nofilter.jpg" },
  { id: 12, name: "ქათმის ფრთები",      cat: "სნექი",      price: 14.9,  isVeg: false,  img: "https://loremflickr.com/cache/resized/65535_48651300601_76c4f4d78b_b_600_400_nofilter.jpg" },
  { id: 13, name: "ფალაფელი",           cat: "სნექი",      price: 11.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/65535_54281808957_da429e731f_c_600_400_nofilter.jpg" },

  { id: 14, name: "კოკა-კოლა",           cat: "სასმელი",    price: 4.5,   isVeg: true,   img: "https://loremflickr.com/cache/resized/4569_37764483955_4db7c25015_z_600_400_nofilter.jpg" },
  { id: 15, name: "ფანტა",               cat: "სასმელი",    price: 4.5,   isVeg: true,   img: "https://loremflickr.com/cache/resized/3896_15121956287_bd5e1107b0_z_600_400_nofilter.jpg" },

  { id: 16, name: "შოკოლადის ტორტი",    cat: "დესერტი",    price: 9.9,   isVeg: true,   img: "https://www.oogio.net/wp-content/uploads/2018/11/American_chocolate_cake6-s.jpg" },
  { id: 17, name: "ვანილის ნაყინი",      cat: "დესერტი",    price: 7.9,   isVeg: true,   img: "https://th.bing.com/th/id/R.2a2bdbb5834af9cc3ab14f8ce2d055d6?rik=MYrrt%2baf6zR1Qg&pid=ImgRaw&r=0" },

  { id: 18, name: "ტომატოს სუპი",        cat: "სუპი",       price: 10.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/65535_48053061977_e212554dcd_z_600_400_nofilter.jpg" },
  { id: 19, name: "ხორცის სუპი",         cat: "სუპი",       price: 13.9,  isVeg: false,  img: "https://loremflickr.com/cache/resized/65535_54429139917_35236fd50a_z_600_400_nofilter.jpg" },

  { id: 20, name: "ვეგეტარიანული პასტა", cat: "პასტა",      price: 16.9,  isVeg: true,   img: "https://loremflickr.com/cache/resized/65535_54234394033_aafb1e43c1_z_600_400_nofilter.jpg" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = "ყველა";
let currentVegFilter = "ყველა";

// ==================== ფილტრები ====================
function renderCategoryFilters() {
  const cats = ["ყველა", ...new Set(menu.map(i => i.cat))];
  let html = '';
  cats.forEach(cat => {
    html += `<button data-category="${cat}" class="category-btn ${currentCategory === cat ? 'active' : ''}">${cat}</button>`;
  });
  document.getElementById('category-filters').innerHTML = html;
  addCategoryListeners();
}

function renderVegFilters() {
  const options = [
    {key: "ყველა", label: "ყველა"},
    {key: "veg", label: "ვეგეტარიანული 🌱"},
    {key: "nonveg", label: "არა ვეგეტარიანული"}
  ];
  let html = '';
  options.forEach(opt => {
    html += `<button data-veg="${opt.key}" class="veg-btn ${currentVegFilter === opt.key ? 'active' : ''}">${opt.label}</button>`;
  });
  document.getElementById('veg-filters').innerHTML = html;
  addVegListeners();
}

// ==================== პროდუქტები ====================
function renderProducts() {
  let filtered = menu;
  if (currentCategory !== "ყველა") filtered = filtered.filter(i => i.cat === currentCategory);
  if (currentVegFilter === "veg") filtered = filtered.filter(i => i.isVeg);
  if (currentVegFilter === "nonveg") filtered = filtered.filter(i => !i.isVeg);

  let html = '';
  filtered.forEach(item => {
    html += `
      <div class="product-card">
        <img src="${item.img}" alt="${item.name}">
        <div class="product-info">
          <div class="flex justify-center items-center gap-2">
            <h3>${item.name}</h3>
            ${item.isVeg ? '<span class="veg-leaf text-3xl">🌱</span>' : ''}
          </div>
          <p class="price">${item.price} ₾</p>
          <button data-id="${item.id}" class="add-btn">კალათაში დამატება</button>
        </div>
      </div>`;
  });
  document.getElementById('products').innerHTML = html;
  addProductListeners();
}

function addCategoryListeners() {
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      renderCategoryFilters();
      renderProducts();
    });
  });
}

function addVegListeners() {
  document.querySelectorAll('.veg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentVegFilter = btn.dataset.veg;
      renderVegFilters();
      renderProducts();
    });
  });
}

function addProductListeners() {
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

// ==================== კალათა ====================
function addToCart(id) {
  const item = menu.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty = (existing.qty || 1) + 1;
  else cart.push({ ...item, qty: 1 });

  saveCart();
  updateCartCount();
  alert(`${item.name} დაემატა კალათაში ✓`);
}

function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + (i.qty || 1), 0);
  document.getElementById('cart-count').textContent = count;
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.toggle('open');
  if (drawer.classList.contains('open')) renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  let html = '';
  let total = 0;

  cart.forEach((item, index) => {
    const qty = item.qty || 1;
    const subtotal = item.price * qty;
    total += subtotal;

    html += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="flex-1">
          <div class="flex justify-between">
            <h4>${item.name}</h4>
            <button data-index="${index}" class="remove-btn">✕</button>
          </div>
          <p class="price">${item.price} ₾</p>
          <div class="flex items-center gap-4 mt-3">
            <button data-index="${index}" class="qty-btn minus">-</button>
            <span class="qty">${qty}</span>
            <button data-index="${index}" class="qty-btn plus">+</button>
          </div>
        </div>
        <div class="font-bold">${subtotal.toFixed(1)} ₾</div>
      </div>`;
  });

  container.innerHTML = html || `<p class="text-center text-gray-500 py-10">კალათა ცარიელია</p>`;
  document.getElementById('cart-total').textContent = total.toFixed(1) + ' ₾';
  addCartListeners();
}

function addCartListeners() {
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.splice(parseInt(btn.dataset.index), 1);
      saveCart();
      renderCart();
      updateCartCount();
    });
  });
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      const delta = btn.classList.contains('minus') ? -1 : 1;
      changeQty(index, delta);
    });
  });
}

function changeQty(index, delta) {
  cart[index].qty = (cart[index].qty || 1) + delta;
  if (cart[index].qty < 1) cart.splice(index, 1);
  saveCart();
  renderCart();
  updateCartCount();
}

function clearCart() {
  if (confirm('ნამდვილად გინდა კალათის გასუფთავება?')) {
    cart = [];
    saveCart();
    renderCart();
    updateCartCount();
  }
}

function checkout() {
  if (cart.length === 0) return alert('კალათა ცარიელია!');
  alert('🎉 შეკვეთა წარმატებით გაიგზავნა! გმადლობთ!');
  cart = [];
  saveCart();
  toggleCart();
  updateCartCount();
}

// ==================== გაშვება ====================
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryFilters();
  renderVegFilters();
  renderProducts();
  updateCartCount();

  document.getElementById('cart-icon').addEventListener('click', toggleCart);
  document.getElementById('close-cart').addEventListener('click', toggleCart);
  document.getElementById('hero-btn').addEventListener('click', () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('checkout-btn').addEventListener('click', checkout);
  document.getElementById('clear-cart-btn').addEventListener('click', clearCart);
});