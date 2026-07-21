let currentCart = [];
        let totalBayarGlobal = 0;

        document.addEventListener('DOMContentLoaded', () => {
            try {
                const rawData = localStorage.getItem('active_cart');
                const parsedData = JSON.parse(rawData);
                if (Array.isArray(parsedData)) currentCart = parsedData;
            } catch (e) { currentCart = []; }

            if (currentCart.length === 0) {
                alert("Keranjang kamu kosong nih, pilih kopi dulu yuk!");
                window.location.href = "menu.html";
                return;
            }

            renderCheckoutList();

            document.getElementById('btn-pay-now').addEventListener('click', () => {
                const selectedMethod = document.querySelector('input[name="payment_method"]:checked').value;

                // 1. Ambil data user
                const activeUser = localStorage.getItem('active_user_phone') || 'guest';
                const userHistoryKey = `order_history_${activeUser}`;

                // 2. Buat objek orderNota
                const orderNota = {
                    id_order: "ORD-" + Math.floor(1000 + Math.random() * 9000),
                    tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
                    items: currentCart,
                    total: totalBayarGlobal,
                    metode: selectedMethod,
                    status: "Waiting Payment",
                    nama_toko: localStorage.getItem('selected_store') || 'Coffee Ease'
                };

                // 3. Ambil history lama dan tambahkan yang baru
                let orderHistory = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
                orderHistory.push(orderNota);

                // 4. Simpan kembali ke localStorage
                localStorage.setItem(userHistoryKey, JSON.stringify(orderHistory));

                // 5. Bersihkan keranjang
                localStorage.removeItem('active_cart');
                localStorage.removeItem('edit_cart_index');

                alert(`Pesanan dibuat! Silakan lakukan pembayaran via ${selectedMethod}.`);
                window.location.href = "order_status.html";
            });

            // Lalu simpan ke history
            let history = JSON.parse(localStorage.getItem(`order_history_${activeUser}`)) || [];
            history.push(newOrder);
            localStorage.setItem(`order_history_${activeUser}`, JSON.stringify(history));

            const activeUser = localStorage.getItem('active_user_phone') || 'guest';
            const userHistoryKey = `order_history_${activeUser}`;

            let orderHistory = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
            orderHistory.push(orderNota);
            localStorage.setItem(userHistoryKey, JSON.stringify(orderHistory));

            localStorage.removeItem('active_cart');
            localStorage.removeItem('edit_cart_index');

            alert(`Pesanan dibuat! Silakan lakukan pembayaran via ${selectedMethod}.`);
            window.location.href = "order_status.html";
        });

        function renderCheckoutList() {
            const checkoutList = document.getElementById('checkout-list');
            if (currentCart.length === 0) {
                window.location.href = "menu.html";
                return;
            }

            let subtotal = 0;
            checkoutList.innerHTML = '';

            currentCart.forEach((item, index) => {
                const itemTotalHarga = item.harga * item.qty;
                subtotal += itemTotalHarga;

                const templateNotes = item.notes
                    ? `<p class="text-[11px] text-[#7b5647] bg-[#f9ebe2] px-2 py-0.5 mt-1 rounded-md inline-block border border-[#eee0d7]">✨ ${item.notes}</p>`
                    : '';

                checkoutList.innerHTML += `
                <div class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-3">
                    <div class="flex justify-between items-start">
                        <div class="max-w-[70%]">
                            <h3 class="font-bold text-gray-800">${item.nama}</h3>
                            <p class="text-xs text-gray-500">Rp ${item.harga.toLocaleString('id-ID')} x ${item.qty}</p>
                            ${templateNotes}
                        </div>
                        <span class="font-bold text-[#32170d] whitespace-nowrap">Rp ${itemTotalHarga.toLocaleString('id-ID')}</span>
                    </div>
                    
                    <div class="pt-2 border-t border-gray-100 flex justify-end gap-4 text-sm">
                        <button onclick="redirectToEdit(${index})" class="text-[#7b5647] hover:text-[#32170d] flex items-center gap-1 font-medium">
                            <span class="material-symbols-outlined text-base">edit</span>
                            Edit
                        </button>
                        <button onclick="deleteItem(${index})" class="text-red-500 hover:text-red-700 flex items-center gap-1 font-medium">
                            <span class="material-symbols-outlined text-base">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
            `;
            });

            const pajak = subtotal * 0.1;
            totalBayarGlobal = subtotal + pajak;

            document.getElementById('subtotal-text').innerText = `Rp ${subtotal.toLocaleString('id-ID')}`;
            document.getElementById('tax-text').innerText = `Rp ${pajak.toLocaleString('id-ID')}`;
            document.getElementById('total-text').innerText = `Rp ${totalBayarGlobal.toLocaleString('id-ID')}`;
        }

        function redirectToEdit(index) {
            localStorage.setItem('edit_cart_index', index);
            window.location.href = `detail_menu.html?item=${encodeURIComponent(currentCart[index].nama)}`;
        }

        function deleteItem(index) {
            if (confirm(`Hapus "${currentCart[index].nama}" dari daftar pesanan?`)) {
                currentCart.splice(index, 1);
                localStorage.setItem('active_cart', JSON.stringify(currentCart));
                renderCheckoutList();
            }
        }