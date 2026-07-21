// PIN input auto-focus logic
const inputs = document.querySelectorAll('.pin-input');
inputs.forEach((input, index) => {
    // Batasi hanya menerima angka
    input.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
        if (e.target.value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

// Handle Form Submission dengan Integrasi Database Server (FastAPI)
document.getElementById('registrationForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Ambil input data pengguna
    const fullName = document.getElementById('full_name').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // 2. Gabungkan ke-6 kotak PIN menjadi satu string PIN utuh
    let pinCode = "";
    inputs.forEach(input => {
        pinCode += input.value;
    });

    // Validasi panjang PIN
    if (pinCode.length < 6) {
        alert("Harap lengkapi 6-digit Security PIN Anda!");
        return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const originalBtnHTML = btn.innerHTML; // Simpan teks awal tombol

    btn.innerHTML = `<span class="material-symbols-outlined animate-spin">progress_activity</span> <span>Creating Account...</span>`;
    btn.disabled = true;

    try {
        // --- PROSES MENYIMPAN KE DATABASE VIA API ---
        const response = await fetch('http://127.0.0.1:8000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nama: fullName,
                hp: phone,
                pin: pinCode
            })
        });

        const result = await response.json();

        if (result.status === 'success') {
            // Efek visual sukses
            btn.innerHTML = `<span class="material-symbols-outlined">check_circle</span> <span>Success!</span>`;
            btn.classList.replace('bg-primary-container', 'bg-secondary');

            confettiEffect();

            // Jeda 1.5 detik setelah sukses, dialihkan ke halaman login.html
            setTimeout(() => {
                alert('Akun berhasil dibuat! Silakan masuk.');
                window.location.href = "login.html";
            }, 1500);

        } else {
            // Tampilkan error dari backend
            alert('Gagal: ' + (result.msg || 'Nomor HP mungkin sudah terdaftar.'));
            btn.disabled = false;
            btn.innerHTML = originalBtnHTML;
        }
    } catch (error) {
        console.error("Error:", error);
        alert('Gagal terhubung ke server. Pastikan FastAPI sedang berjalan!');
        btn.disabled = false;
        btn.innerHTML = originalBtnHTML;
    }
});

function confettiEffect() {
    const container = document.body;
    for (let i = 0; i < 30; i++) {
        const drop = document.createElement('div');
        drop.style.position = 'fixed';
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.top = '-10px';
        drop.style.width = '8px';
        drop.style.height = '8px';
        drop.style.backgroundColor = i % 2 === 0 ? '#D2691E' : '#4B2C20';
        drop.style.borderRadius = '50%';
        drop.style.zIndex = '100';
        drop.style.pointerEvents = 'none';
        container.appendChild(drop);

        const animation = drop.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });

        animation.onfinish = () => drop.remove();
    }
}