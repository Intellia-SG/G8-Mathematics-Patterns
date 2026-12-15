import fs from 'fs';
import path from 'path';

const audioDir = path.resolve(process.cwd(), 'public', 'assets', 'audio');
if (fs.existsSync(audioDir)) {
  for (const file of fs.readdirSync(audioDir)) {
    if (file.endsWith('.mp3')) fs.unlinkSync(path.join(audioDir, file));
  }
  console.log(`Cleaned generated .mp3 assets in ${audioDir}`);
} else {
  console.log('No public/assets/audio directory found; nothing to clean.');
}
