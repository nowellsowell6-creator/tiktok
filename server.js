const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path'); // TAMBAHAN 1: Biar pinter baca folder
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// TAMBAHAN 2: Agar saat buka localhost:3000, file index.html yg muncul
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- Route Download (SAMA SEPERTI SEBELUMNYA) ---
app.post('/download', async (req, res) => {
    const { url } = req.body; 

    if (!url) {
        return res.status(400).json({ success: false, message: 'Mana link-nya?' });
    }

    console.log("Sedang memproses link:", url);

    const options = {
        method: 'GET',
        url: 'https://tiktok-downloader-download-tiktok-videos-without-watermark.p.rapidapi.com/vid/index',
        params: { url: url },
       // ... kode atas ...
        headers: {
            // UBAH JADI INI:
            // Kita suruh server baca dari brankas Vercel (Environment Variable)
            // Kalau di laptop (local), dia pakai kunci cadangan di sebelah kanan '||'
            'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || 'b3864d2365mshc8344755aeda9c4p1c197bjsn37c6ea817743', 
            'X-RapidAPI-Host': 'tiktok-downloader-download-tiktok-videos-without-watermark.p.rapidapi.com'
        }
// ... kode bawah ...
    };

    try {
        const response = await axios.request(options);
        const dataVideo = response.data;

        res.json({
            success: true,
            video_no_wm: dataVideo.video[0], 
            cover: dataVideo.cover,
            description: dataVideo.description
        });

    } catch (error) {
        console.error("Waduh error:", error);
        res.status(500).json({ success: false, message: 'Gagal mengambil video.' });
    }m
});

app.listen(PORT, () => {
    console.log(`>>> Server siap! Buka browser dan ketik: http://localhost:${PORT}`);
});