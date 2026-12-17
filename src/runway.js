const ASSET_BASE = 'https://reel-ref-try-the-look.vercel.app/assets/';
const BAG_STORAGE_KEY = 'runway-styling-bag-v3';
const ALLOWED_SHOP_HOST = 'nike-makknzjs.myshopify.com';

const CATALOG_DATA = {
  source: 'https://nike-makknzjs.myshopify.com/pages/runway',
  looks: [
    {
      name: 'The City Edit',
      description: 'A charcoal knit and easy denim.',
      image: `${ASSET_BASE}original-look-1.webp`,
      products: ['tatum-5-orbit-copy', 'tshirt', 'sweatshirt'],
    },
    {
      name: 'Gallery Opening',
      description: 'A clean white tee and relaxed denim.',
      image: `${ASSET_BASE}original-look-5.webp`,
      products: ['tatum-5-orbit', 'hoodie-black', 'tshirt'],
    },
    {
      name: 'Gallery Opening',
      description: 'Olive knitwear. A grounded palette.',
      image: `${ASSET_BASE}original-look-4.webp`,
      products: ['sweatshirt-plus', 'tatum-5-orbit', 'tshirt'],
    },
    {
      name: 'Studio Day',
      description: 'Black, white and laid-back denim.',
      image: `${ASSET_BASE}original-look-6.webp`,
      products: ['hoodie-black', 'tatum-5-orbit-copy', 'tshirt'],
    },
    {
      name: 'Studio Day',
      description: 'Burgundy layers. A tailored perspective.',
      image: `${ASSET_BASE}original-look-3.webp`,
      products: ['sweatshirt', 'tatum-5-orbit', 'tshirt'],
    },
    {
      name: 'Studio Day',
      description: 'A grey crew and your favourite denim.',
      image: `${ASSET_BASE}original-look-2.webp`,
      products: ['hoodie', 'air-jordan-12-retro-copy', 'tshirt'],
    },
  ],
  items: [
    {
      id: 'tatum-5-orbit-copy',
      name: 'Air Jordan 12 Retro',
      type: 'From the original lookbook',
      price: 149.0,
      image: `${ASSET_BASE}source-tatum-5-orbit-copy.webp`,
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      variants: [
        { id: 57015167025457, a: true, o: ['40'] },
        { id: 57015167058225, a: true, o: ['41'] },
        { id: 57015167090993, a: true, o: ['42'] },
        { id: 57015167123761, a: true, o: ['43'] },
        { id: 57015167156529, a: true, o: ['44'] },
        { id: 57015167189297, a: true, o: ['45'] },
        { id: 57015167222065, a: true, o: ['46'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy',
    },
    {
      id: 'tshirt',
      name: 'Tshirt',
      type: 'From the original lookbook',
      price: 199.0,
      image: `${ASSET_BASE}source-tshirt.webp`,
      sizes: ['S', 'L', 'M', 'XL'],
      variants: [
        { id: 56835911582001, a: true, o: ['S'] },
        { id: 56835911614769, a: true, o: ['L'] },
        { id: 56835911647537, a: true, o: ['M'] },
        { id: 56835911680305, a: true, o: ['XL'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
    },
    {
      id: 'sweatshirt',
      name: 'Sweatshirt',
      type: 'From the original lookbook',
      price: 199.0,
      image: `${ASSET_BASE}source-sweatshirt.webp`,
      sizes: ['S', 'L', 'M', 'XL'],
      variants: [
        { id: 56835806396721, a: true, o: ['S'] },
        { id: 56835806429489, a: true, o: ['L'] },
        { id: 56835806462257, a: true, o: ['M'] },
        { id: 56835806495025, a: true, o: ['XL'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
    },
    {
      id: 'tatum-5-orbit',
      name: 'Tatum 5 Orbit',
      type: 'From the original lookbook',
      price: 149.0,
      image: `${ASSET_BASE}source-tatum-5-orbit.webp`,
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      variants: [
        { id: 57015166730545, a: true, o: ['40'] },
        { id: 57015166763313, a: true, o: ['41'] },
        { id: 57015166796081, a: true, o: ['42'] },
        { id: 57015166828849, a: true, o: ['43'] },
        { id: 57015166861617, a: true, o: ['44'] },
        { id: 57015166894385, a: true, o: ['45'] },
        { id: 57015166927153, a: true, o: ['46'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit',
    },
    {
      id: 'hoodie-black',
      name: 'Hoodie Black',
      type: 'From the original lookbook',
      price: 199.0,
      image: `${ASSET_BASE}source-hoodie-black.webp`,
      sizes: ['S', 'L', 'M', 'XL'],
      variants: [
        { id: 56836251681073, a: true, o: ['S'] },
        { id: 56836251713841, a: true, o: ['L'] },
        { id: 56836251746609, a: true, o: ['M'] },
        { id: 56836251779377, a: true, o: ['XL'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
    },
    {
      id: 'sweatshirt-plus',
      name: 'Sweatshirt Plus',
      type: 'From the original lookbook',
      price: 199.0,
      image: `${ASSET_BASE}source-sweatshirt-plus.webp`,
      sizes: ['S', 'L', 'M', 'XL'],
      variants: [
        { id: 56836143743281, a: true, o: ['S'] },
        { id: 56836143776049, a: true, o: ['L'] },
        { id: 56836143808817, a: true, o: ['M'] },
        { id: 56836143841585, a: true, o: ['XL'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus',
    },
    {
      id: 'hoodie',
      name: 'Hoodie',
      type: 'From the original lookbook',
      price: 199.0,
      image: `${ASSET_BASE}source-hoodie.webp`,
      sizes: ['S', 'L', 'M', 'XL'],
      variants: [
        { id: 56836002185521, a: true, o: ['S'] },
        { id: 56836002218289, a: true, o: ['L'] },
        { id: 56836002251057, a: true, o: ['M'] },
        { id: 56836002283825, a: true, o: ['XL'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/hoodie',
    },
    {
      id: 'air-jordan-12-retro-copy',
      name: 'Luka 5',
      type: 'From the original lookbook',
      price: 149.0,
      image: `${ASSET_BASE}source-air-jordan-12-retro-copy.webp`,
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      variants: [
        { id: 57015176364337, a: true, o: ['40'] },
        { id: 57015176397105, a: true, o: ['41'] },
        { id: 57015176429873, a: true, o: ['42'] },
        { id: 57015176462641, a: true, o: ['43'] },
        { id: 57015176495409, a: true, o: ['44'] },
        { id: 57015176528177, a: true, o: ['45'] },
        { id: 57015176560945, a: true, o: ['46'] },
      ],
      url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy',
    },
  ],
};

const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function validateCatalog(data) {
  if (!data || !Array.isArray(data.items)) {
    throw new Error('The product list could not load.');
  }
  const map = new Map();
  for (const item of data.items) {
    if (
      !item ||
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.price !== 'number' ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Array.isArray(item.variants)
    ) {
      throw new Error('The product list is unavailable.');
    }
    for (const v of item.variants) {
      if (
        !v ||
        !Number.isSafeInteger(v.id) ||
        typeof v.a !== 'boolean' ||
        !Array.isArray(v.o) ||
        v.o.some((o) => typeof o !== 'string')
      ) {
        throw new Error('The product list is unavailable.');
      }
      map.set(v.id, { item, variant: v });
    }
  }
  return map;
}

const variantIndex = validateCatalog(CATALOG_DATA);

function loadBag() {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out = [];
    for (const entry of parsed) {
      if (
        entry &&
        Number.isSafeInteger(entry.id) &&
        Number.isSafeInteger(entry.quantity) &&
        entry.quantity >= 1 &&
        entry.quantity <= 20 &&
        variantIndex.has(entry.id)
      ) {
        out.push({ id: entry.id, quantity: entry.quantity });
        if (out.length >= 50) break;
      }
    }
    return out;
  } catch {
    return [];
  }
}

let bagEntries = loadBag();
let toastTimer = 0;

function saveBag() {
  try {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagEntries));
  } catch {
    // ignore storage errors
  }
}

function updateCartCounters() {
  const count = bagEntries.reduce((sum, e) => sum + e.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(count);
  });
}

function showToast(message) {
  const el = document.getElementById('bag-status');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-on');
  }, 2500);
}

function computeBagTotals() {
  let subtotal = 0;
  const productPool = new Map();
  for (const entry of bagEntries) {
    const hit = variantIndex.get(entry.id);
    if (!hit) continue;
    subtotal += hit.item.price * entry.quantity;
    productPool.set(hit.item.id, (productPool.get(hit.item.id) || 0) + entry.quantity);
  }

  let discount = 0;
  let matched = true;
  while (matched) {
    matched = false;
    for (const look of CATALOG_DATA.looks) {
      if (look.products.every((pid) => (productPool.get(pid) || 0) >= 1)) {
        let lookSum = 0;
        for (const pid of look.products) {
          productPool.set(pid, productPool.get(pid) - 1);
          const item = CATALOG_DATA.items.find((it) => it.id === pid);
          if (item) lookSum += item.price;
        }
        discount += Math.round(lookSum * 0.1 * 100) / 100;
        matched = true;
        break;
      }
    }
  }

  const total = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
  return { subtotal, discount, total };
}

function luhnCheck(digits) {
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48;
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function validExpiry(mmYy) {
  const m = /^(\d{2})\/(\d{2})$/.exec(mmYy);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth() + 1;
  return year > curYear || (year === curYear && month >= curMonth);
}

function generateOrderRef() {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint8Array(3);
    crypto.getRandomValues(buf);
    const hex = Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    return `RVX-${hex}`;
  }
  return `RVX-${String(Math.floor(100000 + Math.random() * 900000))}`;
}

function setBagView(viewName) {
  const dialog = document.getElementById('bag-dialog');
  if (!dialog) return;
  dialog.querySelectorAll('[data-bag-view]').forEach((el) => {
    el.hidden = el.getAttribute('data-bag-view') !== viewName;
  });
  const titleEl = document.getElementById('bag-heading-title');
  if (titleEl) {
    if (viewName === 'checkout') titleEl.textContent = 'Ryvex checkout';
    else if (viewName === 'success') titleEl.textContent = 'Order confirmed';
    else titleEl.textContent = 'Your Ryvex bag';
  }
}

function renderBag() {
  const itemsEl = document.getElementById('bag-items');
  const summaryEl = document.getElementById('bag-summary');
  const subtotalEl = document.getElementById('bag-subtotal');
  const discountRow = document.getElementById('bag-discount-row');
  const discountEl = document.getElementById('bag-discount');
  const totalEl = document.getElementById('bag-total');
  const exportBtn = document.getElementById('export-bag');
  const checkoutBtn = document.getElementById('proceed-checkout');
  if (!itemsEl || !totalEl || !exportBtn) return;

  itemsEl.innerHTML = '';
  if (bagEntries.length === 0) {
    const p = document.createElement('p');
    p.className = 'bag-note';
    p.textContent = 'Your Ryvex bag is empty. Choose a size beside a piece to add it.';
    itemsEl.appendChild(p);
    if (summaryEl) summaryEl.hidden = true;
    totalEl.textContent = '';
    exportBtn.disabled = true;
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  for (let i = 0; i < bagEntries.length; i++) {
    const entry = bagEntries[i];
    const hit = variantIndex.get(entry.id);
    if (!hit) continue;
    const { item, variant } = hit;
    const parsedUrl = new URL(item.url);
    if (parsedUrl.hostname !== ALLOWED_SHOP_HOST) {
      throw new Error('The product list is unavailable.');
    }

    const row = document.createElement('div');
    row.className = 'bag-row';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.name;
    img.width = 60;
    img.height = 80;

    const info = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = item.name;
    const meta = document.createElement('p');
    meta.textContent = `Size ${variant.o[0] || ''} · Quantity ${entry.quantity} · ${moneyFmt.format(item.price)}`;
    const link = document.createElement('a');
    link.href = parsedUrl.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View original piece ↗';
    info.append(title, meta, link);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      bagEntries = bagEntries.filter((e) => e.id !== entry.id);
      saveBag();
      updateCartCounters();
      renderBag();
    });

    row.append(img, info, removeBtn);
    itemsEl.appendChild(row);
  }

  const { subtotal, discount, total } = computeBagTotals();
  if (summaryEl) summaryEl.hidden = false;
  if (subtotalEl) subtotalEl.textContent = moneyFmt.format(subtotal);
  if (discountRow && discountEl) {
    discountRow.hidden = discount <= 0;
    discountEl.textContent = `-${moneyFmt.format(discount)}`;
  }
  totalEl.textContent = `Total ${moneyFmt.format(total)}`;
  exportBtn.disabled = false;
  if (checkoutBtn) {
    checkoutBtn.disabled = false;
    checkoutBtn.textContent = `Proceed to payment — ${moneyFmt.format(total)}`;
  }
}

function bagAdd(items) {
  for (const req of items) {
    const hit = variantIndex.get(req.id);
    if (!hit || !hit.variant.a) {
      throw new Error('Please choose an available size.');
    }
  }
  for (const req of items) {
    const qty = Math.min(20, Math.max(1, req.quantity || 1));
    const existing = bagEntries.find((e) => e.id === req.id);
    if (existing) {
      existing.quantity = Math.min(20, existing.quantity + qty);
    } else if (bagEntries.length < 50) {
      bagEntries.push({ id: req.id, quantity: qty });
    }
  }
  saveBag();
  updateCartCounters();
  const dialog = document.getElementById('bag-dialog');
  if (dialog && dialog.open) {
    renderBag();
  }
  showToast(items.length === 1 ? 'Piece added to your Ryvex bag' : 'Look added to your Ryvex bag');
}

function initBagUI() {
  updateCartCounters();
  const dialog = document.getElementById('bag-dialog');
  const openBtn = document.getElementById('open-bag');
  const closeBtn = document.getElementById('close-bag');
  const exportBtn = document.getElementById('export-bag');
  const proceedBtn = document.getElementById('proceed-checkout');
  const backBtn = document.getElementById('back-to-bag');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutError = document.getElementById('checkout-error');
  const checkoutAmountLabel = document.getElementById('checkout-amount-label');
  const payNowBtn = document.getElementById('pay-now-btn');
  const downloadReceiptBtn = document.getElementById('download-receipt');
  const continueBtn = document.getElementById('continue-shopping');

  let activePayMethod = 'card';
  let lastReceipt = null;

  const setPayMethod = (method) => {
    activePayMethod = method;
    if (!dialog) return;
    dialog.querySelectorAll('[data-pay-method]').forEach((tab) => {
      const active = tab.getAttribute('data-pay-method') === method;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    dialog.querySelectorAll('[data-pay-panel]').forEach((panel) => {
      panel.hidden = panel.getAttribute('data-pay-panel') !== method;
    });
    if (checkoutError) checkoutError.textContent = '';
  };

  if (openBtn && dialog) {
    openBtn.addEventListener('click', () => {
      setBagView('bag');
      renderBag();
      dialog.showModal();
    });
  }
  if (closeBtn && dialog) {
    closeBtn.addEventListener('click', () => dialog.close());
  }
  if (dialog) {
    dialog.addEventListener('click', (e) => {
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      ) {
        dialog.close();
      }
    });
  }

  if (proceedBtn) {
    proceedBtn.addEventListener('click', () => {
      if (bagEntries.length === 0) return;
      const { total } = computeBagTotals();
      if (checkoutAmountLabel) checkoutAmountLabel.textContent = moneyFmt.format(total);
      if (payNowBtn) {
        payNowBtn.disabled = false;
        payNowBtn.textContent = `Pay ${moneyFmt.format(total)}`;
      }
      if (checkoutError) checkoutError.textContent = '';
      setPayMethod(activePayMethod);
      setBagView('checkout');
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      setBagView('bag');
      renderBag();
    });
  }

  if (dialog) {
    dialog.querySelectorAll('[data-pay-method]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const method = tab.getAttribute('data-pay-method') || 'card';
        setPayMethod(method);
      });
    });
  }

  if (checkoutForm) {
    const cardNumInput = checkoutForm.querySelector('input[name="cardNumber"]');
    const expiryInput = checkoutForm.querySelector('input[name="cardExpiry"]');
    const cvcInput = checkoutForm.querySelector('input[name="cardCvc"]');

    if (cardNumInput) {
      cardNumInput.addEventListener('input', () => {
        const digits = cardNumInput.value.replace(/\D/g, '').slice(0, 16);
        cardNumInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      });
    }
    if (expiryInput) {
      expiryInput.addEventListener('input', () => {
        const digits = expiryInput.value.replace(/\D/g, '').slice(0, 4);
        expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
      });
    }
    if (cvcInput) {
      cvcInput.addEventListener('input', () => {
        cvcInput.value = cvcInput.value.replace(/\D/g, '').slice(0, 4);
      });
    }

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (bagEntries.length === 0) return;

      const fd = new FormData(checkoutForm);
      const fullName = String(fd.get('fullName') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const address = String(fd.get('address') || '').trim();
      const city = String(fd.get('city') || '').trim();
      const postal = String(fd.get('postal') || '').trim();

      if (!fullName || !email || !address || !city || !postal) {
        if (checkoutError) checkoutError.textContent = 'Please fill in all shipping fields.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (checkoutError) checkoutError.textContent = 'Please enter a valid email address.';
        return;
      }

      let methodLabel = 'Apple Pay';
      if (activePayMethod === 'card') {
        const cardName = String(fd.get('cardName') || '').trim();
        const cardDigits = String(fd.get('cardNumber') || '').replace(/\D/g, '');
        const cardExpiry = String(fd.get('cardExpiry') || '').trim();
        const cardCvc = String(fd.get('cardCvc') || '').replace(/\D/g, '');
        if (!cardName) {
          if (checkoutError) checkoutError.textContent = 'Please enter the name on your card.';
          return;
        }
        if (cardDigits.length < 13 || cardDigits.length > 19 || !luhnCheck(cardDigits)) {
          if (checkoutError) checkoutError.textContent = 'Please enter a valid card number.';
          return;
        }
        if (!validExpiry(cardExpiry)) {
          if (checkoutError) checkoutError.textContent = 'Please enter a valid future expiry (MM/YY).';
          return;
        }
        if (cardCvc.length < 3 || cardCvc.length > 4) {
          if (checkoutError) checkoutError.textContent = 'Please enter a valid 3- or 4-digit CVC.';
          return;
        }
        methodLabel = `Card ending in ${cardDigits.slice(-4)}`;
      } else if (activePayMethod === 'upi') {
        const upiId = String(fd.get('upiId') || '').trim();
        if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(upiId)) {
          if (checkoutError) checkoutError.textContent = 'Please enter a valid UPI ID (e.g. name@bank).';
          return;
        }
        methodLabel = `UPI (${upiId})`;
      }

      if (checkoutError) checkoutError.textContent = '';
      if (payNowBtn) {
        payNowBtn.disabled = true;
        payNowBtn.textContent = 'Processing payment…';
      }

      const { subtotal, discount, total } = computeBagTotals();
      const snapshotItems = [];
      for (const entry of bagEntries) {
        const hit = variantIndex.get(entry.id);
        if (!hit) continue;
        snapshotItems.push({
          name: hit.item.name,
          size: hit.variant.o[0] || '',
          quantity: entry.quantity,
          lineTotal: hit.item.price * entry.quantity,
        });
      }

      const orderRef = generateOrderRef();
      const orderDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });

      // Clear sensitive card inputs immediately without persisting them anywhere
      if (cardNumInput) cardNumInput.value = '';
      if (expiryInput) expiryInput.value = '';
      if (cvcInput) cvcInput.value = '';

      window.setTimeout(() => {
        lastReceipt = {
          orderRef,
          orderDate,
          fullName,
          email,
          address: `${address}, ${city} ${postal}`,
          methodLabel,
          items: snapshotItems,
          subtotal,
          discount,
          total,
        };

        const refEl = document.getElementById('order-ref');
        const metaEl = document.getElementById('order-meta');
        const linesEl = document.getElementById('order-lines');
        const paidEl = document.getElementById('order-paid');

        if (refEl) refEl.textContent = `Order ${orderRef} · ${orderDate}`;
        if (metaEl) {
          metaEl.textContent = `Confirmation sent to ${email}. Shipping to ${fullName}, ${address}, ${city} ${postal}. Paid via ${methodLabel}.`;
        }
        if (linesEl) {
          linesEl.innerHTML = '';
          for (const line of snapshotItems) {
            const row = document.createElement('div');
            row.className = 'order-line';
            const left = document.createElement('span');
            left.textContent = `${line.name} (${line.size}) × ${line.quantity}`;
            const right = document.createElement('span');
            right.textContent = moneyFmt.format(line.lineTotal);
            row.append(left, right);
            linesEl.appendChild(row);
          }
          if (discount > 0) {
            const discRow = document.createElement('div');
            discRow.className = 'order-line';
            const left = document.createElement('span');
            left.textContent = 'Complete look bundle (10% off)';
            const right = document.createElement('span');
            right.textContent = `-${moneyFmt.format(discount)}`;
            discRow.append(left, right);
            linesEl.appendChild(discRow);
          }
        }
        if (paidEl) paidEl.textContent = `Paid ${moneyFmt.format(total)}`;

        bagEntries = [];
        saveBag();
        updateCartCounters();
        document.querySelectorAll('.rw__look-panel.is-complete').forEach((p) => p.classList.remove('is-complete'));
        document.querySelectorAll('.rw__item.is-added').forEach((card) => {
          card.classList.remove('is-added');
          const addBtn = card.querySelector('[data-rw-add]');
          if (addBtn) {
            addBtn.setAttribute('aria-expanded', 'false');
            addBtn.setAttribute('aria-label', `Add to bag: ${card.dataset.title || ''}`);
          }
        });

        setBagView('success');
        showToast(`Order ${orderRef} confirmed`);
      }, 650);
    });
  }

  if (downloadReceiptBtn) {
    downloadReceiptBtn.addEventListener('click', () => {
      if (!lastReceipt) return;
      const lines = [
        `RYVEX RUNWAY — ORDER RECEIPT (${lastReceipt.orderRef})`,
        `Date: ${lastReceipt.orderDate}`,
        `Customer: ${lastReceipt.fullName} <${lastReceipt.email}>`,
        `Ship to: ${lastReceipt.address}`,
        `Payment: ${lastReceipt.methodLabel}`,
        '',
        ...lastReceipt.items.map(
          (it) => `${it.name} · Size ${it.size} · Qty ${it.quantity} · ${moneyFmt.format(it.lineTotal)}`,
        ),
        '',
        `Subtotal: ${moneyFmt.format(lastReceipt.subtotal)}`,
        ...(lastReceipt.discount > 0 ? [`Bundle Discount (10%): -${moneyFmt.format(lastReceipt.discount)}`] : []),
        `Shipping: Complimentary`,
        `Total Paid: ${moneyFmt.format(lastReceipt.total)}`,
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${lastReceipt.orderRef.toLowerCase()}-receipt.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (continueBtn && dialog) {
    continueBtn.addEventListener('click', () => {
      dialog.close();
      setBagView('bag');
      renderBag();
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      if (bagEntries.length === 0) return;
      const parts = [
        'RYVEX RUNWAY — STYLING SHORTLIST',
        'Complete your order anytime inside your Ryvex bag.',
        '',
      ];
      for (const entry of bagEntries) {
        const hit = variantIndex.get(entry.id);
        if (!hit) continue;
        const { item, variant } = hit;
        parts.push(`${item.name} · Size ${variant.o[0] || ''} · Quantity ${entry.quantity}\n${item.url}`);
      }
      const blob = new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ryvex-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
}

function decodeModelImage(img) {
  if (!img) return;
  const done = () => img.classList.add('is-decoded');
  if (typeof img.decode === 'function') {
    img
      .decode()
      .then(done)
      .catch(() => {
        if (img.naturalWidth > 0) done();
      });
  }
  img.addEventListener('load', () => {
    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(done)
        .catch(() => {
          if (img.naturalWidth > 0) done();
        });
    } else {
      done();
    }
  }, { once: true });
}

class RunwaySection extends HTMLElement {
  connectedCallback() {
    this._disposed = false;
    this._mqMobile = window.matchMedia('(max-width: 749px)');
    this._mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    this._mqHoverCursor = window.matchMedia('(hover: hover) and (pointer: fine)');

    this._stage = this.querySelector('[data-rw-stage]');
    this._actorsEl = this.querySelector('[data-rw-actors]');
    this._heroesEl = this.querySelector('[data-rw-heroes]');
    this._heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
    this._ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
    this._panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
    this._live = this.querySelector('[data-rw-live]');
    this._piecesEl = this.querySelector('[data-rw-pieces]');
    this._autoBtn = this.querySelector('[data-rw-auto]');
    this._panelEl = this.querySelector('.rw__panel');
    this._lb = this.querySelector('[data-rw-lb]');
    this._lbStage = this.querySelector('[data-rw-lb-stage]');
    this._lbKicker = this.querySelector('[data-rw-lb-kicker]');
    this._lbName = this.querySelector('[data-rw-lb-name]');
    this._cursor = this.querySelector('[data-rw-cursor]');

    this._n = this._heroes.length; // 6
    this._N = this._n * Math.ceil(8 / this._n); // 12
    this._K = 95;
    this._C = 2 * Math.sqrt(this._K);

    this._index = 0;
    this._target = 0;
    this._still = false;
    this._dragging = false;
    this._visible = true;
    this._playing = false;
    this._engaged = false;
    this._panelHover = false;
    this._zoomed = false;
    this._suppressClickUntil = 0;
    this._wheelAcc = 0;
    this._wheelLockUntil = 0;
    this._autoTimer = 0;
    this._lbTimer = 0;
    this._raf = 0;
    this._lastTime = 0;
    this._resizeTimer = 0;

    this._latchedW = null;
    this._latchedH = window.innerHeight;
    this._W = 0;
    this._H = 0;
    this._fs = 1.08;
    this._isMobile = this._mqMobile.matches;
    this._mode = this._getMode();

    this._reducedMotion = this._mqReduce.matches;
    const startOffset = this._reducedMotion ? 0 : 1.15;
    this._cur = -startOffset;
    this._vel = 0;

    // Clone bodies 0..5 -> 6..11
    const originals = Array.from(this._actorsEl.querySelectorAll('[data-rw-model]'));
    for (let i = 0; i < originals.length; i++) {
      const clone = originals[i].cloneNode(true);
      clone.setAttribute('data-rw-clone', '');
      clone.setAttribute('aria-hidden', 'true');
      const img = clone.querySelector('img[data-model-image]');
      if (img) img.setAttribute('loading', 'lazy');
      const hit = clone.querySelector('[data-rw-go]');
      if (hit) hit.tabIndex = -1;
      this._actorsEl.appendChild(clone);
    }

    const allBodies = Array.from(this._actorsEl.querySelectorAll('[data-rw-model]'));
    this._bodies = allBodies.map((el, a) => {
      const goal = this._wrapN(a - this._target);
      return {
        el,
        hit: el.querySelector('[data-rw-go]'),
        index: Number(el.dataset.index || a % this._n),
        a,
        x: goal + startOffset,
        g: goal,
        v: 0,
        from: goal,
        goal,
        trip: false,
        w: 0,
        lastBlur: null,
      };
    });

    // Decode all model images
    this.querySelectorAll('img[data-model-image]').forEach((img) => decodeModelImage(img));

    // Feet detection for each hero
    this._detectAllFeet();

    // Initialize pickers
    this._variantsMap = new WeakMap();
    this.querySelectorAll('[data-rw-card]').forEach((card) => {
      const picker = card.querySelector('[data-rw-picker]');
      if (picker) {
        picker._rwCard = card;
        const jsonEl = picker.querySelector('[data-rw-variants]');
        if (jsonEl) {
          try {
            this._variantsMap.set(card, JSON.parse(jsonEl.textContent || '[]'));
          } catch {
            this._variantsMap.set(card, []);
          }
        }
        this._syncCardPicker(card, true);
      }
    });

    // Intro reveal
    this.classList.add('rw--js');
    this._measure();
    this._setIndex(0, true);

    if (startOffset === 0) {
      this._setStill(true);
    } else {
      this._setStill(false);
    }
    this._renderAll(1 / 60);
    this._kick();

    if (this._reducedMotion) {
      this.classList.add('is-revealed');
    } else {
      this._revealObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                if (!this._disposed) this.classList.add('is-revealed');
              });
            });
            this._revealObs.disconnect();
          }
        },
        { threshold: 0, rootMargin: '0px 0px -22% 0px' },
      );
      this._revealObs.observe(this);
    }

    // Visibility observer for render loop & autoplay
    this._visObs = new IntersectionObserver(
      (entries) => {
        const vis = entries.some((e) => e.isIntersecting);
        this._visible = vis;
        if (vis) {
          this._kick();
          if (this._playing) this._restartAutoBar();
        }
      },
      { threshold: 0 },
    );
    this._visObs.observe(this);

    // ResizeObserver on stage
    this._stageObs = new ResizeObserver(() => {
      this._measure();
      this._renderAll(1 / 60);
    });
    this._stageObs.observe(this._stage);

    // Custom cursor
    this._initCursor();

    // Events
    this._bindEvents();

    // Autoplay
    const isDesignMode = typeof window.Shopify !== 'undefined' && window.Shopify && window.Shopify.designMode;
    if (isDesignMode) this.classList.add('rw--design');
    if (this.dataset.autoplay === 'true' && !this._reducedMotion && !isDesignMode) {
      this._play(true);
    }
  }

  disconnectedCallback() {
    this._disposed = true;
    cancelAnimationFrame(this._raf);
    cancelAnimationFrame(this._cursorRaf);
    clearTimeout(this._autoTimer);
    clearTimeout(this._lbTimer);
    clearTimeout(this._resizeTimer);
    if (this._revealObs) this._revealObs.disconnect();
    if (this._visObs) this._visObs.disconnect();
    if (this._stageObs) this._stageObs.disconnect();
    window.removeEventListener('resize', this._onWinResize);
    document.removeEventListener('visibilitychange', this._onDocVis);
    this._dockAllPickers();
    if (this._sheetHost) {
      this._sheetHost.remove();
      this._sheetHost = null;
    }
  }

  _wrapN(v) {
    return ((v % this._N) + this._N) % this._N;
  }

  _getMode() {
    return this._isMobile ? this.dataset.mstyle || 'classic' : this.dataset.style || 'ring';
  }

  _detectAllFeet() {
    this._heroes.forEach((hero, idx) => {
      const probe = hero.dataset.probe;
      if (!probe) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (this._disposed || !img.naturalWidth || !img.naturalHeight) return;
        try {
          const w = 48;
          const h = Math.max(1, Math.round((img.naturalHeight * w) / img.naturalWidth));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let lastRow = h - 1;
          let found = false;
          for (let y = h - 1; y >= 0; y--) {
            for (let x = 0; x < w; x++) {
              if (data[(y * w + x) * 4 + 3] > 40) {
                lastRow = y;
                found = true;
                break;
              }
            }
            if (found) break;
          }
          if (!found) return;
          const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
          const val = foot.toFixed(4);
          hero.style.setProperty('--rw-foot', val);
          this._bodies.forEach((b) => {
            if (b.index === idx) b.el.style.setProperty('--rw-foot', val);
          });
        } catch {
          // ignore CORS tainted canvas
        }
      };
      img.src = probe;
    });
  }

  _measure() {
    const wasMobile = this._isMobile;
    this._isMobile = this._mqMobile.matches;
    this._mode = this._getMode();

    if (this._isMobile) {
      if (
        this._latchedW === null ||
        window.innerWidth !== this._latchedW ||
        Math.abs(window.innerHeight - this._latchedH) >= 160
      ) {
        this._latchedW = window.innerWidth;
        this._latchedH = window.innerHeight;
      }
      const mvh = clamp(parseFloat(this.dataset.mheightVh || '109'), 50, 120);
      const frameH = Math.round((this._latchedH * mvh) / 100);
      this.style.setProperty('--rw-frame-h', `${frameH}px`);
    } else {
      let headerH = 0;
      document
        .querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar')
        .forEach((el) => {
          if (el.contains(this)) return;
          const r = el.getBoundingClientRect();
          if (r.height > 0 && getComputedStyle(el).display !== 'none') {
            headerH += r.height;
          }
        });
      const frameH = Math.max(380, Math.round(window.innerHeight - headerH));
      this.style.setProperty('--rw-frame-h', `${frameH}px`);
      if (wasMobile && !this._isMobile) {
        this._dockAllPickers();
      }
    }

    const rect = this._stage.getBoundingClientRect();
    this._W = rect.width;
    this._H = rect.height;

    this._fs = this._mode === 'ring' ? 1.08 : 1;
    this._stage.style.setProperty('--rw-fs', String(this._fs));

    const modelH =
      this._mode === 'ring'
        ? Math.max(200, Math.round((this._H - 34 - 18) / 1.08))
        : Math.max(200, Math.round(this._H - (this._isMobile ? 24 : 36) - 18));
    this._stage.style.setProperty('--rw-model-h', `${modelH}px`);

    let hx = 0.5 * this._W;
    let hy = 34;
    if (this._mode === 'classic') {
      hx = (this._isMobile ? 0.3 : 0.4) * this._W;
      hy = this._isMobile ? 22 : 36;
    }
    this._stage.style.setProperty('--rw-hx', `${hx.toFixed(1)}px`);
    this._stage.style.setProperty('--rw-hy', `${hy}px`);
    const axPct = this._W > 0 ? (hx / this._W) * 100 : 40;
    this.style.setProperty('--rw-ax', `${axPct.toFixed(2)}%`);

    for (const s of this._bodies) {
      s.w = s.el.offsetWidth || modelH * 0.5625;
    }
  }

  _setStill(val) {
    if (this._still === val) return;
    this._still = val;
    this.classList.toggle('rw--still', val);
  }

  _kick() {
    if (this._disposed || this._raf || !this._visible || document.hidden) return;
    this._lastTime = 0;
    this._raf = requestAnimationFrame((ts) => this._tickLoop(ts));
  }

  _tickLoop(ts) {
    this._raf = 0;
    if (this._disposed || !this._visible || document.hidden) return;

    const dt = this._lastTime ? Math.min(0.034, (ts - this._lastTime) / 1000) : 1 / 60;
    this._lastTime = ts;

    let moving = false;

    if (this._mode === 'ring') {
      if (this._dragging) {
        this._cur = this._target;
        this._vel = 0;
        this._setStill(false);
        moving = true;
      } else if (this._reducedMotion) {
        this._cur = this._target;
        this._vel = 0;
        this._setStill(true);
      } else {
        const h = dt / 3;
        for (let step = 0; step < 3; step++) {
          const acc = -this._K * (this._cur - this._target) - this._C * this._vel;
          this._vel += acc * h;
          this._cur += this._vel * h;
        }
        if (Math.abs(this._cur - this._target) <= 0.0005 && Math.abs(this._vel) <= 0.0005) {
          this._cur = this._target;
          this._vel = 0;
          this._setStill(true);
        } else {
          this._setStill(false);
          moving = true;
        }
      }
      this._renderRing();
    } else {
      moving = this._stepAndRenderClassic(dt);
      if (this._dragging || moving) {
        this._setStill(false);
        moving = true;
      } else {
        this._setStill(true);
      }
      if (!moving) this._renderClassic();
    }

    if (moving) {
      this._raf = requestAnimationFrame((nextTs) => this._tickLoop(nextTs));
    }
  }

  _renderAll(dt) {
    if (this._mode === 'ring') {
      this._renderRing();
    } else {
      this._stepAndRenderClassic(dt);
    }
  }

  _put(s, x, bottom, scale, op, blur, z) {
    const W = this._W;
    if (x + (s.w * scale) / 2 < -4 || x - (s.w * scale) / 2 > W + 4) {
      op = 0;
    }
    s.el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
    s.el.style.opacity = op.toFixed(3);
    s.el.style.zIndex = String(z);
    s.el.style.visibility = op < 0.01 ? 'hidden' : '';
    s.el.style.pointerEvents = op < 0.5 ? 'none' : 'auto';
    if (this.dataset.blur === 'true') {
      const b = blur <= 0.05 ? 0 : Math.round(blur * 10) / 10;
      if (b !== s.lastBlur) {
        s.lastBlur = b;
        s.el.style.filter = b > 0 ? `blur(${b}px)` : '';
      }
    }
  }

  _renderRing() {
    const W = this._W;
    const H = this._H;
    if (W <= 0 || H <= 0) return;

    const cx = 0.5 * W;
    const R = (this._isMobile ? 0.72 : 0.62) * W;
    const P = (this._isMobile ? 1.9 : 1.65) * W;
    const floor = H - 34;
    const horizon = 0.36 * H;
    const step = (2 * Math.PI) / this._N;

    for (const s of this._bodies) {
      let phi = ((s.a - this._cur) * step) % (2 * Math.PI);
      if (phi <= -Math.PI) phi += 2 * Math.PI;
      if (phi > Math.PI) phi -= 2 * Math.PI;

      const zDepth = R * (1 - Math.cos(phi));
      const persp = P / (P + zDepth);
      const sl = Math.abs(phi) / step;
      const scale = persp * (1 + (this._fs - 1) * clamp(1 - sl, 0, 1));
      const x = cx + R * Math.sin(phi) * persp;
      const feet = horizon + (floor - horizon) * persp;
      const bottom = H - feet;
      const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      let op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
      if (this._still && sl < 0.02) op = 0;
      const z = Math.round(scale * 1000);

      this._put(s, x, bottom, scale, op, blur, z);
    }
  }

  _stepAndRenderClassic(dt) {
    let anyMoving = false;
    for (const s of this._bodies) {
      const newGoal = this._wrapN(s.a - this._target);
      if (Math.abs(newGoal - s.goal) > this._N / 2) {
        s.trip = true;
        s.from = s.x;
      }
      s.goal = newGoal;

      if (this._reducedMotion) {
        s.g = s.goal;
        s.x = s.goal;
        s.v = 0;
        s.trip = false;
      } else {
        const tau = this._dragging
          ? 0.016
          : s.trip
            ? 0.1
            : 0.03 + 0.04 * Math.min(s.goal, 4);
        s.g += (s.goal - s.g) * (1 - Math.exp(-dt / tau));
        const h = dt / 3;
        for (let step = 0; step < 3; step++) {
          const acc = -this._K * (s.x - s.g) - this._C * s.v;
          s.v += acc * h;
          s.x += s.v * h;
        }
        if (s.trip && Math.abs(s.x - s.goal) < 0.02) {
          s.trip = false;
        }
        if (!s.trip && Math.abs(s.x - s.goal) <= 0.0006 && Math.abs(s.v) <= 0.0006) {
          s.x = s.goal;
          s.g = s.goal;
          s.v = 0;
        } else {
          anyMoving = true;
        }
      }
    }
    this._renderClassic();
    return anyMoving;
  }

  _renderClassic() {
    const W = this._W;
    const H = this._H;
    if (W <= 0 || H <= 0) return;

    const ax = this._isMobile ? 0.3 : 0.4;
    const ay = this._isMobile ? 22 : 36;
    const sx = this._isMobile ? 0.32 : 0.125;
    const sy = this._isMobile ? 22 : 58;
    const sr = 0.76;
    const ex = this._isMobile ? 0.55 : 0.38;
    const d = this._isMobile ? 4 : 5;

    for (const s of this._bodies) {
      let k = s.x;
      let e = -1;

      if (s.trip) {
        const span = Math.abs(s.goal - s.from);
        const u = span > 1e-4 ? clamp(Math.abs(s.x - s.from) / span, 0, 1) : 1;
        if (s.goal > s.from) {
          if (u < 0.5) e = 2 * u * 1.4;
          else k = s.goal + 2 * (1 - u);
        } else {
          if (u < 0.5) k = s.from + 2 * u;
          else e = 2 * (1 - u) * 1.4;
        }
      } else if (k < 0) {
        e = Math.min(-k, 1.4);
      }

      if (e >= 0) {
        const x = W * (ax - ex * e);
        const bottom = ay - 22 * e;
        const scale = 1 + 0.14 * e;
        const op = Math.max(0, 1 - 1.05 * e);
        const blur = 4 * Math.min(e, 1);
        this._put(s, x, bottom, scale, op, blur, 1100);
      } else {
        const x = W * (ax + sx * k);
        const bottom = ay + sy * k;
        const scale = Math.pow(sr, k);
        let op = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
        const blur = Math.min(0.9 * k, 3.2);
        const z = 1000 - Math.round(10 * k);
        if (this._still && Math.abs(k) < 0.02) op = 0;
        this._put(s, x, bottom, scale, op, blur, z);
      }
    }
  }

  _getUnit() {
    if (this._mode === 'ring') {
      return Math.max(this._isMobile ? 90 : 120, 0.3 * this._W);
    }
    return this._isMobile
      ? Math.max(90, this._W * 0.32 * 1.6)
      : Math.max(120, this._W * 0.125 * 1.6);
  }

  _setIndex(i, silent = false) {
    const prev = this._index;
    const nextIdx = ((i % this._n) + this._n) % this._n;
    this._index = nextIdx;
    this._kick();

    // Update accessibility on queue bodies
    const refT = Math.round(this._target);
    for (const s of this._bodies) {
      let accessible = false;
      if (this._mode === 'ring') {
        let k = ((s.a - refT) % this._N + this._N) % this._N;
        if (k > this._N / 2) k -= this._N;
        accessible = k !== 0 && Math.abs(k) <= 2;
      } else {
        const k = this._wrapN(s.a - refT);
        accessible = k !== 0 && k <= 3;
      }
      if (accessible) {
        s.el.setAttribute('aria-hidden', 'false');
        if (s.hit) s.hit.tabIndex = 0;
      } else {
        s.el.setAttribute('aria-hidden', 'true');
        if (s.hit) s.hit.tabIndex = -1;
      }
    }

    this.style.setProperty('--rw-progress', ((nextIdx + 1) / this._n).toFixed(3));

    if (silent) return;

    this._closePopup();
    if (this._isMobile) {
      this._dockAllPickers();
    }

    this._heroes.forEach((h, idx) => {
      h.classList.remove('was');
      if (idx === prev && idx !== nextIdx) h.classList.add('was');
      const on = idx === nextIdx;
      h.classList.toggle('is-on', on);
      h.setAttribute('aria-hidden', on ? 'false' : 'true');
      const zoom = h.querySelector('[data-rw-zoom]');
      if (zoom) zoom.tabIndex = on ? 0 : -1;
    });

    if (!this._reducedMotion) {
      this._stage.classList.remove('is-sweep');
      void this._stage.offsetWidth;
      this._stage.classList.add('is-sweep');
    }

    const activeHero = this._heroes[nextIdx];
    if (this._live && activeHero) {
      this._live.textContent = activeHero.dataset.label || '';
    }

    this._ticks.forEach((t, idx) => {
      t.setAttribute('aria-current', idx === nextIdx ? 'true' : 'false');
      t.classList.toggle('is-past', idx < nextIdx);
    });

    this._panels.forEach((p, idx) => {
      const active = idx === nextIdx;
      p.hidden = !active;
      p.classList.remove('is-in');
    });
    const activePanel = this._panels[nextIdx];
    if (activePanel) {
      void activePanel.offsetHeight;
      activePanel.classList.add('is-in');
      const tpl = activePanel.querySelector('[data-rw-pieces-text]');
      if (this._piecesEl && tpl) {
        this._piecesEl.textContent = tpl.textContent || '';
        this._piecesEl.classList.remove('is-swap');
        void this._piecesEl.offsetWidth;
        this._piecesEl.classList.add('is-swap');
      }
    }

    this._clearHot();
    if (this._playing) this._restartAutoBar();
  }

  _moveTo(T) {
    this._target = T;
    this._setStill(false);
    this._setIndex(T);
    this._kick();
  }

  _next() {
    this._moveTo(Math.round(this._target) + 1);
  }

  _prev() {
    this._moveTo(Math.round(this._target) - 1);
  }

  _go(i) {
    let d = ((i - this._index) % this._n + this._n) % this._n;
    if (d > this._n / 2) d -= this._n;
    this._moveTo(Math.round(this._target) + d);
  }

  _play(val) {
    this._playing = val;
    this.classList.toggle('is-playing', val);
    if (this._autoBtn) {
      this._autoBtn.classList.toggle('is-playing', val);
      this._autoBtn.setAttribute('aria-pressed', val ? 'true' : 'false');
    }
    clearTimeout(this._autoTimer);
    if (val) {
      this._restartAutoBar();
    } else {
      this._ticks.forEach((t) => t.classList.remove('is-run'));
    }
  }

  _restartAutoBar() {
    clearTimeout(this._autoTimer);
    this._ticks.forEach((t) => t.classList.remove('is-run'));
    const curTick = this._ticks[this._index];
    if (curTick) {
      void curTick.offsetWidth;
      curTick.classList.add('is-run');
    }
    const speed = Math.max(1000, parseInt(this.dataset.speed || '5000', 10) || 5000);
    this._autoTimer = window.setTimeout(() => {
      if (this._disposed || !this._playing) return;
      if (
        this._visible &&
        !this._dragging &&
        !document.hidden &&
        !this._panelHover &&
        !this._zoomed &&
        !this._engaged
      ) {
        this._next();
      } else {
        this._restartAutoBar();
      }
    }, speed);
  }

  _engage() {
    if (this._engaged) return;
    this._engaged = true;
    if (this._playing) this._play(false);
  }

  _clearHot() {
    this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
  }

  _hot(n, scroll = false) {
    this._clearHot();
    const nStr = String(n);
    const pinContainer = this._zoomed ? this._lbStage : this._heroes[this._index];
    const pin = pinContainer ? pinContainer.querySelector(`[data-rw-pin="${nStr}"]`) : null;
    if (pin) pin.classList.add('is-hot');

    const panel = this._panels[this._index];
    const card = panel ? panel.querySelector(`[data-rw-card="${nStr}"]`) : null;
    if (!card) return;
    card.classList.add('is-hot');

    if (scroll) {
      this._revealCard(card);
    }
  }

  _revealCard(card) {
    const list = card.closest('.rw__items');
    const behavior = this._reducedMotion ? 'auto' : 'smooth';
    if (list) {
      if (list.scrollWidth > list.clientWidth + 2) {
        const targetLeft = list.scrollLeft + (card.getBoundingClientRect().left - list.getBoundingClientRect().left) - 20;
        list.scrollTo({ left: Math.max(0, targetLeft), behavior });
        return;
      }
      if (list.scrollHeight > list.clientHeight + 2) {
        const top = card.offsetTop - list.offsetTop - 12;
        list.scrollTo({ top: Math.max(0, top), behavior });
        return;
      }
    }
    const r = card.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight - 140) {
      window.scrollBy({ top: r.top - 0.3 * window.innerHeight, behavior });
    }
  }

  _openPopup() {
    if (this._zoomed || !this._lb || !this._lbStage) return;
    this._engage();
    this._clearHot();
    clearTimeout(this._lbTimer);

    const hero = this._heroes[this._index];
    if (!hero) return;

    this._lbStage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'rw__lb-model';

    const shadow = hero.querySelector('.rw__shadow');
    const figure = hero.querySelector('.rw__figure');
    if (shadow) wrap.appendChild(shadow.cloneNode(true));
    if (figure) {
      const figClone = figure.cloneNode(true);
      const zoomBtn = figClone.querySelector('[data-rw-zoom]');
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll('[data-rw-pin]').forEach((pin) => {
        pin.tabIndex = 0;
      });
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.setAttribute('loading', 'eager');
        decodeModelImage(img);
      });
      const srcArt = figure.querySelector('.rw__art');
      const dstArt = figClone.querySelector('.rw__art');
      const foot = hero.style.getPropertyValue('--rw-foot') || (srcArt ? srcArt.style.getPropertyValue('--rw-foot') : '');
      if (foot && dstArt) dstArt.style.setProperty('--rw-foot', foot);
      wrap.appendChild(figClone);
    }

    this._lbStage.appendChild(wrap);

    const stageRect = this._lbStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(stageRect.height, stageRect.width / 0.5625));
    wrap.style.setProperty('--rw-model-h', `${Math.round(h)}px`);
    const sizesVal = `${Math.round(h * 0.5625)}px`;
    wrap.querySelectorAll('img[data-model-image]').forEach((img) => {
      img.setAttribute('sizes', sizesVal);
    });

    if (this._lbKicker) {
      const word = this._lb.dataset.word || 'Look';
      this._lbKicker.textContent = `${word} ${String(this._index + 1).padStart(2, '0')}`;
    }
    if (this._lbName) {
      this._lbName.textContent = hero.dataset.name || '';
    }

    const a = figure ? figure.getBoundingClientRect() : null;
    const bFig = wrap.querySelector('.rw__figure');
    const b = bFig ? bFig.getBoundingClientRect() : null;

    this._zoomed = true;
    this.classList.add('rw--zoom');
    this._lb.setAttribute('aria-hidden', 'false');

    if (!this._reducedMotion && a && b && a.height > 0 && b.height > 0) {
      wrap.style.transition = 'none';
      wrap.style.transform = `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
      void wrap.offsetHeight;
      wrap.style.transition = '';
      wrap.style.transform = '';
    }

    const closeBtn = this._lb.querySelector('[data-rw-zoom-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  _closePopup() {
    if (!this._zoomed || !this._lb || !this._lbStage) return;
    this._zoomed = false;
    this._clearHot();
    clearTimeout(this._lbTimer);

    const hero = this._heroes[this._index];
    const wrap = this._lbStage.querySelector('.rw__lb-model');
    if (!this._reducedMotion && hero && wrap) {
      const aFig = hero.querySelector('.rw__figure');
      const bFig = wrap.querySelector('.rw__figure');
      if (aFig && bFig) {
        const a = aFig.getBoundingClientRect();
        const b = bFig.getBoundingClientRect();
        if (a.height > 0 && b.height > 0) {
          wrap.style.transform = `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
        }
      }
    }

    const hadFocus = this._lb.contains(document.activeElement);
    this.classList.remove('rw--zoom');
    this._lb.setAttribute('aria-hidden', 'true');
    if (hadFocus && this._stage) {
      this._stage.focus({ preventScroll: true });
    }

    this._lbTimer = window.setTimeout(() => {
      if (this._lbStage) this._lbStage.innerHTML = '';
    }, this._reducedMotion ? 0 : 950);
  }

  _syncCardPicker(card, isInitial = false) {
    const picker = card.querySelector('[data-rw-picker]') || (this._sheetHost && this._sheetHost.querySelector('[data-rw-picker]'));
    if (!picker || picker._rwCard !== card) return;
    const variants = this._variantsMap.get(card) || [];
    const radios = Array.from(picker.querySelectorAll('input[data-rw-option]'));
    const checked = radios.find((r) => r.checked) || radios[0];
    const selectedVal = checked ? checked.value : '';

    for (const r of radios) {
      const pill = r.closest('.rw__pill');
      if (!pill) continue;
      const avail = variants.some((v) => v.a && v.o[0] === r.value);
      pill.classList.toggle('is-unavailable', !avail);
    }

    const match = variants.find((v) => v.o[0] === selectedVal);
    const confirmBtn = picker.querySelector('[data-rw-confirm]');
    const confirmLabel = picker.querySelector('[data-rw-confirm-label]');
    if (match && match.a) {
      card.dataset.selected = String(match.id);
      if (confirmBtn) confirmBtn.disabled = false;
      if (confirmLabel) confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
    } else {
      card.dataset.selected = '';
      if (confirmBtn) confirmBtn.disabled = true;
      if (confirmLabel) confirmLabel.textContent = this.dataset.msgSoldout || 'Sold out';
    }

    if (!isInitial) {
      card.dataset.touched = '1';
    }
  }

  _ensureSheetHost() {
    if (this._sheetHost) return this._sheetHost;
    const host = document.createElement('div');
    host.className = 'rw-sheet-host';

    const scrim = document.createElement('button');
    scrim.type = 'button';
    scrim.className = 'rw__pick-scrim';
    scrim.setAttribute('data-rw-pick-close', '');
    scrim.tabIndex = -1;
    scrim.setAttribute('aria-hidden', 'true');
    host.appendChild(scrim);

    host.addEventListener('click', (e) => this._handleClick(e));
    host.addEventListener('change', (e) => this._handleOptionChange(e));
    host.addEventListener('keydown', (e) => this._handleKeydown(e));

    document.body.appendChild(host);
    this._sheetHost = host;
    return host;
  }

  _syncSheetTokens(host) {
    const cs = getComputedStyle(this);
    const props = [
      '--rw-panel',
      '--rw-text',
      '--rw-muted',
      '--rw-line',
      '--rw-accent',
      '--rw-on-accent',
      '--rw-btn-bg',
      '--rw-btn-fg',
      '--rw-btn-radius',
      '--rw-pill-radius',
      '--rw-bar-r',
      '--rw-thumb-radius',
      '--rw-pt-size',
      '--rw-price',
      '--rw-opt',
      '--rw-ease',
      '--rw-ease-sheet',
      '--rw-ease-spring',
    ];
    for (const p of props) {
      host.style.setProperty(p, cs.getPropertyValue(p));
    }
    host.style.fontFamily = cs.fontFamily;
    host.style.color = cs.color;
  }

  _dockAllPickers(returnFocus = false) {
    const openCards = Array.from(this.querySelectorAll('.rw__item.is-picking'));
    for (const c of openCards) {
      this._closePicker(c, returnFocus);
    }
  }

  _openPicker(card) {
    if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    const picker = card.querySelector('[data-rw-picker]');
    if (!picker) return;

    if (this._isMobile) {
      this._dockAllPickers(false);
      const host = this._ensureSheetHost();
      this._syncSheetTokens(host);
      host.appendChild(picker);
      picker.hidden = false;
      void host.offsetHeight;
      host.classList.add('is-open');
      this.classList.add('rw--picking');
    } else {
      picker.hidden = false;
      this._revealCard(card);
    }

    card.classList.add('is-picking');
    const addBtn = card.querySelector('[data-rw-add]');
    if (addBtn) addBtn.setAttribute('aria-expanded', 'true');

    const checked = picker.querySelector('input[data-rw-option]:checked') || picker.querySelector('input[data-rw-option]');
    if (checked) checked.focus({ preventScroll: true });
  }

  _closePicker(card, returnFocus = false) {
    const picker =
      card.querySelector('[data-rw-picker]') ||
      (this._sheetHost ? Array.from(this._sheetHost.querySelectorAll('[data-rw-picker]')).find((p) => p._rwCard === card) : null);

    card.classList.remove('is-picking');
    const addBtn = card.querySelector('[data-rw-add]');
    if (addBtn && !card.classList.contains('is-added')) {
      addBtn.setAttribute('aria-expanded', 'false');
    }

    if (picker) {
      picker.hidden = true;
      if (picker.parentElement !== card) {
        card.appendChild(picker);
      }
    }

    if (this._sheetHost) {
      this._sheetHost.classList.remove('is-open');
    }
    this.classList.remove('rw--picking');

    if (returnFocus && addBtn) {
      addBtn.focus({ preventScroll: true });
    }
  }

  _togglePicker(card) {
    if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    if (card.classList.contains('is-picking')) {
      this._closePicker(card, false);
    } else {
      this._openPicker(card);
    }
  }

  _checkPanelComplete(panel) {
    if (!panel) return;
    const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
    if (cards.length >= 2 && cards.every((c) => c.classList.contains('is-added'))) {
      panel.classList.add('is-complete');
      const msg = panel.querySelector('[data-rw-msg]');
      if (msg) msg.textContent = '';
    }
  }

  _markCardAdded(card) {
    card.classList.remove('is-loading');
    card.classList.add('is-added');
    this._closePicker(card, false);
    const addBtn = card.querySelector('[data-rw-add]');
    if (addBtn) {
      if (addBtn.dataset.addedLabel) {
        addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel);
      }
      addBtn.removeAttribute('aria-expanded');
    }
  }

  _confirmCard(picker) {
    const card = picker._rwCard || picker.closest('[data-rw-card]');
    if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    this._syncCardPicker(card, false);
    card.dataset.touched = '1';

    const variantId = Number(card.dataset.selected);
    const panel = card.closest('[data-rw-panel]');
    const msgEl = panel ? panel.querySelector('[data-rw-msg]') : null;
    if (msgEl) msgEl.textContent = '';

    card.classList.add('is-loading');
    try {
      bagAdd([{ id: variantId, quantity: 1 }]);
      this._markCardAdded(card);
      if (this._isMobile && !this._reducedMotion && typeof navigator.vibrate === 'function') {
        navigator.vibrate(12);
      }
      this._checkPanelComplete(panel);
    } catch {
      card.classList.remove('is-loading');
      if (msgEl) msgEl.textContent = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
    }
  }

  _addFullLook(cta) {
    const panel = cta.closest('[data-rw-panel]');
    if (!panel || panel.classList.contains('is-complete') || cta.classList.contains('is-loading')) return;

    const msgEl = panel.querySelector('[data-rw-msg]');
    if (msgEl) msgEl.textContent = '';

    const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
    const ready = [];
    const pending = [];

    for (const card of cards) {
      if (card.classList.contains('is-added')) continue;
      const confirmBtn = card.querySelector('[data-rw-confirm]');
      const soldOut = confirmBtn && confirmBtn.disabled && !card.dataset.selected;
      if (soldOut) continue;

      if (card.dataset.variantId || (card.dataset.touched === '1' && card.dataset.selected)) {
        ready.push(card);
      } else {
        pending.push(card);
      }
    }

    if (ready.length > 0) {
      cta.classList.add('is-loading');
      ready.forEach((c) => c.classList.add('is-loading'));
      try {
        bagAdd(
          ready.map((c) => ({
            id: Number(c.dataset.selected || c.dataset.variantId),
            quantity: 1,
          })),
        );
        ready.forEach((c) => this._markCardAdded(c));
        if (this._isMobile && !this._reducedMotion && typeof navigator.vibrate === 'function') {
          navigator.vibrate(12);
        }
        this._checkPanelComplete(panel);
      } catch {
        ready.forEach((c) => c.classList.remove('is-loading'));
        if (msgEl) msgEl.textContent = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      } finally {
        cta.classList.remove('is-loading');
      }
    }

    if (pending.length > 0) {
      if (this._isMobile) {
        if (!pending[0].classList.contains('is-picking')) {
          this._openPicker(pending[0]);
        }
      } else {
        for (const c of pending) {
          if (!c.classList.contains('is-picking')) {
            this._openPicker(c);
          }
        }
      }
      this._revealCard(pending[0]);
      if (msgEl) {
        const tmpl = this.dataset.msgChoose || 'Pick a size for: [items]';
        const titles = pending.map((c) => c.dataset.title || '').join(', ');
        msgEl.textContent = tmpl.replace('[items]', titles);
      }
    }
  }

  _initCursor() {
    if (!this._cursor) return;
    if (!this._mqHoverCursor.matches) {
      this._cursor.remove();
      this._cursor = null;
      return;
    }

    this.classList.add('rw--cursor');
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let on = false;
    this._cursorRaf = 0;

    const step = () => {
      this._cursorRaf = 0;
      if (this._disposed || !on || !this._cursor) return;
      const factor = this._reducedMotion ? 1 : 0.18;
      x += (tx - x) * factor;
      y += (ty - y) * factor;
      this._cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (Math.hypot(tx - x, ty - y) >= 0.2) {
        this._cursorRaf = requestAnimationFrame(step);
      }
    };

    this._stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !this._cursor) return;
      const r = this._stage.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!on) {
        x = tx;
        y = ty;
        on = true;
        this._cursor.classList.add('is-on');
        this._cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      const target = e.target;
      const isView = !this._dragging && !!(target && target.closest && target.closest('.rw__hero.is-on .rw__zoom'));
      const isLink = !this._dragging && !isView && !!(target && target.closest && target.closest('.rw__pin, .rw__hit'));
      this._cursor.classList.toggle('is-view', isView);
      this._cursor.classList.toggle('is-link', isLink);
      if (!this._cursorRaf) {
        this._cursorRaf = requestAnimationFrame(step);
      }
    });

    this._stage.addEventListener('pointerleave', () => {
      if (!this._cursor) return;
      on = false;
      this._cursor.classList.remove('is-on', 'is-link', 'is-view');
    });
  }

  _handleClick(e) {
    if (performance.now() < this._suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    const t = e.target;
    if (!t || !t.closest) return;

    // Priority order from section 9.2:
    // 1. pick-close
    const pickClose = t.closest('[data-rw-pick-close]');
    if (pickClose) {
      const picker = pickClose.closest('[data-rw-picker]');
      const card = picker ? picker._rwCard || picker.closest('[data-rw-card]') : null;
      if (card) this._closePicker(card, true);
      return;
    }

    // 2. popup close button
    if (t.closest('[data-rw-zoom-close]')) {
      this._closePopup();
      return;
    }

    // 3. click on popup backdrop or popup stage (beside the model)
    if (this._zoomed && t.closest('[data-rw-lb]') && !t.closest('.rw__lb-model, .rw__lb-top')) {
      this._closePopup();
      return;
    }

    // 4. [data-rw-zoom] opens the popup
    if (t.closest('[data-rw-zoom]')) {
      this._openPopup();
      return;
    }

    // 5. next
    if (t.closest('[data-rw-next]')) {
      this._next();
      return;
    }

    // 6. prev
    if (t.closest('[data-rw-prev]')) {
      this._prev();
      return;
    }

    // 7. tick
    const tick = t.closest('[data-rw-tick]');
    if (tick) {
      this._go(Number(tick.dataset.rwTick));
      return;
    }

    // 8. autoplay toggle
    if (t.closest('[data-rw-auto]')) {
      if (!this._playing) {
        this._engaged = false;
        this._play(true);
      } else {
        this._play(false);
      }
      return;
    }

    // 9. pin
    const pin = t.closest('[data-rw-pin]');
    if (pin) {
      this._engage();
      this._hot(Number(pin.dataset.rwPin), true);
      return;
    }

    // 10. queue body [data-rw-go]
    const goEl = t.closest('[data-rw-go]');
    if (goEl) {
      const modelEl = goEl.closest('[data-rw-model]');
      const bodyObj = this._bodies.find((b) => b.el === modelEl);
      if (bodyObj) {
        const refT = Math.round(this._target);
        let k = ((bodyObj.a - refT) % this._N + this._N) % this._N;
        if (k > this._N / 2) k -= this._N;
        if (k !== 0 && Math.abs(k) < 6) {
          this._moveTo(refT + k);
        } else if (k === 0) {
          this._openPopup();
        }
      }
      return;
    }

    // 11. size confirm
    const confirmBtn = t.closest('[data-rw-confirm]');
    if (confirmBtn) {
      const picker = confirmBtn.closest('[data-rw-picker]');
      if (picker) this._confirmCard(picker);
      return;
    }

    // 12. plus button
    const addBtn = t.closest('[data-rw-add]');
    if (addBtn) {
      const card = addBtn.closest('[data-rw-card]');
      if (card) this._togglePicker(card);
      return;
    }

    // 13. add full look
    const allBtn = t.closest('[data-rw-all]');
    if (allBtn) {
      this._addFullLook(allBtn);
      return;
    }
  }

  _handleOptionChange(e) {
    const t = e.target;
    if (!t) return;
    if (t.matches && t.matches('input[data-rw-option]')) {
      const picker = t.closest('[data-rw-picker]');
      const card = picker ? picker._rwCard || picker.closest('[data-rw-card]') : null;
      if (card) {
        this._syncCardPicker(card, false);
      }
      this._engage();
    }
  }

  _handleKeydown(e) {
    if (e.key === 'Escape') {
      const openCard = this.querySelector('.rw__item.is-picking');
      if (this._isMobile && openCard) {
        e.preventDefault();
        this._closePicker(openCard, true);
        return;
      }
      if (this._zoomed) {
        e.preventDefault();
        this._closePopup();
        return;
      }
    }
    if (e.target === this._stage || (this._stage && this._stage.contains(e.target) && !e.target.closest('button, input, a'))) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this._next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this._prev();
      }
    }
  }

  _bindEvents() {
    // Capture click suppression after drag
    this.addEventListener(
      'click',
      (e) => {
        if (performance.now() < this._suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true,
    );

    this.addEventListener('click', (e) => this._handleClick(e));
    this.addEventListener('keydown', (e) => this._handleKeydown(e));

    // Engage on panel interaction
    if (this._panelEl) {
      this._panelEl.addEventListener('click', (e) => {
        if (e.target && e.target.closest('button, a, input, select, label')) {
          this._engage();
        }
      });
      this._panelEl.addEventListener('change', () => this._engage());
      this._panelEl.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') this._panelHover = true;
      });
      this._panelEl.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
          this._panelHover = false;
          if (this._playing) this._restartAutoBar();
        }
      });
      this._panelEl.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target && e.target.closest('[data-rw-card]');
        if (card) {
          this._hot(Number(card.dataset.rwCard), false);
        }
      });
      this._panelEl.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target && e.target.closest('[data-rw-card]');
        if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
          this._clearHot();
        }
      });
    }

    // Horizontal wheel navigation on stage
    this._stage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          const now = performance.now();
          if (now < this._wheelLockUntil) return;
          this._wheelAcc += e.deltaX;
          if (Math.abs(this._wheelAcc) > 45) {
            if (this._wheelAcc > 0) this._next();
            else this._prev();
            this._wheelAcc = 0;
            this._wheelLockUntil = now + 520;
          }
        }
      },
      { passive: false },
    );

    // Pointer drag / swipe on stage
    let activePtr = null;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let abandoned = false;
    let samples = [];

    const endDrag = (e, cancelled) => {
      if (activePtr === null || e.pointerId !== activePtr) return;
      const wasDragging = this._dragging;
      const dx = e.clientX - startX;
      activePtr = null;
      this._dragging = false;
      this.classList.remove('is-dragging');
      try {
        if (this._stage.hasPointerCapture(e.pointerId)) {
          this._stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }

      if (!wasDragging) return;
      this._suppressClickUntil = performance.now() + 60;

      if (cancelled) {
        this._moveTo(Math.round(startT));
        return;
      }

      let vx = 0;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = last.time - first.time;
        if (dt > 0) vx = (last.x - first.x) / dt;
      }

      const sign = -1;
      const from = Math.round(startT);
      const unit = this._getUnit();

      if (this._isMobile) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          const dir = dx > 0 ? 1 : -1;
          this._moveTo(from + sign * dir);
        } else {
          this._moveTo(from);
        }
      } else {
        let i = Math.round(this._target + (sign * vx * 160) / unit);
        if (i === from && Math.abs(vx) > 0.3) {
          i = from + (vx > 0 ? sign : -sign);
        }
        i = clamp(i, from - 2, from + 2);
        this._moveTo(i);
      }
    };

    this._stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this._zoomed) return;
      if (e.target && e.target.closest && e.target.closest('button')) {
        // allow drag to start if user drags across buttons, or let clicks pass if no drag
      }
      activePtr = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startT = this._target;
      abandoned = false;
      samples = [{ x: e.clientX, time: performance.now() }];
    });

    this._stage.addEventListener('pointermove', (e) => {
      if (activePtr === null || e.pointerId !== activePtr || abandoned) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        endDrag(e, false);
        return;
      }
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!this._dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
          abandoned = true;
          activePtr = null;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          this._dragging = true;
          this.classList.add('is-dragging');
          try {
            this._stage.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        } else {
          return;
        }
      }

      samples.push({ x: e.clientX, time: performance.now() });
      if (samples.length > 6) samples.shift();

      const unit = this._getUnit();
      this._target = startT - dx / unit;
      this._setStill(false);
      this._kick();
    });

    this._stage.addEventListener('pointerup', (e) => endDrag(e, false));
    this._stage.addEventListener('pointercancel', (e) => endDrag(e, true));

    // Window resize & document visibility
    this._onWinResize = () => {
      clearTimeout(this._resizeTimer);
      this._resizeTimer = window.setTimeout(() => {
        if (this._disposed) return;
        this._measure();
        this._renderAll(1 / 60);
      }, 120);
    };
    window.addEventListener('resize', this._onWinResize);

    this._onDocVis = () => {
      if (!document.hidden && this._visible) {
        this._kick();
        if (this._playing) this._restartAutoBar();
      }
    };
    document.addEventListener('visibilitychange', this._onDocVis);
  }
}

if (!customElements.get('runway-section')) {
  customElements.define('runway-section', RunwaySection);
}

initBagUI();
