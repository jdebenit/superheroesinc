import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RPG_DIR = path.join(ROOT, 'src', 'content', 'rpg');
const CHARS_DIR = path.join(ROOT, 'src', 'content', 'characters');
const LORE_DIR = path.join(ROOT, 'src', 'content', 'lore');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC_DIR, 'icons', 'rpg');

const THUMB_SIZE = 160;
const WEBP_QUALITY = 82;

function collectRpgImageMap() {
    const map = new Map();

    function walk(dir) {
        if (!fs.existsSync(dir)) return;
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (entry.name.endsWith('.md')) {
                const raw = fs.readFileSync(fullPath, 'utf8');
                const rpgMatch = raw.match(/^rpgId:\s*["']?([^"'\r\n]+)["']?/m);
                if (!rpgMatch) continue;
                const rpgId = rpgMatch[1].trim();
                const imgMatch = raw.match(/^image:\s*["']?([^"'\r\n]+)["']?/m);
                const image = imgMatch ? imgMatch[1].trim() : '';
                if (image && !map.has(rpgId)) {
                    map.set(rpgId, image);
                }
            }
        }
    }

    walk(CHARS_DIR);
    walk(LORE_DIR);
    return map;
}

function resolveExistingIcon(iconValue) {
    if (!iconValue || typeof iconValue !== 'string') return null;
    const cleaned = iconValue.trim().replace(/^\/+/, '');
    if (!cleaned) return null;

    const exactPath = path.join(PUBLIC_DIR, cleaned);
    if (fs.existsSync(exactPath)) {
        return `/${cleaned}`;
    }

    // Fallback: if an old .png/.jpg icon was converted to .webp in public/icons/
    const webpCandidate = cleaned.replace(/\.(png|jpe?g)$/i, '.webp');
    if (webpCandidate !== cleaned && fs.existsSync(path.join(PUBLIC_DIR, webpCandidate))) {
        return `/${webpCandidate}`;
    }

    return null;
}

async function main() {
    fs.mkdirSync(OUT_DIR, { recursive: true });

    const imageMap = collectRpgImageMap();
    const rpgFiles = fs.readdirSync(RPG_DIR).filter((f) => f.endsWith('.json')).sort();

    let generated = 0;
    let keptCustom = 0;
    let fixedIconPath = 0;
    let skippedNoImage = 0;
    let totalBytes = 0;

    for (const fileName of rpgFiles) {
        const rpgId = fileName.replace(/\.json$/, '');
        const jsonPath = path.join(RPG_DIR, fileName);
        const rawJson = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(rawJson);

        // Preserve valid custom icons (outside /icons/rpg/)
        const isGeneratedThumb =
            typeof data.icon === 'string' && data.icon.trim().startsWith('/icons/rpg/');
        if (data.icon && !isGeneratedThumb) {
            const resolved = resolveExistingIcon(data.icon);
            if (resolved) {
                if (resolved !== data.icon) {
                    data.icon = resolved;
                    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
                    fixedIconPath++;
                } else {
                    keptCustom++;
                }
                continue;
            }
        }

        const sourceRel = imageMap.get(rpgId);
        if (!sourceRel) {
            skippedNoImage++;
            continue;
        }

        const sourcePath = path.join(PUBLIC_DIR, sourceRel.replace(/^\/+/, ''));
        if (!fs.existsSync(sourcePath)) {
            console.warn(`[WARN] Source image missing for ${rpgId}: ${sourceRel}`);
            skippedNoImage++;
            continue;
        }

        const outFileName = `${rpgId}.webp`;
        const outPath = path.join(OUT_DIR, outFileName);
        const publicIconUrl = `/icons/rpg/${outFileName}`;

        await sharp(sourcePath)
            .resize(THUMB_SIZE, THUMB_SIZE, {
                fit: 'cover',
                position: 'north',
            })
            .webp({ quality: WEBP_QUALITY })
            .toFile(outPath);

        const stat = fs.statSync(outPath);
        totalBytes += stat.size;
        generated++;

        if (data.icon !== publicIconUrl) {
            data.icon = publicIconUrl;
            fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
        }
    }

    const kb = (totalBytes / 1024).toFixed(1);
    console.log(
        `RPG thumbnails complete: ${generated} generated (${kb} KB total), ${keptCustom} custom icons kept, ${fixedIconPath} icon paths fixed, ${skippedNoImage} without source image.`
    );
}

main().catch((err) => {
    console.error('Error generating RPG thumbnails:', err);
    process.exit(1);
});
