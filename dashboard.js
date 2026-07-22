// ===== DASHBOARD FUNCTIONS =====

async function loadDashboardStats() {
    try {
        const user = getUser();
        if (!user) return;

        const [senders, history] = await Promise.all([
            apiCall('/sender/list'),
            apiCall('/history/get')
        ]);

        document.getElementById('totalSender').textContent = senders.length || 0;
        document.getElementById('totalBanding').textContent = history.length || 0;

        const success = history.filter(h => h.status === 'success').length;
        const failed = history.filter(h => h.status === 'failed').length;

        document.getElementById('totalSuccess').textContent = success;
        document.getElementById('totalFailed').textContent = failed;

        // Recent activity
        const recent = history.slice(0, 5);
        const container = document.getElementById('recentActivity');
        
        if (recent.length === 0) {
            container.innerHTML = `
                <div class="empty-state-4d">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <h3>Belum Ada Aktivitas</h3>
                    <p>Mulai kirim banding untuk melihat aktivitas</p>
                </div>
            `;
        } else {
            container.innerHTML = recent.map(h => `
                <div class="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                    <div>
                        <p class="text-white font-medium">${h.phone}</p>
                        <p class="text-gray-500 text-sm">${formatDate(h.created_at)}</p>
                    </div>
                    <div>${getStatusBadge(h.status)}</div>
                </div>
            `).join('');
        }

        // Update badges
        const senderBadge = document.getElementById('senderBadge');
        const historyBadge = document.getElementById('historyBadge');
        if (senderBadge) senderBadge.textContent = senders.length || 0;
        if (historyBadge) historyBadge.textContent = history.length || 0;

    } catch (error) {
        showToast('Gagal memuat dashboard', 'error');
    }
}