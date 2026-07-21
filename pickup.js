// function selectStore(storeName) {
//     // 1. Ambil data dari list (sudah ada di store.js)
//     const selected = storeData.find(s => s.name === storeName);
    
//     if (selected) {
//         // 2. SIMPAN DUA KEY INI
//         localStorage.setItem('selected_store', selected.name);
//         localStorage.setItem('selected_store_dist', selected.distance);
        
//         console.log("Data disimpan:", selected.name, selected.distance); // Debug: cek di Console
//         window.location.href = 'menu.html';
//     }
// }