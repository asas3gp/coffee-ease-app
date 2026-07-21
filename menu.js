function setupCheckoutButton() {
    const btnCheckout = document.getElementById('btn-go-to-checkout');
    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            // Pastikan kamu punya file checkout.html
            window.location.href = "checkout.html";
        });
    }
}

// Gabungkan semua logika di menu.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Logika Nama & Jarak Store
    const selectedStore = localStorage.getItem('selected_store');
    const selectedDist = localStorage.getItem('selected_store_dist');
    const storeDisplay = document.getElementById('store-name-display');
    const distDisplay = document.getElementById('store-distance-display');

    if (selectedStore && storeDisplay) storeDisplay.innerText = selectedStore;
    if (selectedDist && distDisplay) distDisplay.innerText = selectedDist;

    // 2. Render Menu dulu
    renderMenu(); 
    
    // 3. Baru update floating bar
    updateFloatingBar();
});

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    // Asumsi list_menu.js berisi variabel menuData
    grid.innerHTML = menuData.map(item => `
        <div onclick="window.location.href='detail_menu.html?item=${encodeURIComponent(item.nama)}'" 
            class="cursor-pointer bg-white rounded-[24px] overflow-hidden shadow-sm border border-outline-variant/10 group active:scale-95 transition-transform duration-200">
            <div class="relative aspect-square">
                <img src="${item.img}" class="w-full h-full object-cover" />
                ${item.isBestSeller ? '<div class="absolute top-2 right-2 px-2 py-1 bg-surface-container-highest/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-primary uppercase">Best Seller</div>' : ''}
            </div>
            <div class="p-md">
                <h3 class="font-headline-md text-[18px] text-primary truncate">${item.nama}</h3>
                <p class="font-label-sm text-on-surface-variant mb-md">${item.desc}</p>
                <div class="flex justify-between items-center">
                    <span class="font-bold text-primary-container">Rp ${item.harga.toLocaleString('id-ID')}</span>
                    <button class="add-btn w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-container transition-colors">
                        <span class="material-symbols-outlined">add</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // PASANG EVENT LISTENER DI SINI (Setelah elemen dibuat)
    document.querySelectorAll('.add-btn').forEach(tombol => {
        tombol.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const card = tombol.closest('.cursor-pointer');
            const namaKopi = card.querySelector('h3').textContent.trim();
            const hargaTeks = card.querySelector('.text-primary-container').textContent.trim();
            const hargaKopi = parseInt(hargaTeks.replace(/[^0-9]/g, ''));
            
            let cart = JSON.parse(localStorage.getItem('active_cart')) || [];
            const idx = cart.findIndex(i => i.nama === namaKopi);
            if (idx > -1) cart[idx].qty += 1;
            else cart.push({ nama: namaKopi, harga: hargaKopi, qty: 1 });
            
            localStorage.setItem('active_cart', JSON.stringify(cart));
            updateFloatingBar();
            alert(`${namaKopi} berhasil ditambahkan!`);
        });
    });
}

function updateFloatingBar() {
    const floatingBar = document.getElementById('floating-checkout-bar');
    const textItem = document.getElementById('checkout-qty-text');
    const textHarga = document.getElementById('checkout-price-text');
    const cart = JSON.parse(localStorage.getItem('active_cart')) || [];

    if (cart.length === 0) {
        floatingBar.style.display = 'none';
    } else {
        floatingBar.style.display = 'block';
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalHarga = cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
        textItem.innerText = `${totalQty} Item Terpilih`;
        textHarga.innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
    }
}