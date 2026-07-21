document.addEventListener('DOMContentLoaded', () => {
            const isLoggedIn = localStorage.getItem('is_logged_in');
            if (isLoggedIn !== 'true') {
                alert('Akses ditolak! Silakan login terlebih dahulu.');
                window.location.href = "login.html";
                return;
            }

            const savedData = localStorage.getItem('user_account');
            if (savedData) {
                const userData = JSON.parse(savedData);
                const namaUserEl = document.querySelector('header h1, .user-name, main h1');
                if (namaUserEl) {
                    namaUserEl.innerHTML = `Welcome back, <span class="text-primary">${userData.name}</span>!`;
                }
            }
        });