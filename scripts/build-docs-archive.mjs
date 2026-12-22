// Packages the optional PDF manuals into release/MultiGo-Neo-<version>-docs.zip.
//
// The PDFs are print editions of the Markdown manuals that already ship with the
// app (README.md, Features.md, Tutorial.md, Reference.md). They are deliberately
// NOT part of the installer, portable exe or web build: at full resolution they
// were ~35 MB of a ~1 MB web build and about a third of the installed payload.
// Shipping them as a separate download keeps the app small while the Help menu can still open
// them once this archive is extracted next to the app (or the portable exe).
//
//   node scripts/build-docs-archive.mjs [outputDir]
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createZip } from './zip-lib.mjs'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const PDF_DOCUMENTS = ['README.pdf', 'Features.pdf', 'Tutorial.pdf', 'Reference.pdf']
export const DOCS_NOTE_NAME = 'PDF-Manuals.txt'

const docsNote = `MultiGo Neo - PDF manuals (optional download)
==============================================

This archive contains the print editions of the manuals:
  README.pdf       full manual
  Features.pdf     feature register
  Tutorial.pdf     beginner tutorial
  Reference.pdf    command reference

They are not included in the installer, the portable executable or the web
build, to keep those downloads small. The same manuals are included
with every build as Markdown (.md) files, readable in any text editor, and the
PDFs can always be opened directly from this archive.

To open them from the Help menu (README (PDF), Features (PDF), Tutorial (PDF),
Reference (PDF)):

  * Installed Windows app: extract the four PDFs into the folder that contains
    MultiGo Neo.exe, normally
      %LOCALAPPDATA%\\Programs\\MultiGo Neo
  * Portable Windows exe: extract the four PDFs next to the portable
    MultiGo-Neo-<version>-portable.exe.
  * Browser build: extract the four PDFs into the folder that contains
    index.html.

The Help menu looks for the PDFs beside the app (or the portable exe) every time
it opens one, so no restart is needed after extracting them. If they are not
there yet, the app points you to the Releases page where this archive is
published:

  https://github.com/lots/my-MultiGoNeo/releases
`

/**
 * @param {object} [options]
 * @param {string} [options.root] project root containing the PDFs and package.json
 * @param {string} [options.outDir] directory for the zip (defaults to <root>/release)
 * @param {string} [options.version] version used in the archive name
 * @param {boolean} [options.log] print a one-line summary (default true)
 * @returns {Promise<{ zipPath: string, files: string[], bytes: number }>}
 */
export async function buildDocsArchive({ root = projectRoot, outDir, version, log = true } = {}) {
  const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'))
  const archiveVersion = version ?? pkg.version
  const targetDir = outDir ?? path.join(root, 'release')
  const files = PDF_DOCUMENTS.filter((name) => existsSync(path.join(root, name)))
  if (files.length === 0) {
    throw new Error(`No PDF manuals found in ${root}. Generate them with "node scripts/build-docs-pdf.mjs" first.`)
  }

  const entries = []
  for (const name of files) {
    const full = path.join(root, name)
    entries.push({ name, data: await fs.readFile(full), date: (await fs.stat(full)).mtime })
  }
  entries.push({ name: DOCS_NOTE_NAME, data: Buffer.from(docsNote, 'utf8'), date: new Date() })

  await fs.mkdir(targetDir, { recursive: true })
  const zipPath = path.join(targetDir, `MultiGo-Neo-${archiveVersion}-docs.zip`)
  const archive = createZip(entries)
  await fs.writeFile(zipPath, archive)
  if (log) {
    console.log(
      `Docs archive: ${path.relative(root, zipPath)} (${(archive.length / 1024 / 1024).toFixed(2)} MB, ${files.length} PDFs)`,
    )
  }
  return { zipPath, files, bytes: archive.length }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2] ? path.resolve(process.argv[2]) : undefined
  await buildDocsArchive({ outDir })
}
