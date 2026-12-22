'use strict';

// The PDF manuals are a separate, optional download. These checks guard the
// packaging side: no PDF may slip back into the installer/web payload, and the
// docs archive must still contain the four manuals plus the usage note.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

let count = 0;
function test(name, callback) {
  callback();
  count += 1;
  console.log(`ok ${count} - ${name}`);
}

async function main() {
  const builderConfig = require('../electron-builder.config.js');
  const extraFileNames = builderConfig.extraFiles.map((entry) => path.basename(entry.to || entry.from || ''));
  const webSource = fs.readFileSync(path.join(root, 'scripts', 'build-web-portable.mjs'), 'utf8');
  const archive = await import('../scripts/build-docs-archive.mjs');

  test('installer payload no longer lists PDF manuals', () => {
    const pdfs = extraFileNames.filter((name) => /\.pdf$/i.test(name));
    assert.deepEqual(pdfs, []);
    assert.ok(extraFileNames.includes('README.md'), 'Markdown manual should stay bundled');
    assert.ok(extraFileNames.includes('Features.md'), 'Markdown feature register should stay bundled');
  });

  test('web build no longer copies PDF manuals into the zip', () => {
    assert.ok(!/['"]README\.pdf['"]/.test(webSource), 'build-web-portable.mjs still names README.pdf');
    assert.ok(!/['"]Features\.pdf['"]/.test(webSource), 'build-web-portable.mjs still names Features.pdf');
  });

  test('docs archive builder knows the four manuals', () => {
    assert.deepEqual(archive.PDF_DOCUMENTS, ['README.pdf', 'Features.pdf', 'Tutorial.pdf', 'Reference.pdf']);
    assert.equal(archive.DOCS_NOTE_NAME, 'PDF-Manuals.txt');
  });

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'multigo-docs-test-'));
  try {
    const docs = await archive.buildDocsArchive({ root, outDir: tmp, version: '0.0.0-test', log: false });
    assert.equal(path.basename(docs.zipPath), 'MultiGo-Neo-0.0.0-test-docs.zip');
    assert.equal(docs.files.length, 4);
    assert.ok(docs.bytes > 0);
    const zip = fs.readFileSync(docs.zipPath);
    assert.equal(zip.readUInt32LE(0), 0x04034b50);
    for (const name of [...archive.PDF_DOCUMENTS, archive.DOCS_NOTE_NAME]) {
      assert.ok(zip.includes(Buffer.from(name, 'utf8')), `zip is missing ${name}`);
    }
    console.log(`   docs archive: ${(docs.bytes / 1024 / 1024).toFixed(2)} MB for ${docs.files.length} PDFs`);
  } finally {
    await fsp.rm(tmp, { recursive: true, force: true });
  }

  console.log(`\n${count} docs-archive checks passed`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
