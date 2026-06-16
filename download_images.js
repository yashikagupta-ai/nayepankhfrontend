import fs from 'fs';
import https from 'https';
import path from 'path';

const downloads = [
  {
    url: 'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=312431651444566',
    filename: 'src/assets/about_volunteer.jpg'
  },
  {
    url: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3196722838363276163',
    filename: 'src/assets/youth_empowerment.jpg'
  },
  {
    url: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3049641254947477610',
    filename: 'src/assets/every_smile.jpg'
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    };
    
    https.get(url, options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
        // Handle redirect
        download(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  for (const item of downloads) {
    console.log(`Downloading ${item.url} to ${item.filename}...`);
    try {
      await download(item.url, item.filename);
      console.log(`Successfully downloaded ${item.filename}`);
    } catch (err) {
      console.error(`Error downloading ${item.filename}:`, err.message);
    }
  }
}

run();
