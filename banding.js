// ===== BANDING FUNCTIONS =====

async function submitBanding(event) {
    event.preventDefault();
    
    const senderId = document.getElementById('bandingSender').value;
    const phone = document.getElementById('bandingPhone').value.trim();
    const message = document.getElementById('bandingMessage').value.trim();

    if (!senderId) {
        showToast('Pilih sender terlebih dahulu', 'error');
        return;
    }

    if (!phone) {
        showToast('Masukkan nomor WhatsApp', 'error');
        return;
    }

    if (!validatePhone(phone)) {
        showToast('Nomor WhatsApp tidak valid (10-15 digit)', 'error');
        return;
    }

    if (!message || message.length < 10) {
        showToast('Pesan minimal 10 karakter', 'error');
        return;
    }

    showLoading(true);
    const btn = document.getElementById('bandingSubmitBtn');
    btn.disabled = true;
    document.getElementById('bandingBtnText').textContent = '⏳ Mengirim...';

    try {
        const data = await apiCall('/banding/send', {
            method: 'POST',
            body: JSON.stringify({ senderId, phone, message })
        });

        showToast('✅ Banding berhasil dikirim ke support@support.whatsapp.com!', 'success');
        document.getElementById('bandingForm').reset();
        document.getElementById('bandingPhone').value = '';
        document.getElementById('bandingMessage').value = '';
        loadHistory();
        loadDashboardStats();
    } catch (error) {
        showToast('❌ ' + error.message, 'error');
    } finally {
        showLoading(false);
        btn.disabled = false;
        document.getElementById('bandingBtnText').textContent = 'Kirim Banding';
    }
}