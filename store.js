const storeData = [
    {
        name: "Sudirman Central",
        address: "Sudirman St. No. 12",
        rating: 4.8,
        distance: "0.5 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzMhHozDRbyhppmbgKRh_F5VNnegvs9ySofeNkAM4XAewTLA0ftiCjb8t1WfOzwBmNWxUv6eWsfMX4dg1xw3sbF2p7XaZBvocluFmcnPt63IDm1GH-dctrhiGOeBLuAp3ipWksv04f9XD8us8OmvaaG_KYj9YBPz4ARoYVDcz-lPGLKCV3dVGLpCELX9z_34MZ7QBbRC_tg8xyCtPhJqnop--97usH86i6j6Hc4OoD0qJW34Sl7PGkzw"
    },
    {
        name: "Kemang Village",
        address: "Kemang Raya St. No. 45",
        rating: 4.9,
        distance: "1.2 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuChNP_fF9_btfKGCpBntU0Xs2OTK5bIH2RuL5YnDPcHwM8e3bToiOFX6zkF0RyzU38UpP1NJj7xf0lG2F4vPC29gsQjPv7uUnr24FGzFuKmhntIe-8gNuVaG724S650enoHxjiX_YpIl8DBmAlQYh--Tt3XDugnIRbvG_5ouBQZ-H9DMisxuHx7KLKy1yf2CDawVzYMYklOJiyGv15UHlcaimjSFyl2oKV2e5IwiFQ15-Uxc1e-kYrlWg"
    },
    {
        name: "Menteng Garden",
        address: "Teuku Umar St. No. 8",
        rating: 4.7,
        distance: "1.8 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_MiCJkr8JqeFDhEGlUgsSVVpYo8sMwefmXqCQDco-O5_WPS6hj42z-YDQ4iSspXRnGdHcEeagFUNjts1BL4muDp9sDcbPkv0VaohdF6Tghb47Q3qqA9_eigOtmd1TEblpgFRPsWHG1L1JlMsPbTJcr1NL8_ctXvTiQ05O2II3nDpJTvCBcdV_bBDtp21XWEB4gf8SDA6xLVlVUYW6k8Tr8S-Wawq0W-q25GDz4KebWoO5BbwW2vuxJg"
    },
    {
        name: "Senopati Terrace",
        address: "Senopati St. No. 27",
        rating: 4.9,
        distance: "2.1 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCE8IWm2AMEztRQoQTaluckZqeH68EfShMPhqmFILkbxxHKNvT3gH3EqSEoAsQQkHYcOM27B0WawKqN3OOfmkO-qu90wV7Mb73LQArXb7SzJgMmFSaZy0xT5vhFA43pwh4zUftFUS2-65bAXtdX1fy3dJbaMnebzj7ujsNBiWOOxT5PEdji0i2KIcHMr5oL29NqZ5icPmyZ9qQzw6oS1bKnChxFAafwDhxZddqi2__IOGQTblBoyKRwew"
    },
    {
        name: "SCBD Financial",
        address: "Fairgrounds, SCBD Lot 14",
        rating: 4.8,
        distance: "2.4 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB23bSoTQY08suFWXLFBFcckSUJye4mX3oiV-JCkrvW_KS7r8l7XuptqlxfQLHBQ1LCPSxF9nCdcgYnYdzZfXIf0nrNF5FOIC5kH7bEWowoml0lYUmg0_NuPHDiPAOFpBv6hlRC4FXq2YkVAxa_xmNuvxUMJkS8TuPBdL-IUyp_5GLe4s6CWTFmdm9Cwos0sZ4MTugv9huDitikVVlSTj0m6PZttFiDJeN883wBqreWSW068CHfti3dlQ"
    },
    {
        name: "Tebet Hub",
        address: "Tebet Raya St. No. 52",
        rating: 4.6,
        distance: "3.2 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvHipBW60tjppNBEe8Y_ELqoG6ZU-oGNEi4wVx8TFV-r-9S-JRlBVC8Osrzv9xlyZpOULWe-kcOO4fk0HUK2ABZvQgAg9yEZ6vVT3H59ZsUIzhcs1vc-KGfUiNZvrN2YBOH206719uDlA_XLDMHT9_DNUsZHejwf599Rh4zdJPU_G5NFxcW1byEp9_I4QvjrflAPOYtQR7_RzyYmtyVDkm1boAglFOLjxHCeynUGitVb5R3ndbb0YtZw"
    },
    {
        name: "Bintaro Sector 7",
        address: "Bintaro Jaya Sector 7",
        rating: 4.7,
        distance: "5.1 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDSPCa5SqOsa8b6yXywMepINWpLRmoAo5tj-La0JYsTTOHFQ58Kflnbb7KpBmQoni_Ti-5RobYttDixZ-VcMQCSWAGMJngqP-HN1TOcyFdmEKSPFOKBBWOd_04X9W1Hbni4yBC9kqoTIEf8_m10HuJ19cZEj3bYJxohUuX2_AFPLzeMInTYzWzwwAhXdd7Jih1f_ohCV9iU5eCs_ElZdOkGHsAi9SfGChdvW3nfRZb38VDhAbtsaxbQQ"
    },
    {
        name: "Gading Boulevard",
        address: "Boulevard Raya St. No. 15",
        rating: 4.8,
        distance: "6.8 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCisTWJaOfsFJxglcPYEvlrq52VXZryJM8jBcUVglg6miD0MTlg2qY80e3qR-q0Eom59EAvgAvPwOxAwbqN4nnOxMIkloPxhTT6XCTa97iSg0-JXb1MSWLL4bEGg8ZE8QDsOT2ug2CUlOCM4Goj0rc6wx_kmumejQylNDDR2Hll-AOCVQ-ahuIe4DZjg0sJqUe8CxogjXW1F2x6dbGJznroKD96zjdq6Ldh69PIqTbQJwYFDvggZ3aPjw"
    },
    {
        name: "PIK Waterfront",
        address: "Garden House Complex, PIK",
        rating: 4.9,
        distance: "8.5 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpwcHWQLRcBlkC18suqrU4RiYuq1ZoH3e0NkfLlV9wQFiUCmTiCQuWkTl9JgHnkQKmYho4RW3RMXIE-_dECDyNp41lEN9gpM01CfJxDAlzVI-qQ-Y0atJ5e9i-g6DCcW0CjfpBhpdwjRcKxsCGgp78Ke6bOY1D22ksBpgFfrCAKRmK2dxPLXsKw7_tezzpdzY9TS5ra3JmA6rWlB3WKuWocPmKwm1kGd7ZFLfFU1xWCW_9nSM02fA2PQ"
    },
    {
        name: "Kuningan City",
        address: "Kuningan City Mall, Ground Floor",
        rating: 4.5,
        distance: "1.5 km",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTIK407FrO5UB4ci_LVQKl6tnZeJMnY3HhGrnsRQs38MeKmUSto-JsZW-4Be58Iy5JrqwO_xNqJRfynbTlxIaF__E0KZ5HW1FuznbKOGktSboaDVIg-5JONIfAYW2w2pHpBfXcMzLLRKgH_vW2Tr3Nrh3vpT4SqSW1QUYIDQM2tDTpbmoeEGem868RTQtkTD8dCx-6n_9mr0u7kV3Ajnk_8pS9v4kzlwAO5XPh5XDLKmUysBIRlUbPYw"
    }
];

function renderStores() {
    const container = document.getElementById('store-list');
    container.innerHTML = storeData.map(store => `
        <div onclick="selectStore('${store.name}')"
            class="flex gap-md p-md bg-surface-container-lowest rounded-[24px] shadow-sm border border-outline-variant/30 hover:bg-surface-container transition-colors cursor-pointer">
            <div class="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img class="w-full h-full object-cover" src="${store.img}" />
            </div>
            <div class="flex flex-col justify-between flex-grow">
                <div>
                    <h4 class="font-headline-md text-[18px] text-primary">Coffee Ease - ${store.name}</h4>
                    <p class="font-body-md text-sm text-on-surface-variant flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">location_on</span> ${store.address}
                    </p>
                </div>
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-1 bg-secondary-container/50 px-2 py-0.5 rounded-full">
                        <span class="material-symbols-outlined text-sm text-[#D2691E]" style="font-variation-settings: 'FILL' 1;">star</span> 
                        <span class="font-label-sm text-on-secondary-container">${store.rating}</span>
                    </div>
                    <span class="font-label-sm text-on-primary-container font-bold">${store.distance}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function selectStore(storeName) {
    // 1. Cari data toko berdasarkan namanya dari array storeData
    const selected = storeData.find(s => s.name === storeName);
    
    if (selected) {
        // 2. Simpan semua data yang dibutuhkan ke localStorage
        localStorage.setItem('selected_store', selected.name);
        localStorage.setItem('selected_store_location', selected.name); // Simpan nama buat referensi lokasi
        localStorage.setItem('selected_store_dist', selected.distance);
        
        // 3. Pindah ke halaman menu
        window.location.href = 'menu.html';
    }
}

