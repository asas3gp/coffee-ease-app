// Mock Database Menu
        const menuDatabase = {
            "Cafe Latte": {
                desc: "Espresso with steamed milk and a thin layer of foam",
                price: 30000,
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7NKcLHw_RXEdqxxp3ozFSyMZzY1Whco0gNR2N6W5SxGIA1KmTw6EnU4M-hvNzDZWXaESG2CEq5320cxeMBLAJydhXyyA4zLwkjTlQ8EQ-_a9WEoSA1B8A08wq9_Np9esqCJStX8pHaFYcZfvGduKgKuNfz3D9VvqsiqR-hHuvZZKYeKEUmR1XznVLpkM0KEuecFPWIN8zoVEB9pfEJPUuQ55cCIGdYDXkGgjdVQDtlygsO7iY8d3LkQ"
            },
            "Oat Milk Latte": {
                desc: "Premium espresso paired with creamy, smooth oat milk",
                price: 38000,
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkRoKFOB63-1HswCZs43D1lwtKUmORE4bRmDXqDdCCSjG69dUv-adBX3hMyvN-JqYZRrbJxb59_K2jRH817epNfw2GzgTC1NygUzcjXAmEmHyc3Aooe92Pml3TIobd_G_jcOqbmGnSrLQEKtjMpUVahwpCIkYPYtoFlm7NjH1TKKMp32VcHagcz88QACQZB66igm4JlObV6KSfDQyn_E1NDVB5f05ArM90S0Xt2DS0KZi7GEQdbpRsoA"
            },
            "Almond Croissant": {
                desc: "Decadent almond croissant with golden flaky layers",
                price: 25000,
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJB0vT0MgqBW10TniWib1C498hVTn9AUfk7M-XM00Kdcj7BxsT1u62ZC54K4BMDd5dP08G8aNQ8ceOR9QE_FOQ8M4VlF3paKExeWoRsnXTU7SVFFx4px169POxItt8oxTT0feJHYHalLAH0SLvwX2phCLb78b17xfufESK3NL9SZNi1o9VZ9N-RTTjpP4t-6DC3rcAujSLMarUp_z4c4k9EC3vELOFs8Z-AkVYMssNs6cDE3-QmdItw"
            }
        };

        let activeProduct = { nama: "Cafe Latte", hargaDasar: 30000 };
        let quantity = 1;

        document.addEventListener('DOMContentLoaded', () => {
            const urlParams = new URLSearchParams(window.location.search);
            let itemName = urlParams.get('item') || "Cafe Latte";

            const productInfo = menuDatabase[itemName] || menuDatabase["Cafe Latte"];

            activeProduct.nama = itemName;
            activeProduct.hargaDasar = productInfo.price;

            document.getElementById('menu-title').innerText = itemName;
            document.getElementById('menu-desc').innerText = productInfo.desc;
            document.getElementById('menu-img').src = productInfo.img;

            calculateTotal();
        });

        function toggleActive(element, group) {
            const buttons = document.querySelectorAll(`.${group}-btn`);
            buttons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white', 'border-primary', 'shadow-soft');
                btn.classList.add('border-outline-variant', 'text-on-surface-variant');
            });
            element.classList.remove('border-outline-variant', 'text-on-surface-variant');
            element.classList.add('bg-primary', 'text-white', 'border-primary', 'shadow-soft');

            calculateTotal();
        }

        function calculateTotal() {
            let hargaFinal = activeProduct.hargaDasar;

            const activeSize = document.querySelector('.size-btn.bg-primary');
            const activeShot = document.querySelector('.shot-btn.bg-primary');

            if (activeSize) hargaFinal += parseInt(activeSize.getAttribute('data-addprice') || 0);
            if (activeShot) hargaFinal += parseInt(activeShot.getAttribute('data-addprice') || 0);

            document.getElementById('menu-price').innerText = `Rp ${hargaFinal.toLocaleString('id-ID')}`;
            return hargaFinal;
        }

        function updateQty(val) {
            quantity = Math.max(1, quantity + val);
            document.getElementById('qty-val').innerText = quantity;
        }

        function addToCart() {
            const size = document.querySelector('.size-btn.bg-primary')?.getAttribute('data-value') || 'Regular';
            const ice = document.querySelector('.ice-btn.bg-primary')?.getAttribute('data-value') || 'Normal Ice';
            const shot = document.querySelector('.shot-btn.bg-primary')?.getAttribute('data-value') || 'Normal Shot';
            const customText = document.getElementById('special-notes').value;

            const detailNotes = `${size}, ${ice}, ${shot}${customText ? ' • ' + customText : ''}`;
            const finalPricePerItem = calculateTotal();

            const itemBelanja = {
                nama: activeProduct.nama,
                harga: finalPricePerItem,
                qty: quantity,
                notes: detailNotes
            };

            let cart = JSON.parse(localStorage.getItem('active_cart')) || [];
            const editIndex = localStorage.getItem('edit_cart_index');

            // LOGIKA PINTAR:
            // LOGIKA PINTAR:
            if (editIndex !== null && editIndex !== "") {
                // Kalau ada tanda edit, update item lama
                cart[parseInt(editIndex)] = itemBelanja;
                localStorage.removeItem('edit_cart_index');
                // GANTI JADI BACK KE HALAMAN SEBELUMNYA (Checkout/Menu)
                window.history.back();
            } else {
                // Kalau bukan edit, tambah baru
                cart.push(itemBelanja);
                localStorage.setItem('active_cart', JSON.stringify(cart));
                // GANTI JADI BACK KE HALAMAN MENU
                window.location.href = "menu.html";
            }
        }