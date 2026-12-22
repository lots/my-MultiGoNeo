'use strict'

// electron-builder configuration.
//
// The `build` block in package.json stays the single source of truth; this file
// adds the `beforeBuild` hook (which cannot be expressed in JSON), the packaged
// documentation and the optional bundled study records.

const fs = require('node:fs')
const path = require('node:path')

const pkg = require('./package.json')

// Manual, feature register and beginner tutorial, copied to the install root so
// they are available offline beside MultiGo Neo.exe.
//
// The PDF print editions are deliberately NOT copied: they are a multi-MB
// optional download, far bigger than the ~1 MB web build (at full resolution
// they were ~35 MB). They are published as the separate MultiGo-Neo-<version>-docs.zip (see
// afterAllArtifactBuild below) and the Help menu opens them when that archive
// is extracted beside the app. The Markdown manuals stay bundled.
const documentationFiles = ['README.md', 'Features.md', 'Tutorial.md', 'Reference.md', 'MultiGo-Neo-icon.png']
  .filter((file) => fs.existsSync(path.join(__dirname, file)))

// Local SGF study records. The folder is git-ignored, so a clean clone or CI
// build simply omits it; a local build picks up whatever is there at build time.
// Rebuilding is all that is needed to refresh the bundled files.
const bundledSgfSource = path.join(__dirname, 'AQ', 'sgf', '十三路打谱操')
const extraFiles = [
  ...documentationFiles.map((file) => ({ from: path.join(__dirname, file), to: file })),
  ...(fs.existsSync(bundledSgfSource)
    ? [{ from: bundledSgfSource, to: 'sgf/十三路打谱操' }]
    : []),
]

if (documentationFiles.length > 0) {
  console.log(`[electron-builder] bundling documentation: ${documentationFiles.join(', ')}`)
}
if (fs.existsSync(bundledSgfSource)) {
  console.log(`[electron-builder] bundling SGF records from ${path.relative(__dirname, bundledSgfSource)}`)
}

module.exports = {
  ...pkg.build,
  extraFiles,
  // Maximum 7-Zip compression for the installer and portable payload.
  compression: 'maximum',
  // Electron ships 55 locale packs (~44 MB). The app's own English/Chinese UI is
  // translated in renderer code, so Chromium only needs the English locale.
  electronLanguages: ['en-US'],
  async afterPack(context) {
    // This is the stock Electron default-app stub, not part of MultiGo Neo. The
    // packaged app loads resources/app.asar instead.
    const stub = path.join(context.appOutDir, 'resources', 'default_app.asar')
    fs.rmSync(stub, { force: true })
  },
  async afterAllArtifactBuild(buildResult) {
    // Attach the optional PDF manuals as their own download. Returning the path
    // lets electron-builder publish it alongside the installer, portable exe
    // and web zip.
    const { buildDocsArchive } = await import('./scripts/build-docs-archive.mjs')
    const docs = await buildDocsArchive({ root: __dirname, outDir: buildResult.outDir, version: pkg.version })
    return [docs.zipPath]
  },
  async beforeBuild() {
    const runtimeDependencies = Object.keys(pkg.dependencies || {})
    if (runtimeDependencies.length > 0) {
      throw new Error(
        `MultiGo Neo now has runtime dependencies (${runtimeDependencies.join(', ')}). ` +
          'Remove this beforeBuild override so electron-builder bundles them into the app.'
      )
    }
    return false
  },
}
