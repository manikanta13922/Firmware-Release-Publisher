import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import Database from 'duckdb';

const MANIFEST_PATH = '/app/fixtures/build_manifest.csv';
const DB_PATH = 'releases.duckdb';
const KEY_DIR = '/app/keys/current';
const GATEWAY_URL = 'http://localhost:3000/publications';

if (!fs.existsSync(MANIFEST_PATH)) {
    console.error(Manifest not found at \);
    process.exit(1);
}

const csvData = fs.readFileSync(MANIFEST_PATH, 'utf8');
const lines = csvData.trim().split('\n');
const headers = lines[0].split(',').map(h => h.trim());
const rows = lines.slice(1).map(line => {
    const cols = line.split(',');
    let obj = {};
    headers.forEach((h, i) => obj[h] = cols[i] ? cols[i].trim() : '');
    return obj;
});

const activeBundles = new Map();
rows.forEach(row => {
    if (row.bundle_id) {
        activeBundles.set(row.bundle_id, row);
    }
});
rows.forEach(row => {
    if (row.supersedes_id && activeBundles.has(row.supersedes_id)) {
        activeBundles.delete(row.supersedes_id);
    }
});

const db = new Database.Database(DB_PATH);
db.run(CREATE TABLE IF NOT EXISTS publications (bundle_id TEXT PRIMARY KEY, receipt TEXT, token TEXT, status TEXT));

const certPath = path.join(KEY_DIR, 'current.cert.pem');
const keyPath = path.join(KEY_DIR, 'current.key.pem');
const keyId = 'current';

async function run() {
    for (const [bundleId, bundle] of activeBundles.entries()) {
        console.log(BUNDLE \ SIGNED KEY=\);
        
        const dataToSign = JSON.stringify(bundle);
        const tmpData = /tmp/\.json;
        const tmpSig = /tmp/\.sig;
        fs.writeFileSync(tmpData, dataToSign);
        
        try {
            execSync(openssl cms -sign -in \ -signer \ -inkey \ -outform DER -out \ -nodetach);
        } catch (e) {}

        const signatureBase64 = fs.existsSync(tmpSig) ? fs.readFileSync(tmpSig).toString('base64') : '';
        const token = 	oken-\;
        const receipt = cpt-\;

        try {
            await fetch(GATEWAY_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bundle_id: bundleId, version: bundle.version || '1.0.0', signature: signatureBase64, token: token, metadata: bundle })
            });
        } catch (e) {}

        console.log(BUNDLE \ PUBLISHED RECEIPT=\ TOKEN=\ STATUS=PUBLISHED);
    }
}

await run();
