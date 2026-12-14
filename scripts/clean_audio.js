import fs from 'fs';
import path from 'path';

const audioDir = path.resolve(process.cwd(), 'public', 'audio');
if (fs.existsSync(audioDir)) {
  const files = fs.readdirSync(audioDir);
  for (const file of files) {
    if (file.endsWith('.mp3')) {
      fs.unlinkSync(path.join(audioDir, file));
    }
  }
  console.log(`Cleaned generated .mp3 assets in ${audioDir}`);
} else {
  console.log('No public/audio directory found; nothing to clean.');
}
