require('dotenv').config();

const express = require('express');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', async (req, res) => {
    try {
        const [barang] = await db.query(
            'SELECT * FROM barang ORDER BY id ASC'
        );

        res.render('index', { barang });
    } catch (error) {
        console.error(error);
        res.status(500).send('Gagal mengambil data barang');
    }
});

app.post('/barang/tambah', async (req, res) => {
    try {
        const { nama_barang, kategori, stok, harga } = req.body;

        if (
            !nama_barang?.trim() ||
            !kategori?.trim() ||
            !stok ||
            !harga ||
            !Number.isInteger(Number(stok)) ||
            !Number.isFinite(Number(harga)) ||
            Number(stok) < 0 ||
            Number(harga) < 0
        ) {
            return res.status(400).send('Data barang tidak valid');
        }

        await db.execute(
            'INSERT INTO barang (nama_barang, kategori, stok, harga) VALUES (?, ?, ?, ?)',
            [nama_barang, kategori, stok, harga]
        );

        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Gagal menambahkan barang');
    }
});

app.get('/barang/edit/:id', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM barang WHERE id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).send('Barang tidak ditemukan');
        }

        res.render('edit', { barang: rows[0] });
    } catch (error) {
        res.status(500).send('Gagal mengambil data barang');
    }
});

app.post('/barang/edit/:id', async (req, res) => {
    try {
        const { nama_barang, kategori, stok, harga } = req.body;

        if (
            !nama_barang?.trim() ||
            !kategori?.trim() ||
            !stok ||
            !harga ||
            !Number.isInteger(Number(stok)) ||
            !Number.isFinite(Number(harga)) ||
            Number(stok) < 0 ||
            Number(harga) < 0
        ) {
            return res.status(400).send('Data barang tidak valid');
        }

        await db.execute(
            'UPDATE barang SET nama_barang = ?, kategori = ?, stok = ?, harga = ? WHERE id = ?',
            [nama_barang, kategori, stok, harga, req.params.id]
        );

        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Gagal mengedit barang');
    }
});

app.post('/barang/hapus/:id', async (req, res) => {
    try {
        await db.execute(
            'DELETE FROM barang WHERE id = ?',
            [req.params.id]
        );

        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Gagal menghapus barang');
    }
});

async function startServer() {
    try {
        await db.query('SELECT 1');

        console.log('Koneksi MySQL berhasil!');

        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Koneksi database gagal:', error.message);
    }
}

startServer();