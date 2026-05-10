const API = 'http://localhost:3000/api';

let keretaTerpilih = null;
let jumlahPenumpang = 1;
let tanggalDipilih = '';
let dataKeretaDB = [];

// 1. INISIALISASI
window.onload = async () => {
  const today = new Date().toISOString().split('T')[0];
  const elTanggal = document.getElementById('tanggal');
  if (elTanggal) {
    elTanggal.min = today;
    elTanggal.value = today;
  }

  try {
    const res = await fetch(`${API}/kereta`);
    const json = await res.json();
    if (json.success) {
      dataKeretaDB = json.data;
      isiDropdownKota(json.data);
    }
  } catch (e) {
    console.warn('Server belum aktif, periksa node server.js');
  }
};

function isiDropdownKota(data) {
  const kota = new Set();
  data.forEach(k => {
    kota.add(k.KOTA_ASAL);
    kota.add(k.KOTA_TUJUAN);
  });
  const sorted = [...kota].sort();
  ['dari', 'tujuan'].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = '<option value="">-- Pilih Kota --</option>';
    sorted.forEach(k => {
      const opt = document.createElement('option');
      opt.value = k; opt.textContent = k;
      sel.appendChild(opt);
    });
  });
}

function swapKota() {
  const dari = document.getElementById('dari');
  const tujuan = document.getElementById('tujuan');
  [dari.value, tujuan.value] = [tujuan.value, dari.value];
}

// 2. CARI KERETA
async function cariKereta() {
  const dari = document.getElementById('dari').value;
  const tujuan = document.getElementById('tujuan').value;
  tanggalDipilih = document.getElementById('tanggal').value;
  jumlahPenumpang = parseInt(document.getElementById('penumpang').value) || 1;

  if (!dari || !tujuan || !tanggalDipilih) {
    alert('⚠️ Lengkapi semua kolom!'); return;
  }

  const container = document.getElementById('listKereta');
  const section = document.getElementById('hasilSection');
  section.style.display = 'block';
  container.innerHTML = '<p>🔍 Mencari kereta...</p>';

  try {
    const res = await fetch(`${API}/kereta/cari?dari=${encodeURIComponent(dari)}&tujuan=${encodeURIComponent(tujuan)}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error);

    const hasil = json.data.map(k => ({
      id: k.ID_KERETA, nama: k.NAMA_KERETA, kelas: k.KELAS,
      dari: k.KOTA_ASAL, tujuan: k.KOTA_TUJUAN,
      berangkat: k.JAM_BERANGKAT, tiba: k.JAM_TIBA,
      harga: k.HARGA, kursiTersedia: k.KURSI_TERSEDIA
    }));
    tampilkanHasil(hasil, tanggalDipilih);
  } catch (e) {
    container.innerHTML = '<p>❌ Gagal mengambil data rute.</p>';
  }
}

function tampilkanHasil(list, tanggal) {
  const container = document.getElementById('listKereta');
  if (list.length === 0) {
    container.innerHTML = `<p>😔 Tidak ada kereta.</p>`; return;
  }
  container.innerHTML = list.map(k => `
    <div class="kereta-card">
      <div class="info-kiri">
        <h3>${k.nama}</h3>
        <span style="color: var(--accent-neon); font-size: 0.9rem;">${k.kelas}</span>
      </div>
      <div style="text-align: center;">
        <div style="font-weight: bold; font-size: 1.2rem;">${k.berangkat}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">${k.dari}</div>
      </div>
      <div style="text-align: center;">
        <div style="font-weight: bold; font-size: 1.2rem;">${k.tiba}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">${k.tujuan}</div>
      </div>
      <div class="info-harga" style="text-align: right;">
        <div style="color: var(--accent-orange); font-weight: bold; font-size: 1.2rem; margin-bottom: 5px;">
            Rp ${k.harga.toLocaleString('id-ID')}
        </div>
        <button class="btn-pilih" onclick="pilihKereta(${k.id})">Pilih →</button>
      </div>
    </div>
  `).join('');
}

// 3. PROSES PESAN
function pilihKereta(id) {
  keretaTerpilih = dataKeretaDB.find(k => k.ID_KERETA === id);
  if (!keretaTerpilih) return;
  document.getElementById('totalBayar').innerHTML = `Total: Rp ${(keretaTerpilih.HARGA * jumlahPenumpang).toLocaleString()}`;
  document.getElementById('modalPesan').style.display = 'flex';
}

function tutupModal() { 
    document.getElementById('modalPesan').style.display = 'none';
    document.getElementById('modalTiket').style.display = 'none';
}

async function konfirmasiPesan() {
  const nama = document.getElementById('namaLengkap').value;
  const email = document.getElementById('emailPenumpang').value;
  const telp = document.getElementById('teleponPenumpang').value;
  const nik = document.getElementById('nikPenumpang').value;

  if(!nama || !nik || !email) { alert("Lengkapi data penumpang!"); return; }

  try {
    const res = await fetch(`${API}/pesan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama, email, noHp: telp,
        idKereta: keretaTerpilih.ID_KERETA,
        tglKeberangkatan: tanggalDipilih,
        jumlahPenumpang
      })
    });
    const json = await res.json();
    
    if (json.success) {
      document.getElementById('modalPesan').style.display = 'none';
      
      // TEMPLATE TIKET PROFESIONAL UNTUK PDF
      document.getElementById('isiTiket').innerHTML = `
        <div style="text-align: left; color: black; background: white; padding: 20px; font-family: sans-serif;">
            <div style="border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
                <h2 style="margin:0;">E-TICKET KA17</h2>
                <span style="font-weight: bold; color: #666;">ASLI / ORIGINAL</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div>
                    <label style="font-size: 0.8rem; color: #777; display: block;">KODE BOOKING</label>
                    <strong style="font-size: 1.5rem; color: #FF9F1C;">${json.data.kodeBooking}</strong>
                </div>
                <div>
                    <label style="font-size: 0.8rem; color: #777; display: block;">TANGGAL BERANGKAT</label>
                    <strong style="font-size: 1.1rem;">${tanggalDipilih}</strong>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div>
                    <label style="font-size: 0.8rem; color: #777; display: block;">NAMA PENUMPANG</label>
                    <strong style="text-transform: uppercase;">${nama}</strong>
                </div>
                <div>
                    <label style="font-size: 0.8rem; color: #777; display: block;">NOMOR IDENTITAS (NIK)</label>
                    <strong>${nik}</strong>
                </div>
            </div>

            <div style="border-top: 1px solid #eee; padding-top: 15px; margin-bottom: 20px;">
                <label style="font-size: 0.8rem; color: #777; display: block;">KERETA & KELAS</label>
                <strong>${keretaTerpilih.NAMA_KERETA} (${keretaTerpilih.KELAS})</strong>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 2px dashed #ddd; padding-top: 15px;">
                <div>
                    <label style="font-size: 0.8rem; color: #777; display: block;">TOTAL PEMBAYARAN</label>
                    <strong style="font-size: 1.4rem;">Rp ${json.data.totalHarga.toLocaleString()}</strong>
                </div>
                <div style="font-family: 'Courier New', monospace; letter-spacing: 3px; font-weight: bold; font-size: 1.2rem;">
                    *${json.data.kodeBooking}*
                </div>
            </div>
            <p style="font-size: 0.7rem; color: #999; margin-top: 20px; text-align: center;">
                Simpan tiket ini sebagai bukti boarding yang sah. Terima kasih telah memilih KA17.
            </p>
        </div>
      `;
      document.getElementById('modalTiket').style.display = 'flex';
    } else {
      alert("Gagal: " + json.error);
    }
  } catch (e) { alert("Error koneksi ke server"); }
}

// 4. RIWAYAT & CETAK
async function lihatRiwayat() {
  const emailInput = document.getElementById('emailCek');
  const container = document.getElementById('hasilRiwayat');
  if (!emailInput || !container) return;
  const email = emailInput.value.trim();

  if (!email) { alert("Masukkan email!"); return; }
  container.innerHTML = "⏳ Loading...";

  try {
    const res = await fetch(`${API}/riwayat?email=${encodeURIComponent(email)}`);
    const json = await res.json();
    if (json.success && json.data.length > 0) {
      let html = `<table border="1" style="width:100%; border-collapse: collapse; color:black; background:white; margin-top:10px;">
                  <tr style="background:#f4f4f4">
                    <th style="padding:10px">Kode</th>
                    <th style="padding:10px">Kereta</th>
                    <th style="padding:10px">Rute</th>
                    <th style="padding:10px">Tanggal</th>
                  </tr>`;
      json.data.forEach(r => {
        html += `<tr>
                    <td style="padding:10px; text-align:center; font-weight:bold;">${r.KODE_BOOKING || '#'+r.ID_PEMESANAN}</td>
                    <td style="padding:10px">${r.NAMA_KERETA}</td>
                    <td style="padding:10px">${r.RUTE}</td>
                    <td style="padding:10px; text-align:center;">${r.TGL_BERANGKAT}</td>
                 </tr>`;
      });
      html += `</table>`;
      container.innerHTML = html;
    } else {
      container.innerHTML = "<p style='color:white; margin-top:10px;'>❌ Tidak ada riwayat untuk email ini.</p>";
    }
  } catch (e) { container.innerHTML = "Gagal mengambil data."; }
}

function cetakTiket() {
    window.print();
}
