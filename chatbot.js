document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi Data User & Order
    const userData = JSON.parse(localStorage.getItem('user_account')) || { name: 'Guest', phone: '08123456789' };
    const orderId = localStorage.getItem('active_complaint_order') || 'N/A';

    // 2. Selector
    const chatContainer = document.getElementById('chat-container'); // Sesuai ID di HTML baru
    const chatInput = document.querySelector('input[type="text"]');
    const sendBtn = document.querySelector('button.bg-primary'); // Tombol kirim lo

    // 3. Fungsi Sapaan Awal
    function initChat() {
        chatContainer.innerHTML = ''; // Hapus pesan statis
        appendMessage("Halo! Ada yang bisa saya bantu terkait pesanan Anda?", 'bot');
    }

    // 4. Fungsi Kirim Pesan ke FastAPI
    async function sendMessage(message) {
        const lokasi = localStorage.getItem('selected_store_location') || 'Downtown';
        
        const payload = {
            message: message,
            id_order: orderId,
            nama: userData.name,
            no_hp: userData.phone,
            lokasi_store: lokasi // Tambahkan data ini
        };

        try {
            const response = await fetch('http://127.0.0.1:8000/api/chatbot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            appendMessage(data.msg, 'bot');
        } catch (error) {
            console.error("Error:", error);
            appendMessage("Maaf, sistem sedang sibuk.", 'bot');
        }
    }

    // 5. Helper untuk menambah chat bubble ke layar
    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (sender === 'user') {
            msgDiv.className = 'flex justify-end w-full max-w-[85%] self-end';
            msgDiv.innerHTML = `
                <div class="message-user px-md py-sm rounded-2xl shadow-sm">
                    <p class="font-body-md">${text}</p>
                    <div class="flex justify-end mt-1"><span class="text-[10px] opacity-70">${time}</span></div>
                </div>`;
        } else {
            msgDiv.className = 'flex justify-start w-full max-w-[85%] items-end space-x-sm';
            msgDiv.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                    <span class="material-symbols-outlined text-white text-sm">smart_toy</span>
                </div>
                <div class="message-bot px-md py-sm rounded-2xl shadow-sm text-on-surface border border-outline-variant/20">
                    <p class="font-body-md">${text}</p>
                    <div class="flex justify-start mt-1"><span class="text-[10px] text-on-surface-variant/70">${time}</span></div>
                </div>`;
        }
        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // 6. Event Listeners
    initChat(); // Jalankan sapaan

    // Tombol Kirim
    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const text = chatInput.value.trim();
            if (text) {
                appendMessage(text, 'user');
                sendMessage(text);
                chatInput.value = '';
            }
        });
    }

    // Quick Action Chips
    document.querySelectorAll('.flex-shrink-0 button, .flex-shrink-0').forEach(chip => {
        chip.addEventListener('click', () => {
            const text = chip.innerText.trim();
            appendMessage(text, 'user');
            sendMessage(text);
        });
    });
});