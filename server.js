// server.js — Backend Node.js untuk koneksi ke Oracle XE
// Jalankan dengan: node server.js

const express = require('express');
const oracledb = require('oracledb');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ─── Sajikan file HTML/CSS/JS web tiket kamu ───────────────
// Ganti path di bawah sesuai lokasi folder tiket-kereta di komputermu
app.use(express.static(path.join(__dirname, 'tiket-kereta')));

// ─── Konfigurasi Koneksi Oracle ────────────────────────────
const dbConfig = {
  user: 'sys',           // ganti jika pakai user lain
  password: 'lorenpth06',  // ← GANTI dengan password Oracle XE kamu
  connectString: 'localhost:1521/XE',
  privilege: oracledb.SYSDBA
};

// ─── Helper: jalankan query Oracle ─────────────────────────
async function queryDB(sql, params = []) {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(sql, params, { outFormat: oracledb.OUT_FORMAT_OBJECT });
    return result;
  } finally {
    if (connection) await connection.close();
  }
}

// ═══════════════════════════════════════════════════════════
//  API ENDPOINTS
// ═══════════════════════════════════════════════════════════

// ── GET /api/kereta ─────────────────────────────────────────
// Ambil semua jadwal kereta dari database
app.get('/api/kereta', async (req, res) => {
  try {
    const result = await queryDB(`
      SELECT ID_KERETA, NAMA_KERETA, KELAS, KOTA_ASAL, KOTA_TUJUAN,
             JAM_BERANGKAT, JAM_TIBA, HARGA, KURSI_TERSEDIA
      FROM JADWAL_KERETA
      ORDER BY ID_KERETA
    `);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/kereta/cari?dari=Jakarta&tujuan=Surabaya ───────
// Cari kereta berdasarkan rute
app.get('/api/kereta/cari', async (req, res) => {
  const { dari, tujuan } = req.query;
  if (!dari || !tujuan) {
    return res.status(400).json({ success: false, error: 'Parameter dari dan tujuan wajib diisi' });
  }
  try {
    const result = await queryDB(`
      SELECT ID_KERETA, NAMA_KERETA, KELAS, KOTA_ASAL, KOTA_TUJUAN,
             JAM_BERANGKAT, JAM_TIBA, HARGA, KURSI_TERSEDIA
      FROM JADWAL_KERETA
      WHERE UPPER(KOTA_ASAL) = UPPER(:dari)
        AND UPPER(KOTA_TUJUAN) = UPPER(:tujuan)
        AND KURSI_TERSEDIA > 0
    `, [dari, tujuan]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST /api/pesan ─────────────────────────────────────────
// Simpan pemesanan baru ke database
app.post('/api/pesan', async (req, res) => {
  const { nama, email, noHp, idKereta, tglKeberangkatan, jumlahPenumpang } = req.body;

  if (!nama || !email || !idKereta || !tglKeberangkatan) {
    return res.status(400).json({ success: false, error: 'Data tidak lengkap' });
  }

  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    // 1. Cek kereta ada dan kursi cukup
    const cekKereta = await connection.execute(
      `SELECT HARGA, KURSI_TERSEDIA FROM JADWAL_KERETA WHERE ID_KERETA = :id`,
      [idKereta], { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    if (cekKereta.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Kereta tidak ditemukan' });
    }
    const kereta = cekKereta.rows[0];
    const jml = jumlahPenumpang || 1;
    if (kereta.KURSI_TERSEDIA < jml) {
      return res.status(400).json({ success: false, error: 'Kursi tidak mencukupi' });
    }

    // 2. Simpan atau temukan penumpang
    let idPenumpang;
    const cekPenumpang = await connection.execute(
      `SELECT ID_PENUMPANG FROM PENUMPANG WHERE LOWER(EMAIL) = LOWER(:email)`,
      [email], { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    if (cekPenumpang.rows.length > 0) {
      idPenumpang = cekPenumpang.rows[0].ID_PENUMPANG;
    } else {
      const seqPenumpang = await connection.execute(`SELECT SEQ_PENUMPANG.NEXTVAL AS ID FROM DUAL`);
      idPenumpang = seqPenumpang.rows[0][0];
      await connection.execute(
        `INSERT INTO PENUMPANG (ID_PENUMPANG, NAMA_LENGKAP, EMAIL, NO_HP) VALUES (:id, :nama, :email, :hp)`,
        [idPenumpang, nama, email, noHp || '-']
      );
    }

    // 3. Buat kode booking unik
    const kodeBooking = 'KAI' + Date.now().toString().slice(-6);
    const totalHarga = kereta.HARGA * jml;

    // 4. Simpan pemesanan
    const seqPesan = await connection.execute(`SELECT SEQ_PEMESANAN.NEXTVAL AS ID FROM DUAL`);
    const idPemesanan = seqPesan.rows[0][0];
    await connection.execute(`
      INSERT INTO PEMESANAN (ID_PEMESANAN, ID_PENUMPANG, ID_KERETA, TGL_PESAN, TGL_KEBERANGKATAN, JML_PENUMPANG, TOTAL_HARGA, STATUS)
      VALUES (:idPesan, :idPnp, :idKrt, SYSDATE, TO_DATE(:tgl,'YYYY-MM-DD'), :jml, :total, 'AKTIF')
    `, [idPemesanan, idPenumpang, idKereta, tglKeberangkatan, jml, totalHarga]);

    // 5. Kurangi kursi tersedia
    await connection.execute(
      `UPDATE JADWAL_KERETA SET KURSI_TERSEDIA = KURSI_TERSEDIA - :jml WHERE ID_KERETA = :id`,
      [jml, idKereta]
    );

    await connection.commit();

    res.json({
      success: true,
      data: {
        kodeBooking,
        idPemesanan,
        totalHarga,
        message: 'Pemesanan berhasil disimpan ke database!'
      }
    });

  } catch (err) {
    if (connection) await connection.rollback();
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ── GET /api/riwayat?email=xxx ──────────────────────────────
// Ambil riwayat pemesanan berdasarkan email
app.get('/api/riwayat', async (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ success: false, error: 'Parameter email wajib diisi' });
  }
  try {
    const result = await queryDB(`
      SELECT
        p.ID_PEMESANAN,
        pn.NAMA_LENGKAP,
        k.NAMA_KERETA,
        k.KELAS,
        k.KOTA_ASAL || ' ke ' || k.KOTA_TUJUAN  AS RUTE,
        k.JAM_BERANGKAT,
        k.JAM_TIBA,
        TO_CHAR(p.TGL_KEBERANGKATAN, 'DD Mon YYYY') AS TGL_BERANGKAT,
        p.JML_PENUMPANG,
        p.TOTAL_HARGA,
        p.STATUS,
        TO_CHAR(p.TGL_PESAN, 'DD Mon YYYY HH24:MI') AS TGL_PESAN
      FROM PEMESANAN p
      JOIN PENUMPANG pn ON p.ID_PENUMPANG = pn.ID_PENUMPANG
      JOIN JADWAL_KERETA k ON p.ID_KERETA = k.ID_KERETA
      WHERE LOWER(pn.EMAIL) = LOWER(:email)
      ORDER BY p.TGL_PESAN DESC
    `, [email]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/riwayat/semua ──────────────────────────────────
// Ambil SEMUA riwayat (untuk admin)
app.get('/api/riwayat/semua', async (req, res) => {
  try {
    const result = await queryDB(`
      SELECT
        p.ID_PEMESANAN,
        pn.NAMA_LENGKAP,
        pn.EMAIL,
        k.NAMA_KERETA,
        k.KELAS,
        k.KOTA_ASAL || ' ke ' || k.KOTA_TUJUAN  AS RUTE,
        TO_CHAR(p.TGL_KEBERANGKATAN, 'DD Mon YYYY') AS TGL_BERANGKAT,
        p.JML_PENUMPANG,
        p.TOTAL_HARGA,
        p.STATUS,
        TO_CHAR(p.TGL_PESAN, 'DD Mon YYYY HH24:MI') AS TGL_PESAN
      FROM PEMESANAN p
      JOIN PENUMPANG pn ON p.ID_PENUMPANG = pn.ID_PENUMPANG
      JOIN JADWAL_KERETA k ON p.ID_KERETA = k.ID_KERETA
      ORDER BY p.TGL_PESAN DESC
    `);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Jalankan server ─────────────────────────────────────────
const PORT = 3000;
app.listen(3000, '0.0.0.0', () => {
  console.log('');
  console.log('✅ Server berjalan di http://localhost:' + PORT);
  console.log('📋 API tersedia:');
  console.log('   GET  /api/kereta');
  console.log('   GET  /api/kereta/cari?dari=Jakarta&tujuan=Surabaya');
  console.log('   POST /api/pesan');
  console.log('   GET  /api/riwayat?email=xxx');
  console.log('   GET  /api/riwayat/semua');
  console.log('');
});