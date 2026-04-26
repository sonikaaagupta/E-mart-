
// ── SCROLL REVEAL ──
const revealAll = () => {
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) el.classList.add('visible');
  });
};
window.addEventListener('scroll', revealAll, {passive:true});
window.addEventListener('load', revealAll);

// ── NAVBAR SCROLL ──
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
}, {passive:true});

// ── BACK TO TOP ──
document.getElementById('backTop').onclick = () => window.scrollTo({top:0,behavior:'smooth'});

// ── MEGA MENU ──
const megaTrigger = document.getElementById('megaTrigger');
const megaMenu = document.getElementById('megaMenu');
let megaTimeout;
megaTrigger.addEventListener('mouseenter', () => { clearTimeout(megaTimeout); megaMenu.classList.add('show'); });
megaTrigger.parentElement.addEventListener('mouseleave', () => { megaTimeout = setTimeout(() => megaMenu.classList.remove('show'), 200); });
megaMenu.addEventListener('mouseenter', () => clearTimeout(megaTimeout));
megaMenu.addEventListener('mouseleave', () => megaMenu.classList.remove('show'));

// ── HERO CAROUSEL ──
let heroIdx = 0;
const slides = document.querySelectorAll('[data-slide]');
const dots = document.querySelectorAll('.h-dot');
let heroTimer;

function goHero(n) {
  slides[heroIdx].style.display = 'none';
  dots[heroIdx].classList.remove('active');
  dots[heroIdx].style.width = '8px';
  heroIdx = (n + slides.length) % slides.length;
  slides[heroIdx].style.display = 'flex';
  dots[heroIdx].classList.add('active');
  dots[heroIdx].style.width = '32px';
}
document.getElementById('heroNext').onclick = () => { clearInterval(heroTimer); goHero(heroIdx+1); startHero(); };
document.getElementById('heroPrev').onclick = () => { clearInterval(heroTimer); goHero(heroIdx-1); startHero(); };
dots.forEach(d => d.addEventListener('click', () => { clearInterval(heroTimer); goHero(+d.dataset.i); startHero(); }));
function startHero() { heroTimer = setInterval(() => goHero(heroIdx+1), 5000); }
startHero();

// ── CART ──
let cart = [
  {name:'Sony WH-1000XM6', price:'₹29,990', qty:1, img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop'},
  {name:'Samsung Galaxy S25', price:'₹79,999', qty:1, img:'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&h=120&fit=crop'},
];

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartBackdrop').classList.add('open');
  renderCart();
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartBackdrop').classList.remove('open');
}
document.getElementById('cartToggle').onclick = openCart;
document.getElementById('cartClose').onclick = closeCart;
document.getElementById('cartBackdrop').onclick = closeCart;

function addToCart(name, price, img) {
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty++;
  else cart.push({name, price, qty:1, img});
  document.getElementById('cartCount').textContent = cart.reduce((s,i) => s+i.qty, 0);
  showToast(`<b>${name}</b> added to cart!`, 'success');
  renderCart();
}

function renderCart() {
  const body = document.getElementById('cartBody');
  if (cart.length === 0) { body.innerHTML = '<div style="text-align:center;padding:40px;color:var(--mid);">Your cart is empty</div>'; return; }
  body.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"/></div>
      <div style="flex:1;min-width:0;">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}</div>
        <div class="cart-qty">
          <button onclick="changeQty(${i},-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${i},1)">+</button>
        </div>
      </div>
      <div style="cursor:pointer;color:var(--mid);font-size:14px;padding:4px;" onclick="removeItem(${i})"><i class="fas fa-trash-alt"></i></div>
    </div>
  `).join('');
  document.getElementById('cartItemCountLabel').textContent = `${cart.reduce((s,i)=>s+i.qty,0)} items`;
  document.getElementById('cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function changeQty(i, d) {
  cart[i].qty = Math.max(1, cart[i].qty + d);
  renderCart();
}
function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}
renderCart();

// ── TOAST ──
function showToast(msg, type='success') {
  const wrap = document.getElementById('toastWrap');
  const t = document.createElement('div');
  t.className = 'toast-item';
  t.innerHTML = `<div class="toast-icon ${type}">${type==='success'?'✓':'ℹ'}</div><div>${msg}</div>`;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(30px)'; t.style.transition='.3s'; setTimeout(()=>t.remove(),300); }, 3000);
}

// ── COUNTDOWN ──
function startCountdown() {
  let total = 8*3600 + 24*60;
  const tick = () => {
    const h = String(Math.floor(total/3600)).padStart(2,'0');
    const m = String(Math.floor((total%3600)/60)).padStart(2,'0');
    const s = String(total%60).padStart(2,'0');
    document.getElementById('cdH').textContent = h;
    document.getElementById('cdM').textContent = m;
    document.getElementById('cdS').textContent = s;
    if (total-- <= 0) total = 8*3600 + 24*60;
  };
  tick();
  setInterval(tick, 1000);
}
startCountdown();

// ── NAV TABS FILTER ──
document.querySelectorAll('[data-filter]').forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('[data-filter]').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── NEWSLETTER ──
document.querySelector('.btn-sub').addEventListener('click', function() {
  const input = this.previousElementSibling;
  if (input.value.includes('@')) {
    showToast('🎉 You\'re subscribed! Check your inbox.', 'success');
    input.value = '';
  } else {
    showToast('Please enter a valid email address', 'info');
  }
});

// ── WISHLIST TOGGLE ──
document.querySelectorAll('.pa-btn').forEach(btn => {
  if (btn.querySelector('.fa-heart')) {
    btn.addEventListener('click', function() {
      const icon = this.querySelector('i');
      icon.classList.toggle('fas');
      icon.classList.toggle('far');
      this.style.background = icon.classList.contains('fas') ? '#e84118' : '';
      this.style.borderColor = icon.classList.contains('fas') ? '#e84118' : '';
      this.style.color = icon.classList.contains('fas') ? '#fff' : '';
    });
  }
});

// ── BRAND HOVER ──
// already handled by CSS

