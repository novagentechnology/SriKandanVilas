const https = require('https');

const imageUpdates = [
  {
    target: 'images/idli_vada.jpg',
    newUrl: 'https://drive.google.com/file/d/19Gb3RlSmXR871avfHWvTE4UORXESEQEQ/view?usp=sharing'
  },
  {
    target: 'images/story_dosa.jpg',
    newUrl: 'https://drive.google.com/file/d/1H0W6lMQ6qGMf9EALkHPaJODiB-zfKiRX/view?usp=sharing'
  },
  {
    target: 'images/ghee_dosa.jpg',
    newUrl: 'https://drive.google.com/file/d/1bnpOCsTCqtwAT6NIMnwDI_R1_j8N00Yn/view?usp=sharing'
  },
  {
    target: 'images/story_puttu.jpg',
    newUrl: 'https://drive.google.com/file/d/1Czp1XoRBOZvMc1BLhJB2r9f8NE5PKKWY/view?usp=sharing'
  },
  {
    target: 'images/story_feast.jpg',
    newUrl: 'https://drive.google.com/file/d/1RtR5QBV-0t9_5cYCZTXxhGX6VrPGK__z/view?usp=sharing'
  },
  {
    target: 'images/gallery_koththu.jpg',
    newUrl: 'https://drive.google.com/file/d/1jFYKbv0BTquJEhFCUAeCeSExFUBB2SAg/view?usp=sharing'
  },
  {
    target: 'images/filter_coffee.jpg',
    newUrl: 'https://drive.google.com/file/d/1j9WEN7YlYQDKgc95FT2PfIbD7WEKtYoo/view?usp=sharing'
  },
  {
    target: 'images/chicken_keema_dosa.jpg',
    newUrl: 'https://drive.google.com/file/d/1u6iQpeRLO6_5XUiBiUaDOY9WKlnTs33E/view?usp=sharing'
  }
];

function patchImage(item) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ data: { image: item.newUrl } });
    const encodedTarget = encodeURIComponent(item.target);
    const options = {
      hostname: 'sheetdb.io',
      path: `/api/v1/bn6f6pggiikm5/image/${encodedTarget}?sheet=menu`,
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve({ target: item.target, status: res.statusCode, result: json });
        } catch (e) {
          resolve({ target: item.target, status: res.statusCode, raw: body });
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function run() {
  console.log(`Starting update of ${imageUpdates.length} image groups in Google Sheet...`);
  for (const item of imageUpdates) {
    console.log(`Updating '${item.target}' => Google Drive URL...`);
    const res = await patchImage(item);
    console.log(`  -> Status: ${res.status}, Response:`, res.result || res.raw);
    await new Promise(r => setTimeout(r, 600));
  }
  console.log('All image groups successfully processed!');
}

run().catch(console.error);
