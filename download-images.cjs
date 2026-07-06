/* eslint-disable */
const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream/promises');

const destinationsDir = path.join(__dirname, 'public', 'images', 'destinations');
const universitiesDir = path.join(__dirname, 'public', 'images', 'universities');

fs.mkdirSync(destinationsDir, { recursive: true });
fs.mkdirSync(universitiesDir, { recursive: true });

const download = async (url, dest) => {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  });
  
  if (!response.ok) {
    throw new Error(`Failed to get '${url}' (${response.status})`);
  }
  
  const file = fs.createWriteStream(dest);
  await pipeline(response.body, file);
};

const imagesToDownload = [
  // Destinations
  { url: "https://images.unsplash.com/photo-1513635269975-5969336cd1dc?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'uk.jpg') },
  { url: "https://images.unsplash.com/photo-1550850839-8dc894ed385a?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'us.jpg') },
  { url: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'canada.jpg') },
  { url: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'australia.jpg') },
  { url: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'germany.jpg') },
  { url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'singapore.jpg') },
  { url: "https://images.unsplash.com/photo-1596422846543-75c6fc18a52b?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'malaysia.jpg') },
  { url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=60", path: path.join(destinationsDir, 'uae.jpg') },

  // University Campuses
  { url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'ucl-campus.jpg') },
  { url: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'mit-campus.jpg') },
  { url: "https://images.unsplash.com/photo-1581362072978-149021a8d052?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'toronto-campus.jpg') },
  { url: "https://images.unsplash.com/photo-1590402241902-698f98634848?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'melbourne-campus.jpg') },
  { url: "https://images.unsplash.com/photo-1629814696209-4f4fac24bb09?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'tum-campus.jpg') },
  { url: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&auto=format&fit=crop&q=60", path: path.join(universitiesDir, 'nus-campus.jpg') },

  // University Logos
  { url: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/University_College_London_logo.svg/256px-University_College_London_logo.svg.png", path: path.join(universitiesDir, 'ucl-logo.png') },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/256px-MIT_logo.svg.png", path: path.join(universitiesDir, 'mit-logo.png') },
  { url: "https://upload.wikimedia.org/wikipedia/en/thumb/0/04/Utoronto_coa.svg/256px-Utoronto_coa.svg.png", path: path.join(universitiesDir, 'toronto-logo.png') },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/University_of_Melbourne_crest.svg/256px-University_of_Melbourne_crest.svg.png", path: path.join(universitiesDir, 'melbourne-logo.png') },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Technische_Universit%C3%A4t_M%C3%BCnchen_Logo.svg/256px-Technische_Universit%C3%A4t_M%C3%BCnchen_Logo.svg.png", path: path.join(universitiesDir, 'tum-logo.png') },
  { url: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b9/National_University_of_Singapore_logo_2021.svg/256px-National_University_of_Singapore_logo_2021.svg.png", path: path.join(universitiesDir, 'nus-logo.png') },
];

async function main() {
  console.log("Starting download...");
  for (const img of imagesToDownload) {
    try {
      await download(img.url, img.path);
      console.log(`Downloaded ${path.basename(img.path)}`);
    } catch (e) {
      console.error(`Failed to download ${img.url}: ${e.message}`);
    }
  }
}

main();
