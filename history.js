// ===== HISTORY FUNCTIONS =====

async function loadHistory() {
    try {
        const search = document.getElementById('historySearch')?.value || '';
        const data = await apiCall(`/history/get?search=${encodeURIComponent(search)}`);
        const tbody = document.getElementById('historyTable');
        const badge = document.getElementById('historyBadge');

        if (badge) badge.textContent = data.length || 0;

        if (data.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-gray-400 py-8">
                        <div class="empty-state-4d">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                            <h3>Belum Ada History</h3>
                            <p>Kirim banding pertama Anda</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = data.map(h => `
            <tr>
                <td class="text-gray-300 text-sm">${formatDate(h.created_at)}</td>
                <td class="text-white font-medium">${h.phone}</td>
                <td class="text-gray-300">${h.sender_name || '-'}</td>
                <td>${getStatusBadge(h.status)}</td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Gagal memuat history', 'error');
    }
}