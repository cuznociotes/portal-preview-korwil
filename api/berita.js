export default async function handler(req, res) {
  const { id } = req.query;

  const GAS_URL = "https://script.google.com/macros/s/AKfycbxnQgZloHXSfa_L87QfUclmJW5loC1nsPuHLRQ_viCDYzE34Gns2DwZH5v2cXddCwAh6g/exec";
  const targetUrl = `${GAS_URL}?berita=${encodeURIComponent(id || '')}`;

  let title = "Korwilcam Kedungreja";
  let description = "Baca berita kegiatan terbaru.";
  let image = "";

  try {
    const response = await fetch(`${GAS_URL}?mode=meta&id=${encodeURIComponent(id || '')}`, {
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const data = await response.json();
    if (data.title) title = data.title;
    if (data.description) description = data.description;
    if (data.image) image = data.image;
  } catch (e) {
    // Fallback jika gagal mengambil data
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
  res.status(200).send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <meta property="og:type" content="article">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta http-equiv="refresh" content="0;url=${targetUrl}">
  <script>window.location.replace("${targetUrl}");</script>
</head>
<body>
  <p>Membuka berita... <a href="${targetUrl}">Klik di sini jika tidak berpindah otomatis.</a></p>
</body>
</html>`);
}
