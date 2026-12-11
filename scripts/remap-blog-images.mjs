import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const pathMap = {
  '/images/blog/deltaforce-chams-esp.webp': '/images/blog/deltaforce-chams-esp.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-aimbot-combat.webp': '/images/blog/deltaforce-aimbot-combat.webp',
  '/images/blog/deltaforce-radar-esp.webp': '/images/blog/deltaforce-radar-esp.webp',
  '/images/blog/deltaforce-aimbot-stairs.webp': '/images/blog/deltaforce-aimbot-stairs.webp',
  '/images/blog/deltaforce-chams-esp.webp': '/images/blog/deltaforce-chams-esp.webp',
  '/images/blog/deltaforce-radar-esp.webp': '/images/blog/deltaforce-radar-esp.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-box-esp-indoor.webp': '/images/blog/deltaforce-box-esp-indoor.webp',
  '/images/blog/deltaforce-wallhack-courtyard.webp': '/images/blog/deltaforce-wallhack-courtyard.webp',
  '/images/blog/deltaforce-box-esp-indoor.webp': '/images/blog/deltaforce-box-esp-indoor.webp',
  '/images/blog/deltaforce-wallhack-courtyard.webp': '/images/blog/deltaforce-wallhack-courtyard.webp',
  '/images/blog/deltaforce-chams-esp.webp': '/images/blog/deltaforce-chams-esp.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-aimbot-combat.webp': '/images/blog/deltaforce-aimbot-combat.webp',
  '/images/blog/deltaforce-radar-esp.webp': '/images/blog/deltaforce-radar-esp.webp',
  '/images/blog/deltaforce-aimbot-stairs.webp': '/images/blog/deltaforce-aimbot-stairs.webp',
  '/images/blog/deltaforce-chams-esp.webp': '/images/blog/deltaforce-chams-esp.webp',
  '/images/blog/deltaforce-radar-esp.webp': '/images/blog/deltaforce-radar-esp.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-esp-boxes.webp': '/images/blog/deltaforce-esp-boxes.webp',
  '/images/blog/deltaforce-box-esp-indoor.webp': '/images/blog/deltaforce-box-esp-indoor.webp',
  '/images/blog/deltaforce-wallhack-courtyard.webp': '/images/blog/deltaforce-wallhack-courtyard.webp',
  '/images/blog/deltaforce-box-esp-indoor.webp': '/images/blog/deltaforce-box-esp-indoor.webp',
  '/images/blog/deltaforce-wallhack-courtyard.webp': '/images/blog/deltaforce-wallhack-courtyard.webp',
  '/images/blog/deltaforce-aimbot-stairs.webp': '/images/blog/deltaforce-aimbot-stairs.webp',
  '/images/blog/deltaforce-wallhack-courtyard.webp': '/images/blog/deltaforce-wallhack-courtyard.webp',
  '/images/blog/deltaforce-radar-esp.webp': '/images/blog/deltaforce-radar-esp.webp',
  '/images/blog/deltaforce-aimbot-combat.webp': '/images/blog/deltaforce-aimbot-combat.webp',
  '/images/blog/deltaforce-aimbot-stairs.webp': '/images/blog/deltaforce-aimbot-stairs.webp',
};

const metaBySrc = {
  '/images/blog/deltaforce-chams-esp.webp': {
    alt: 'Delta Force Warfare cheat overlay during a Delta Force match',
    caption: 'Ranked overlay',
  },
  '/images/blog/deltaforce-esp-boxes.webp': {
    alt: 'Delta Force match gameplay with purple ESP overlay highlighting opponents on the map',
    caption: 'Purple ESP overlay',
  },
  '/images/blog/deltaforce-aimbot-combat.webp': {
    alt: 'Delta Force purple cheat overlay active during a live match on PC',
    caption: 'Match overlay',
  },
  '/images/blog/deltaforce-radar-esp.webp': {
    alt: 'Delta Force Operations gameplay with cheat overlays on the map',
    caption: 'Party gameplay',
  },
  '/images/blog/deltaforce-aimbot-stairs.webp': {
    alt: 'Delta Force cheat gameplay overlay showing assists during a match on the map',
    caption: 'Pitch gameplay',
  },
  '/images/blog/deltaforce-box-esp-indoor.webp': {
    alt: 'Delta Force Operations cheat menu open on Matchday with purple UI panels',
    caption: 'Operations menu',
  },
  '/images/blog/deltaforce-wallhack-courtyard.webp': {
    alt: 'Delta Force cheat utility menu showing helper tools and toggles',
    caption: 'Utility tools',
  },
};

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
      walk(full, out);
    } else if (/\.(ts|astro|mjs|js)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

let filesChanged = 0;
for (const file of walk(root)) {
  let text = fs.readFileSync(file, 'utf8');
  const original = text;
  for (const [from, to] of Object.entries(pathMap)) {
    text = text.split(from).join(to);
  }
  if (text !== original) {
    fs.writeFileSync(file, text);
    filesChanged += 1;
    console.log('paths', path.relative(root, file));
  }
}

function syncAlts(filePath) {
  let text = fs.readFileSync(filePath, 'utf8');
  for (const [src, meta] of Object.entries(metaBySrc)) {
    const esc = escapeRegExp(src);
    const altEsc = escapeRegExp(meta.alt);
    text = text.replace(
      new RegExp(`(image:\\s*"${esc}",\\s*\\n\\s*imageAlt:\\s*")[^"]*(")`, 'g'),
      `$1${meta.alt}$2`,
    );
    text = text.replace(
      new RegExp(`(image:\\s*'${esc}',\\s*\\n\\s*imageAlt:\\s*')[^']*(')`, 'g'),
      `$1${meta.alt}$2`,
    );
    text = text.replace(
      new RegExp(`(src:\\s*"${esc}",\\s*alt:\\s*")[^"]*(")`, 'g'),
      `$1${meta.alt}$2`,
    );
    text = text.replace(
      new RegExp(`(src:\\s*'${esc}',\\s*alt:\\s*')[^']*(')`, 'g'),
      `$1${meta.alt}$2`,
    );
    text = text.replace(
      new RegExp(`(src:\\s*"${esc}",\\s*alt:\\s*"${altEsc}",\\s*caption:\\s*")[^"]*(")`, 'g'),
      `$1${meta.caption}$2`,
    );
    text = text.replace(
      new RegExp(`(src:\\s*'${esc}',\\s*alt:\\s*'${altEsc}',\\s*caption:\\s*')[^']*(')`, 'g'),
      `$1${meta.caption}$2`,
    );
    // gameplayImages style: src then alt on own fields
    text = text.replace(
      new RegExp(`(src:\\s*'${esc}',\\s*\\n\\s*alt:\\s*')[^']*(')`, 'g'),
      `$1${meta.alt}$2`,
    );
    text = text.replace(
      new RegExp(`(src:\\s*"${esc}",\\s*\\n\\s*alt:\\s*")[^"]*(")`, 'g'),
      `$1${meta.alt}$2`,
    );
  }
  fs.writeFileSync(filePath, text);
  console.log('alts', path.relative(root, filePath));
}

syncAlts(path.join(root, 'src/data/blog/posts.ts'));
syncAlts(path.join(root, 'src/data/gameplayImages.ts'));
syncAlts(path.join(root, 'src/i18n/en.ts'));
syncAlts(path.join(root, 'src/config/seo.ts'));

console.log(`Done. Path remaps in ${filesChanged} files.`);
