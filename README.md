##DEV ABUNSE X AI 😭☝

# ANAK KONTOL JANGAN DI SEBAR BANGSAT CAPE KONTOL 

# WhatsApp Banding System Premium 🚀

## Fitur Lengkap
✅ Login dengan Username/Email  
✅ Register dengan Google  
✅ Dashboard 4D Futuristik  
✅ Manajemen Sender (CRUD)  
✅ Submit Banding ke support@support.whatsapp.com  
✅ History dengan Search  
✅ Profile User  
✅ Dark Mode  
✅ Responsive Mobile  
✅ Glassmorphism 4D  
✅ Animasi Halus  

## Teknologi
- HTML5 + TailwindCSS
- Vanilla JavaScript
- Netlify Functions (Serverless)
- NeDB (Database)
- JWT Authentication
- BCrypt + AES Encryption
- Nodemailer (SMTP Gmail)

## Deploy ke Netlify

1. Fork/Clone repository ini
2. Upload ke Netlify
3. Set Environment Variables:
   - `JWT_SECRET`
   - `ENCRYPTION_KEY`
4. Deploy!

## Cara Penggunaan

### Register
1. Buka website
2. Klik "Daftar Sekarang"
3. Isi form registrasi
4. Login dengan akun baru

### Tambah Sender
1. Buka menu "Add Sender"
2. Isi Nama, Email Gmail, dan App Password
3. Klik Simpan

### Kirim Banding
1. Buka menu "Submit Banding"
2. Pilih Sender
3. Masukkan Nomor WhatsApp
4. Tulis Pesan
5. Klik Kirim

## Struktur Database
- `users`: { id, name, username, email, password, created_at, provider }
- `senders`: { id, user_id, sender_name, gmail, app_password_encrypted, created_at }
- `history`: { id, user_id, sender_id, phone, message, status, created_at }

## Lisensi
MIT