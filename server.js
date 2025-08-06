// server.js
const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors()); // Permetti richieste da frontend
app.use(express.json());

app.post('/extract-video', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL mancante' });

    // Fai richiesta alla pagina
    const response = await axios.get(url);
    const html = response.data;

    // Carica HTML con cheerio
    const $ = cheerio.load(html);

    // Esempio: estrai il link video da un tag <video> o da script (da adattare al sito)
    // Supponiamo che il video sia in <video> tag
    const videoSrc = $('video source').attr('src');

    if (!videoSrc) {
      return res.status(404).json({ error: 'Video non trovato' });
    }

    res.json({ video: videoSrc });
  } catch (error) {
    res.status(500).json({ error: 'Errore server', details: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server avviato su http://localhost:${PORT}`));
