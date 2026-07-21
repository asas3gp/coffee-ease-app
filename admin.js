async function loadComplaints() {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/complaints');
        const data = await response.json();
        const container = document.getElementById('complaints-container');

        if (!container) return;
        container.innerHTML = '';

        data.forEach(item => {
            const namaPelanggan = item.nama || 'Pelanggan';
            const nomorOrder = item.order_id || 'N/A';
            const status = item.status || 'PENDING';
            const noHp = item.hp || 'Tidak ada';
            const lokasi = item.lokasi_store || 'Downtown'; // Menampilkan lokasi dari database

            const badgeClass = status === 'PENDING' 
                ? 'bg-orange-100 text-orange-800' 
                : 'bg-blue-100 text-blue-800';

            const card = `
    <div class="bg-white p-lg rounded-2xl border border-outline-variant/30 shadow-sm mb-lg">
        <div class="flex justify-between items-start">
            <div class="flex gap-md">
                <div class="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">
                    ${namaPelanggan.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3 class="font-bold text-on-surface">${namaPelanggan}</h3>
                    <p class="text-sm text-outline">Order #${nomorOrder}</p>
                    <p class="text-xs text-primary font-medium mt-1">📞 ${noHp}</p>
                </div>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-bold uppercase ${badgeClass}">
                ${status}
            </span>
        </div>

        <div class="mt-sm mb-md">
            <span class="inline-block bg-surface-container px-2 py-1 rounded text-xs font-semibold text-on-surface-variant">
                ${item.category}
            </span>
            <span class="inline-block bg-primary-container text-on-primary-container px-2 py-1 rounded text-xs font-semibold ml-1">
                ${lokasi}
            </span>
            <p class="text-on-surface mt-2 font-body-md">"${item.message}"</p>
        </div>

        <div class="flex justify-between items-center mt-md pt-md border-t border-outline-variant/20">
            <p class="text-xs text-outline italic">via Chatbot</p>
            ${nomorOrder !== 'N/A' ? `
            <button onclick="updateStatus('${nomorOrder}')" 
                    class="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-semibold hover:bg-primary-container transition-all active:scale-95">
                Update Status
                <span class="material-symbols-outlined text-sm">expand_more</span>
            </button>` : ''}
        </div>
    </div>
    `;
            container.innerHTML += card;
        });

    } catch (error) {
        console.error("Error loading complaints:", error);
    }
}

async function updateStatus(orderId) {
    if (!confirm("Apakah Anda yakin ingin memproses Order #" + orderId + "?")) return;

    try {
        const response = await fetch(`http://127.0.0.1:8000/api/complaints/${orderId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
            alert("Status berhasil diupdate!");
            loadComplaints(); 
        } else {
            alert("Gagal mengupdate status.");
        }
    } catch (error) {
        console.error("Error updating status:", error);
    }
}

document.addEventListener('DOMContentLoaded', loadComplaints);