// ===== PROFILE FUNCTIONS =====

async function loadProfile() {
    try {
        const user = getUser();
        if (!user) return;

        document.getElementById('profileAvatar').textContent = (user.name || user.username || 'U').charAt(0).toUpperCase();
        document.getElementById('profileName').textContent = user.name || user.username;
        document.getElementById('profileUsername').textContent = '@' + (user.username || 'user');
        document.getElementById('profileEmail').textContent = user.email || '-';
        document.getElementById('profileDate').textContent = user.created_at ? formatDate(user.created_at) : '-';

        const [senders, history] = await Promise.all([
            apiCall('/sender/list'),
            apiCall('/history/get')
        ]);

        document.getElementById('profileTotalSender').textContent = senders.length || 0;
        document.getElementById('profileTotalBanding').textContent = history.length || 0;
    } catch (error) {
        showToast('Gagal memuat profile', 'error');
    }
}