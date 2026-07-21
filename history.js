let globalOrderHistory = [];
document.addEventListener('DOMContentLoaded', () => {
    const orderListSection = document.getElementById('order-list-section');
    const summaryCupsText = document.getElementById('summary-cups-count');
    const activeUser = localStorage.getItem('active_user_phone') || 'guest';
    const userHistoryKey = `order_history_${activeUser}`;

    try {
        const rawHistory = localStorage.getItem(userHistoryKey);
        globalOrderHistory = rawHistory ? JSON.parse(rawHistory) : [];
    } catch (e) { globalOrderHistory = []; }

    if (globalOrderHistory.length === 0) {
        orderListSection.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center text-outline"><p class="font-bold text-primary">Belum Ada Riwayat Pesanan</p></div>`;
    } else {
        let htmlContent = '';
        let totalCupsBought = 0;
        globalOrderHistory.forEach((nota, index) => {
            const ringkasanItem = nota.items.map(i => `${i.qty}x ${i.nama}`).join(', ');
            htmlContent += `
                <div class="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-primary/20 transition-all" 
                    onclick="openDetailModal(${index})">
                    <div class="flex justify-between items-center mb-3">
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-primary">${nota.metode || 'Pick Up'}</span>
                            <span class="text-xs text-gray-400">${nota.tanggal || ''}</span>
                        </div>
                        <span class="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100">Selesai</span>
                    </div>
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">☕</div>
                        <p class="font-medium text-sm">${nota.items[0].nama} ${nota.items.length > 1 ? `+ ${nota.items.length - 1} item lain` : ''}</p>
                    </div>
                    <div class="flex justify-between items-center border-t border-dashed border-gray-200 pt-3">
                        <span class="font-semibold text-sm">${nota.nama_toko || 'Coffee Ease'}</span>
                        <span class="text-xs text-gray-400">via Aplikasi 📱</span>
                    </div>
                    <div class="flex justify-between items-center mt-3">
            <span class="text-sm font-bold text-primary">Rp ${(nota.total || 0).toLocaleString('id-ID')}</span>
            <div class="flex gap-2">
                <!-- Tombol Komplain -->
                <button onclick="event.stopPropagation(); handleComplaint('${nota.id_order || 'TR-UNKNOWN'}', '${nota.nama_toko || 'Downtown'}')" 
        class="text-xs font-bold border border-orange-500 text-orange-600 px-4 py-1.5 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
    Komplain
</button>
                <!-- Tombol Beli Lagi -->
                <button onclick="event.stopPropagation(); window.location.href='menu.html'" 
                        class="text-xs font-bold border border-primary text-primary px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors">
                    Beli Lagi
                </button>
            </div>
        </div>
                </div>
            `;
        });
        orderListSection.innerHTML = htmlContent;
        if (summaryCupsText) summaryCupsText.innerText = totalCupsBought;
    }

    document.getElementById('search-history').addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        document.querySelectorAll('.order-card').forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(keyword) ? 'block' : 'none';
        });
    });
});

function openReceipt(index) {
    const nota = globalOrderHistory[index];
    if (!nota) return;
    document.getElementById('modal-store-name').innerText = `Coffee Ease - ${nota.nama_toko || 'Store'}`;
    document.getElementById('receiptQueue').innerText = `#${nota.queue_num || '00'}`;
    document.getElementById('receiptId').innerText = `ID: ${nota.id_order || 'TR-UNKNOWN'}`;
    document.getElementById('receiptDate').innerText = nota.tanggal || '';
    document.getElementById('receiptPayment').innerText = nota.metode || 'QRIS';
    document.getElementById('receiptTotal').innerText = `Rp ${(nota.total || 0).toLocaleString('id-ID')}`;

    const itemsContainer = document.getElementById('receiptItems');
    itemsContainer.innerHTML = nota.items.map(i => `
            <div class="flex justify-between py-1 border-b border-gray-100">
                <span class="text-xs">${i.nama} x${i.qty}</span>
                <span class="text-xs font-semibold">Rp ${(i.harga * i.qty).toLocaleString('id-ID')}</span>
            </div>`).join('');

    const modal = document.getElementById('receiptModal');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.querySelector('.bg-white').classList.remove('scale-95');
}

function closeReceipt() {
    const modal = document.getElementById('receiptModal');
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.querySelector('.bg-white').classList.add('scale-95');
}

// Fungsi untuk membuka detail card
function openDetailModal(index) {
    const nota = globalOrderHistory[index];
    // Di sini lo bisa bikin modal baru atau menggunakan modal e-receipt yang ada.
    // Jika mau pakai modal yang ada langsung:
    openReceipt(index);
}

// Tambahkan fungsi ini di luar DOMContentLoaded agar bisa dipanggil oleh tombol
function handleComplaint(orderId, lokasiToko) {
    // Simpan lokasi toko dari kartu ke localStorage secara spesifik
    localStorage.setItem('active_complaint_location', lokasiToko);
    localStorage.setItem('active_complaint_order', orderId);

    // Redirect ke chatbot
    window.location.href = 'chatbot.html';
}