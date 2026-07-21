document.addEventListener('DOMContentLoaded', () => {
      const viewWaiting = document.getElementById('waiting-payment-view');
      const viewSuccess = document.getElementById('payment-success-view');
      const itemsTargetList = document.getElementById('items-target-list');
      const totalPaymentDisplay = document.getElementById('total-payment-display');
      const queueDisplay = document.getElementById('queue-number-display');
      const timerDisplay = document.getElementById('payment-timer');
      const waitingMethodName = document.getElementById('waiting-method-name');

      // 1. Ambil data order terakhir hasil checkout
      let currentOrder = null;
      try {
        // Ambil key yang sama dengan yang dipakai di checkout.html
        const activeUser = localStorage.getItem('active_user_phone') || 'guest';
        const userHistoryKey = `order_history_${activeUser}`;
        const rawHistory = localStorage.getItem(userHistoryKey); // BENAR
        if (rawHistory) {
          const historyArr = JSON.parse(rawHistory);
          if (Array.isArray(historyArr) && historyArr.length > 0) {
            // Ambil order paling terbaru (indeks pertama atau terakhir tergantung cara push Anda)
            currentOrder = historyArr[historyArr.length - 1];
          }
        }
      } catch (e) { console.error(e); }

      // Fallback jika tidak ada data sama sekali dari checkout (buat pengujian mandiri)
      if (!currentOrder) {
        currentOrder = {
          id_order: "#" + Math.floor(1000 + Math.random() * 9000),
          tanggal: "Just now",
          metode: "QRIS",
          status: "Waiting Payment",
          total: 45000,
          items: [{ nama: "Trial Espresso Blend", qty: 1, harga: 45000, notes: "Uji coba sistem" }]
        };
      }

      // 2. Render Ringkasan Belanja yang Sebenarnya
      totalPaymentDisplay.innerText = `Rp ${currentOrder.total.toLocaleString('id-ID')}`;
      waitingMethodName.innerText = currentOrder.metode;

      itemsTargetList.innerHTML = currentOrder.items.map(item => `
            <div class="flex justify-between items-center py-1">
                <div class="flex items-center gap-sm">
                    <div class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center">
                        <span class="material-symbols-outlined text-primary">local_cafe</span>
                    </div>
                    <div>
                        <p class="font-label-md text-on-surface">${item.nama}</p>
                        <p class="font-label-sm text-outline">${item.qty}x • ${item.notes || 'Normal'}</p>
                    </div>
                </div>
                <span class="font-label-md text-on-surface">Rp ${(item.harga * item.qty).toLocaleString('id-ID')}</span>
            </div>
        `).join('');

      // 3. Logic Penentu State Tampilan (Waiting vs Success)
      function applyViewState(status) {
        if (status === "Waiting Payment") {
          viewWaiting.classList.remove('hidden');
          viewSuccess.classList.add('hidden');
          startCountdown(15 * 60); // Jalankan timer 15 menit
        } else {
          viewWaiting.classList.add('hidden');
          viewSuccess.classList.remove('hidden');

          // Bikin 4 angka acak murni numerik untuk nomor antrean
          if (!localStorage.getItem('current_queue_num')) {
            const randomQueue = Math.floor(1000 + Math.random() * 9000); // Gabungan 4 angka acak murni
            localStorage.setItem('current_queue_num', randomQueue);
          }
          queueDisplay.innerText = localStorage.getItem('current_queue_num');
        }
      }

      // 4. Timer Mundur 15 Menit
      let countdownInterval;
      function startCountdown(durationInSeconds) {
        let timer = durationInSeconds;
        clearInterval(countdownInterval);

        countdownInterval = setInterval(() => {
          let minutes = parseInt(timer / 60, 10);
          let seconds = parseInt(timer % 60, 10);

          minutes = minutes < 10 ? "0" + minutes : minutes;
          seconds = seconds < 10 ? "0" + seconds : seconds;

          timerDisplay.innerText = minutes + ":" + seconds;

          if (--timer < 0) {
            clearInterval(countdownInterval);
            timerDisplay.innerText = "EXPIRED";
            timerDisplay.classList.replace('bg-primary-container', 'bg-error');
          }
        }, 1000);
      }

      // Eksekusi status saat ini
      applyViewState(currentOrder.status);


      /// 5. Tombol Simulasi Pembayaran Sukses
      document.getElementById('btn-simulate-pay').addEventListener('click', () => {
        clearInterval(countdownInterval);

        try {
          const activeUser = localStorage.getItem('active_user_phone') || 'guest';
          const userHistoryKey = `order_history_${activeUser}`;
          let historyArr = JSON.parse(localStorage.getItem(userHistoryKey)) || [];

          if (historyArr.length > 0) {
            let lastOrder = historyArr[historyArr.length - 1];
            lastOrder.status = "Processing";
            lastOrder.queue_num = localStorage.getItem('current_queue_num');
            localStorage.setItem(userHistoryKey, JSON.stringify(historyArr));
          }

          applyViewState("Processing");
        } catch (e) { console.error(e); }
      });
    }); // <--- Tanda kurung penutup yang sebelumnya kurang ada di sini

    function checkAndTrack() {
      // Ambil data terbaru dari storage
      const activeUser = localStorage.getItem('active_user_phone') || 'guest';
      const userHistoryKey = `order_history_${activeUser}`;
      let history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
      let lastOrder = history[history.length - 1];

      if (lastOrder && lastOrder.status === "Waiting Payment") {
        alert("Selesaikan pembayaran terlebih dahulu untuk melihat histori pesanan!");
      } else {
        window.location.href = 'history.html';
      }
    }
