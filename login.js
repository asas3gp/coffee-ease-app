document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const phoneInput = document.querySelector('input[type="tel"]');
    const pinInput = document.getElementById('pin');

    // Memastikan link "Sign Up" di bagian bawah mengarah ke regist.html
    const signUpLink = document.querySelector('a[href="#"]');
    if (signUpLink && signUpLink.textContent.includes('Sign Up')) {
        signUpLink.setAttribute('href', 'regist.html');
    }

    // Batasi input PIN hanya boleh angka
    pinInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
    });

    // Handle Form Submission untuk Validasi Login
    form.addEventListener('submit', async (e) => { // Tambahkan 'async' di sini
        e.preventDefault();

        const inputPhone = phoneInput.value.trim();
        const inputPin = pinInput.value.trim();

        // Tampilkan efek loading
        const btn = form.querySelector('button[type="submit"]');
        const originalContent = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<span class="material-symbols-outlined animate-spin">refresh</span>`;

        try {
            // 1. Panggil API Login dari FastAPI
            const response = await fetch('http://127.0.0.1:8000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ hp: inputPhone, pin: inputPin })
            });

            const result = await response.json();

            // 2. Cek respon dari server
            if (result.status === 'success') {
                // Jika berhasil, simpan data sesi ke localStorage
                localStorage.setItem('active_user_phone', inputPhone);
                localStorage.setItem('user_account', JSON.stringify({ name: result.nama, phone: inputPhone }));
                localStorage.setItem('is_logged_in', 'true');

                // Animasi sukses
                btn.innerHTML = `<span class="material-symbols-outlined">check_circle</span>`;
                btn.classList.replace('bg-primary-container', 'bg-secondary');

                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 800);

            } else {
                // Jika salah PIN/HP
                alert(result.msg || 'Terjadi kesalahan login.');
                btn.disabled = false;
                btn.innerHTML = originalContent;
            }
        } catch (error) {
            console.error("Error:", error);
            alert('Tidak dapat terhubung ke server.');
            btn.disabled = false;
            btn.innerHTML = originalContent;
        }
    });
});