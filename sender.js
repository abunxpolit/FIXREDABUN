// ===== SENDER FUNCTIONS =====

async function saveSender(event) {
    event.preventDefault();
    
    const id = document.getElementById('senderEditId').value;
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const appPassword = document.getElementById('senderAppPassword').value;

    if (!name || !email) {
        showToast('Mohon isi semua field', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showToast('Format email tidak valid', 'error');
        return;
    }

    if (!id && !appPassword) {
        showToast('App Password wajib diisi untuk sender baru', 'error');
        return;
    }

    showLoading(true);
    const btn = document.getElementById('senderSubmitBtn');
    btn.disabled = true;
    document.getElementById('senderBtnText').textContent = '⏳ Menyimpan...';

    try {
        const endpoint = id ? '/sender/update' : '/sender/add';
        const data = await apiCall(endpoint, {
            method: 'POST',
            body: JSON.stringify({ id, name, email, appPassword })
        });

        showToast(id ? 'Sender berhasil diupdate!' : 'Sender berhasil ditambahkan!', 'success');
        document.getElementById('senderForm').reset();
        document.getElementById('senderEditId').value = '';
        document.getElementById('senderBtnText').textContent = 'Simpan Sender';
        loadSenders();
        loadSenderDropdown();
        loadDashboardStats();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showLoading(false);
        btn.disabled = false;
        document.getElementById('senderBtnText').textContent = id ? 'Update Sender' : 'Simpan Sender';
    }
}

async function loadSenders() {
    try {
        const data = await apiCall('/sender/list');
        const container = document.getElementById('senderList');
        const badge = document.getElementById('senderBadge');

        if (badge) badge.textContent = data.length || 0;

        if (data.length === 0) {
            container.innerHTML = `
                <div class="empty-state-4d col-span-full">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <h3>Belum Ada Sender</h3>
                    <p>Tambahkan sender pertama Anda</p>
                </div>
            `;
            return;
        }

        container.innerHTML = data.map(s => `
            <div class="sender-card-4d">
                <div class="flex items-center justify-between mb-2">
                    <h3 class="sender-name">${s.sender_name}</h3>
                    <div class="flex space-x-2">
                        <button onclick="editSender('${s._id}')" class="text-blue-400 hover:text-blue-300 transition-colors p-1">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                        </button>
                        <button onclick="deleteSender('${s._id}')" class="text-red-400 hover:text-red-300 transition-colors p-1">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <p class="sender-email">${s.gmail}</p>
                <p class="text-gray-500 text-xs mt-1">${formatDate(s.created_at)}</p>
            </div>
        `).join('');
    } catch (error) {
        showToast('Gagal memuat sender', 'error');
    }
}

async function editSender(id) {
    try {
        const data = await apiCall('/sender/list');
        const sender = data.find(s => s._id === id);
        if (!sender) {
            showToast('Sender tidak ditemukan', 'error');
            return;
        }

        document.getElementById('senderEditId').value = id;
        document.getElementById('senderName').value = sender.sender_name;
        document.getElementById('senderEmail').value = sender.gmail;
        document.getElementById('senderAppPassword').value = '';
        document.getElementById('senderBtnText').textContent = 'Update Sender';
        document.getElementById('senderAppPassword').placeholder = 'Kosongkan jika tidak diubah';
        document.getElementById('senderAppPassword').required = false;
        
        showPage('add-sender');
        showToast('Edit sender', 'info');
    } catch (error) {
        showToast('Gagal memuat data sender', 'error');
    }
}

async function deleteSender(id) {
    if (!confirm('Yakin ingin menghapus sender ini?')) return;

    showLoading(true);
    try {
        await apiCall('/sender/delete', {
            method: 'POST',
            body: JSON.stringify({ id })
        });

        showToast('Sender berhasil dihapus!', 'success');
        loadSenders();
        loadSenderDropdown();
        loadDashboardStats();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showLoading(false);
    }
}

async function loadSenderDropdown() {
    try {
        const data = await apiCall('/sender/list');
        const select = document.getElementById('bandingSender');
        select.innerHTML = '<option value="">Pilih sender...</option>' + 
            data.map(s => `<option value="${s._id}">${s.sender_name} (${s.gmail})</option>`).join('');
    } catch (error) {
        showToast('Gagal memuat sender', 'error');
    }
}