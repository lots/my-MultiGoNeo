# ![MultiGo Neo app icon](MultiGo-Neo-icon.png) MultiGo Neo <span class="doc-version">Version 1.1.43</span>

MultiGo Neo is a **tree-based Go SGF editor/player** for the desktop. Its functional
reference is [`lots/my-Sabaki`](https://github.com/lots/my-Sabaki) — a study fork of
Sabaki 0.60.2 — and the design and reference material it was built from is kept in
[`study/`](study/README.md).

This is the **core SGF editor milestone** of the migration: game tree and variations,
lossless SGF, comments, the full markup toolset, and the fork's coloured-line/dim extensions
are implemented. A Sabaki-derived **GTP engine layer** now sits alongside them: attach GNU Go
or KataGo, generate moves, stream analysis into the board overlay and Engine tab, and drive
the engine from a GTP console. **Play → Estimate / Score** (Japanese or Chinese) marks dead
stones, shades ownership and writes the result to `RE`. Alternate file formats and the remaining
MultiGo/Sabaki features are planned for later phases.

The renderer also ports seven interaction ideas from BesoGo: **variation badges**, **per-tool
hover ghosts**, **deterministic stone textures**, **CSS-split board themes**, **responsive
portrait layout**, **position-path links** and **zero-JS data-attribute embeds**. Recent
additions cover **FF[4] move and non-move logging** in the Message panel, a **seven-file recent
list**, compact **pass** nodes in the game tree and the **四4** coordinate system. The View and
Options menus now use compact dropdowns, and the toolbar **Coords / Nums** labels are white and
bold when active, dimmed when off.

The **1.1.43 build** fixes starting `.cmd`-shim engines from installed paths containing spaces
(including `MultiGo Neo\resources\engines\gnugo.cmd` and `katago.cmd`). The **1.1.42 build** adds **KataGo 1.18.2 CUDA** as the fourth configured engine alongside
GNU Go 3.8, Fuego 1.1 and Pachi 12.50. The **1.1.41 build** adds a hover/focus **mini goban preview** for Game Tree nodes and
Variations rows, customizable **menu shortcuts** under Preferences, and optional PDF manuals as
a separate docs archive. The **1.1.40 build** adds **View → Minimum Layout**, makes **Reset Panel Layout** restore the full
workspace preset, and moves **Responsive Layout** to **Options → Preferences → Other**. The
**1.1.39 build** adds **View → Show Toolbar** and groups display, board, zoom and panel
commands into submenus. The **1.1.38 build** expands **File → Export** with variations, configurable diagrams, branch
diagrams, node names, numbered stones, table move lists and Markdown bundles; adds **View → Show
Edit Comment**; and clarifies the **Time limit (s)** label. The 1.1.37 build adds **File → Export**
for game records in HTML and PDF, and fixes Erase for Drago point-only `LB` markers. The 1.1.36 build extends Erase to markers, lines, arrows and dim
areas, with drag-selection erasing. The 1.1.35 build turns the empty margin around the goban into
previous/next navigation.
The 1.1.34 build adds the **Toggle Black/White** turn button before Pass, **B/W** labels on the
stone buttons, a movable separator in vertical mode and the corrected **Ctrl+1** colour toggle. The
1.1.33 build keeps menu popups visible on phones and narrow windows, where the scrolling bars would
otherwise clip them; tap-to-open is verified in mobile emulation. The 1.1.32 build makes the menu
and tool bars switch automatically to one-row scrolling on phones and very narrow windows. The 1.1.31 build keeps each player's bowl
fixed to their seat when the board is flipped or rotated. The 1.1.30 build adds the **Hor./Ver.** button to the View
toolbar and its Customize Toolbar checklist. The 1.1.29 build adds the **Hor./Ver.** workspace switch and puts the app icon
and version number in every documentation title. The 1.1.28 build adds **Rotate Clockwise, Flip
Horizontally, Flip Vertically and Reset Board** to the View toolbar, with new icons and checkboxes
in **Options → Customize Toolbar → View Toolbar…**. The 1.1.27 build adds Play and View toolbars under Customize, with Auto Play, Pass,
Delete, Estimate, Score, Zoom Out/In and Full Screen. The 1.1.26 build moves the toolbar
customization entries under a real **Options → Customize Toolbar** submenu, matching MultiGo’s
menu path. The 1.1.25 build adds the per-toolbar checklists and moves toolbar icons into editable
SVG files under `src/assets/icons/`, rebuilt with `npm run icons:build`. The 1.1.24 build makes
**Advanced the single menu home** by removing the duplicated Edit/Tools entries. The 1.1.23 build
restores the **Advanced** menu with switch colours, hide all stones, bulk comment/property
deletion, set move number, branch up/down, marker/White-first toggles and SGF clipboard commands.
The 1.1.22 build adds **Reference.md/Reference.pdf**, a command-by-command lookup covering every
menu, toolbar, shortcut, dialog and mode, plus detailed help for **Flatten Current Variation** and
**Clear Node Markup**. The 1.1.21 build adds the **Basic** board theme modelled on MultiGo 4.4.4's
initial board, glass stones and Windows-grey chrome. The 1.1.20 build fixes **bowl sides after
swapping player seats**: the bottom player's bowl now sits on their right, the top player's on
their left. The 1.1.19 build lets each Sidebar part be hidden or shown independently from the View
menu. The 1.1.18 build allows **multiple running instances** on Windows and in the browser, with a
**File → New Window** command. The 1.1.17 build names the right-hand **Sidebar** and its parts. The
1.1.16 build adds a **Scrolling mode** for the menu and tool bars, an alternative to their wrapping
mode. The 1.1.15 build tightens the grey menu bar from 49 px to **36 px**. The 1.1.14 build adds
**PDF editions** of the README, Features register and Tutorial, and the Help menu opens those
PDFs; 1.1.13 added the Help links and 1.1.12 packaged the Markdown manuals with the installer,
portable build and web folder. The 1.1.11 build added click-to-toggle **double-size coordinates**.
The 1.1.10 build repackaged 1.1.9 with no application changes. 1.1.9 added the **phone/portrait
layout** with a maximized board, compact Info and Message strips, hidden bowls and a full-width
goban. It keeps the 1.1.7 **editable node names** and the 1.1.8 one-step portable web folder and
`web.zip`. The 1.1.6 build added the configurable **SGF size limit**, bundled the 13×13 study
records and introduced the web download. It keeps the 1.1.5 **main-branch tree layout** and the
Sabaki-derived **GTP engine layer**, Sabaki-style **scoring territory** with **Play → Estimate /
Score**, live captured-stone bowls and small-board edge fixes. The 1.1.2 release brought
**Reload-in-place**, **multi-file branch import**, **PNG board export**, the **UNSAVED** guard,
display-only **board rotation/flips**, **native fullscreen** and one shared lighter icon.

A tabulated register of the requested features and the notable extras is in
[Features.md](Features.md). The command lookup is [Reference.md](Reference.md). New to the app?
[Tutorial.md](Tutorial.md) walks through opening a game, replaying it, trying a variation, saving,
scoring and exporting a picture.

MultiGo Neo reads and writes **FF[4]** and adds a documented **modified-FF[4]** colour layer
(coloured `AR`/`LN` lines and `SBKDD` dim colours — see
[Modified FF[4]](#modified-ff4)). The board ships in **five themes**, previewed on 13×13
boards [below](#board-themes-and-responsive-layout).

![MultiGo Neo with a variation tree and the five-stone setup](preview/preview.png)

## What is implemented

### Version 1.1.43

Released 2026-12-31. The Windows artifacts are `MultiGo-Neo-1.1.43-setup.exe` and
`MultiGo-Neo-1.1.43-portable.exe`, plus `MultiGo-Neo-1.1.43-web.zip` for the browser build.
The optional PDF manuals are published separately as `MultiGo-Neo-1.1.43-docs.zip`.

- **Engine launch fix for installed paths with spaces** — `.cmd` shims are now passed to
  `cmd.exe` with one correct outer quote around the complete command line. Previously the
  installed `...\MultiGo Neo\resources\engines\gnugo.cmd` path was split at the space and the
  engine exited with code 1. GNU Go 3.8 and KataGo 1.18.2 CUDA now attach and generate moves
  from the installed location; a Windows regression test covers the quoting.

### Version 1.1.42

Released 2026-12-31. The Windows artifacts are `MultiGo-Neo-1.1.42-setup.exe` and
`MultiGo-Neo-1.1.42-portable.exe`, plus `MultiGo-Neo-1.1.42-web.zip` for the browser build.
The optional PDF manuals are published separately as `MultiGo-Neo-1.1.42-docs.zip`.

- **KataGo 1.18.2 CUDA as the fourth engine** — the default `engines/engines.json` now lists
  GNU Go 3.8, Fuego 1.1, Pachi 12.50 and KataGo 1.18.2 CUDA. The KataGo entry uses `katago.cmd`
  with model `b28fd3.bin.gz`; its GTP handshake reports KataGo 1.18.2, protocol version 2.
  KataGo supports `kata-analyze`; the 19×19 model is the intended analysis engine.

### Version 1.1.41

Released 2026-12-22. The Windows artifacts are `MultiGo-Neo-1.1.41-setup.exe` and
`MultiGo-Neo-1.1.41-portable.exe`, plus `MultiGo-Neo-1.1.41-web.zip` for the browser build.
The optional PDF manuals are published separately as `MultiGo-Neo-1.1.41-docs.zip`.

- **Mini goban branch preview** — hover or keyboard-focus a **Game Tree** node or a **Variations**
  row to see a floating board for that node/branch. The latest move has a red ring, the current
  node and main board do not change, and native hover tooltips are suppressed while the preview is
  visible. Enable/disable under **View → Board Display → Show Mini Goban**; default shortcut
  **`Ctrl+Shift+M`**.
- **Customizable menu shortcuts** — **Options → Preferences… → Shortcuts** lists 22 menu commands.
  Click a shortcut and press a new combination; search, reset one or all, clear with Backspace, and
  cancel capture with Escape. Conflicts and reserved shortcuts are rejected; labels in menus and
  the Keyboard Shortcuts help update automatically, and changes persist. Navigation, typing,
  function-key and tool shortcuts remain fixed.
- **Smaller downloads** — the four PDF manuals are no longer packed into the installer, portable
  exe or web zip. They ship as the optional `MultiGo-Neo-<version>-docs.zip` (with downscaled
  screenshots, about 6.4 MB); the Markdown manuals stay bundled. **Help → Get PDF Manuals…** opens
  the Releases page, and extracting the archive beside the app, the portable exe or `index.html`
  makes the existing Help → `README (PDF)` / `Features (PDF)` / `Tutorial (PDF)` /
  `Reference (PDF)` entries work as before.

### Version 1.1.40

Released 2026-12-21. The Windows artifacts are `MultiGo-Neo-1.1.40-setup.exe` and
`MultiGo-Neo-1.1.40-portable.exe`, plus `MultiGo-Neo-1.1.40-web.zip` for the browser build.

- **View → Minimum Layout** — one command hides the toolbar, edit-comment field, Node Name,
  Variations and Messages; keeps Info Tabs (Comment) and the Game Tree visible; and enters full
  screen. The rendered comment remains visible.
- **View → Reset Panel Layout** — restores the normal toolbar, editor, panels and default splitters,
  and exits full screen when it was entered by Minimum Layout.
- **Responsive Layout moved** — the setting is now a checkbox under **Options → Preferences… →
  Other**, rather than a View menu item.

### Version 1.1.39

Released 2026-12-19. The Windows artifacts are `MultiGo-Neo-1.1.39-setup.exe` and
`MultiGo-Neo-1.1.39-portable.exe`, plus `MultiGo-Neo-1.1.39-web.zip` for the browser build.

- **View → Show Toolbar** — check or uncheck the main toolbar. The workspace reclaims the height
  when hidden, and the choice is remembered.
- **Grouped View menu** — shorter, easier-to-scan submenus: **Board Display**, **Board**, **Zoom**
  and **Panels**. Existing display/board/zoom/panel commands and shortcuts remain available inside
  them.

### Version 1.1.38

Released 2026-12-19. The Windows artifacts are `MultiGo-Neo-1.1.38-setup.exe` and
`MultiGo-Neo-1.1.38-portable.exe`, plus `MultiGo-Neo-1.1.38-web.zip` for the browser build.

- **Export Game controls** — include variations, set the diagram interval in moves (0 = only
  final positions and branch points), force diagrams at branching nodes, and include node names.
- **Numbered diagram stones** — each stone placed since the previous diagram on that branch carries
  its move number; earlier numbers are not repeated.
- **Markdown bundle** — Export Game can produce a ZIP containing `markdown/<game>.md` and
  `markdown/diagrams/*.svg`.
- **Move list table** — Black and White columns are paired by move number, with separate tables
  for variations. **Include move list** is off by default.
- **View → Show Edit Comment** — hides/shows only the comment edit textarea; the rendered comment
  remains visible. The setting is remembered, and Edit Node Comment restores the editor.
- **Time limit (s)** — the game-info `TM` field is now labelled unambiguously.

### Version 1.1.37

Released 2026-12-12. The Windows artifacts are `MultiGo-Neo-1.1.37-setup.exe` and
`MultiGo-Neo-1.1.37-portable.exe`, plus `MultiGo-Neo-1.1.37-web.zip` for the browser build.

- **File → Export** — exports a game record as a standalone **HTML** document or opens the print
  dialog for **PDF**. Options include game information, comments and the move list; the export
  contains the current board diagram and the main line up to the current node.
- **Drago point-only LB markers** — Erase now recognises `LB[][aa][ab]...` point-only label values
  as well as normal `point:text` labels, and removes empty `LB[]` values. A full-board erase now
  leaves no stray `LB` property.

### Version 1.1.36

Released 2026-12-10. The Windows artifacts are `MultiGo-Neo-1.1.36-setup.exe` and
`MultiGo-Neo-1.1.36-portable.exe`, plus `MultiGo-Neo-1.1.36-web.zip` for the browser build.

- **Erase covers every drawing artifact** — the Edit-mode Erase tool now removes stones, point
  markers, labels, lines, arrows and dim areas. If several artifacts share the point, they are
  removed together.
- **Drag erase** — press, drag and release to select a rectangle. All stones, markers and labels
  inside are erased; lines/arrows crossing the rectangle and dim areas overlapping it are removed.
  A translucent selection rectangle previews the area while dragging.

### Version 1.1.35

Released 2026-12-10. The Windows artifacts are `MultiGo-Neo-1.1.35-setup.exe` and
`MultiGo-Neo-1.1.35-portable.exe`, plus `MultiGo-Neo-1.1.35-web.zip` for the browser build.

- **Empty-margin navigation** — clicking the empty board-pane space makes it useful:
  - **Left** or **above** the goban → previous node on the current branch.
  - **Right** or **below** the goban → next node (first child).
- Bowls, seat labels, buttons and the goban itself keep their normal behaviour; scoring and the
  picture-selection dialog ignore margin navigation.

### Version 1.1.34

Released 2026-12-03. The Windows artifacts are `MultiGo-Neo-1.1.34-setup.exe` and
`MultiGo-Neo-1.1.34-portable.exe`, plus `MultiGo-Neo-1.1.34-web.zip` for the browser build.

- **Toggle Black/White** — a new **main-toolbar** button directly before **Pass** switches who
  plays next (writes `PL`). It is enabled in **Play mode** and disabled in **Edit mode**. Its icon
  is the diagonal white/black pair from MultiGo 4.
- **B / W letters** — the Add black stone and Add white stone icons now carry **B** and **W** so
  they remain distinguishable at toolbar size.
- **Ctrl+1 repeats as a colour toggle** — `Ctrl+1` selects Black when another tool is active;
  pressing `Ctrl+1` again while a stone tool is active alternates Black ↔ White. This is separate
  from the turn toggle above.
- **Movable vertical splitter** — when the right-hand Sidebar moves below the goban, the separator
  line above it can be dragged (or moved with the arrow keys) to trade height between the goban and
  the lower panels. The percentage is remembered and Reset Panel Layout restores 72%.

![Main toolbar Toggle Black/White before Pass and B/W stone buttons](preview/preview-toolbar-toggle-turn.png)

### Version 1.1.33

Released 2026-11-29. The Windows artifacts are `MultiGo-Neo-1.1.33-setup.exe` and
`MultiGo-Neo-1.1.33-portable.exe`, plus `MultiGo-Neo-1.1.33-web.zip` for the browser build.

- **Menu popups stay visible when the bars scroll** — with the one-row scrolling bars, the menu
  bar is a scroll container, and a dropdown anchored inside it could be clipped away on phones
  and narrow windows: tapping **File** opened nothing visible. Popups are anchored to the viewport
  in scrolling mode, and opening one temporarily disables the bar's clipping, so the dropdown
  opens below the bar.
- **Phone tap test** — a 390×844 mobile-emulation tap on **File** and a tap on the partially
  visible **Options** trigger both open a dropdown fully inside the viewport.
- The 1.1.32 automatic one-row bars and all earlier fixes remain.

### Version 1.1.32

Released 2026-11-29. The Windows artifacts are `MultiGo-Neo-1.1.32-setup.exe` and
`MultiGo-Neo-1.1.32-portable.exe`, plus `MultiGo-Neo-1.1.32-web.zip` for the browser build.

- **Automatic one-row scrolling bars** — at **820 px or narrower**, the menu bar and main toolbar
  switch to Scrolling mode automatically. Each stays exactly one row high and scrolls
  horizontally, reclaiming the former wrapping rows for the goban. This applies to the Electron
  window and to a narrow browser.
- Wider windows keep the remembered **Wrapping/Scrolling** choice from **View → Scroll Menu and
  Tool Bars**. That toggle is disabled while the automatic narrow-screen mode is active.

### Version 1.1.31

Released 2026-11-29. The Windows artifacts are `MultiGo-Neo-1.1.31-setup.exe` and
`MultiGo-Neo-1.1.31-portable.exe`, plus `MultiGo-Neo-1.1.31-web.zip` for the browser build.

- **Bowls stay with the players** — when the board is flipped horizontally, flipped vertically or
  rotated, the **BLACK** and **WHITE** seat labels and their bowls no longer move. The bottom
  player's bowl remains at their lower-right, and the top player's remains at their right beside
  the top edge. Board transforms now redraw only the stones and marks.

### Version 1.1.30

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.30-setup.exe` and
`MultiGo-Neo-1.1.30-portable.exe`, plus `MultiGo-Neo-1.1.30-web.zip` for the browser build.

- **View toolbar toggle** — **View → Hor./Ver.** now also has a toolbar button after Toggle Full
  Screen. It uses a new `toggle-layout` SVG icon and reflects the current orientation through its
  pressed state.
- **Customize Toolbar** — **Options → Customize Toolbar → View Toolbar…** lists the new button,
  so it can be hidden or restored like the other View buttons.
- The full Toggle_layout vector source stays in
  `button/main-toolbar/view/toggle-layout/source/Toggle_layout.svg`.

### Version 1.1.29

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.29-setup.exe` and
`MultiGo-Neo-1.1.29-portable.exe`, plus `MultiGo-Neo-1.1.29-web.zip` for the browser build.

- **Hor./Ver. switch** — **View → Hor./Ver.** forces the workspace into a horizontal
  (board-left, Sidebar-right) or vertical (board-top, Sidebar-below) layout. Checking it means
  vertical; unchecking returns to horizontal. The state is remembered. Re-enabling **Responsive
  Layout** restores automatic width-based orientation.
- **Documentation titles** — every manual title now leads with the app icon and shows the
  current version in the heading itself, in addition to the metadata line.

### Version 1.1.28

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.28-setup.exe` and
`MultiGo-Neo-1.1.28-portable.exe`, plus `MultiGo-Neo-1.1.28-web.zip` for the browser build.

- **View toolbar expanded** — it now has Zoom Out, Zoom In, **Rotate Clockwise**, **Flip
  Horizontally**, **Flip Vertically**, **Reset Board** and Toggle Full Screen, all with toolbar
  icons.
- **Options → Customize Toolbar → View Toolbar…** lists all seven buttons, so each can be hidden
  or restored independently; Reset All restores them.
- The rotate/flip/reset buttons use the existing View commands and shortcuts (`G` resets).
- **App icon** now uses `asset/MultiGo-Neo-classic.ico` — the single black stone on the classic
  goban background — for the app, installer and portable exe.

### Version 1.1.27

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.27-setup.exe` and
`MultiGo-Neo-1.1.27-portable.exe`, plus `MultiGo-Neo-1.1.27-web.zip` for the browser build.

- **Play and View toolbars** added to **Options → Customize Toolbar**:
  - **Play Toolbar** — Auto Play, Pass, Delete Move, Estimate and Score. Those three play buttons
    moved out of Traverse, which now holds the six navigation buttons.
  - **View Toolbar** — Zoom Out, Zoom In and Toggle Full Screen, with new toolbar icons.
- The toolbar now shows the Play and View groups; each can be hidden button-by-button from its
  checklist, and **Reset All** restores them.
- Reference and the four PDFs list the two new groups.

### Version 1.1.26

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.26-setup.exe` and
`MultiGo-Neo-1.1.26-portable.exe`, plus `MultiGo-Neo-1.1.26-web.zip` for the browser build.

- **Customize Toolbar is now a real submenu** — **Options → Customize Toolbar → Main Toolbar… /
  Edit Toolbar… / Option Toolbar… / Traverse Toolbar…**, matching MultiGo’s menu path. Click the
  **Customize Toolbar** row to expand the four entries; the checklists, persistence and Reset All
  are unchanged from 1.1.25.

### Version 1.1.25

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.25-setup.exe` and
`MultiGo-Neo-1.1.25-portable.exe`, plus `MultiGo-Neo-1.1.25-web.zip` for the browser build.

- **Customizable toolbars** — **Options → Main Toolbar… / Edit Toolbar… / Option Toolbar… /
  Traverse Toolbar…** opens a checklist of that toolbar’s buttons. Changes apply immediately and
  persist in the settings; **Reset All** in the dialog restores every button.
- The four groups are: Main (file/edit basics), Edit (stones, marks, colours, player to move),
  Option (coordinates, move numbers, board size) and Traverse (first/prev/next/last, auto-play,
  pass, delete).
- **Icon assets moved out of the HTML** — each toolbar icon is an editable SVG under
  `src/assets/icons/`. `npm run icons:build` regenerates the inline sprite; the folder’s README
  documents the naming and `currentColor` conventions.
- No board or SGF behaviour changed.

### Version 1.1.24

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.24-setup.exe` and
`MultiGo-Neo-1.1.24-portable.exe`, plus `MultiGo-Neo-1.1.24-web.zip` for the browser build.

- **Advanced is the single menu home** — removed duplicate entries from other menus:
  - Edit no longer has **Cut All After Current**, **Shift Variation Left/Right**,
    **Clear Node Markup**, **Copy SGF** or **Paste SGF**.
  - Tools no longer has **Copy SGF to Clipboard** or **Load SGF from Clipboard**.
  - Their Advanced equivalents remain: **Delete All After Current**, **Move Branch Up/Down**,
    **Clear Node Markup**, **Copy SGF**, **Paste SGF**.
- Keyboard shortcuts still work globally (`Ctrl+Shift+C/V`, etc.); only the duplicate menu
  entries were removed. Reference, README and PDFs updated.

### Version 1.1.23

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.23-setup.exe` and
`MultiGo-Neo-1.1.23-portable.exe`, plus `MultiGo-Neo-1.1.23-web.zip` for the browser build.

- **Advanced menu restored** with the feasible MultiGo 4 commands:
  **Switch Black/White** (whole tree `B/W`, `AB/AW`, `PL`), **Hide All Stones** (display toggle),
  **Delete All Comments**, **Delete SGF Properties…**, **Set Move Number…**, **Move Branch Up /
  Down**, **Hide Markers**, **White Move First**, **Copy SGF / Paste SGF**, **Delete All After
  Current** and **Clear Node Markup**.
- **Reference** expanded with the Advanced commands and a **MultiGo 4 toolbar coverage** table
  (function-by-function location or “missing”).
- The 1.1.22 Reference documentation and PDFs are included; no board or SGF defaults changed.

### Version 1.1.22

Released 2026-11-28. The Windows artifacts are `MultiGo-Neo-1.1.22-setup.exe` and
`MultiGo-Neo-1.1.22-portable.exe`, plus `MultiGo-Neo-1.1.22-web.zip` for the browser build.

- **Reference documentation** — `Reference.md`/`Reference.pdf` lists every menu command, toolbar
  control, keyboard shortcut, dialog and special mode, with detailed sections for
  **Flatten Current Variation** (`Ctrl+Alt+F`) and **Clear Node Markup**. Help now opens it.
- **Obsolete Advanced menu removed** — its two entries duplicated **Edit → Clear Node Markup** and
  **Edit → Edit Game Info**. MultiGo 4 Advanced functions and their new locations are tabulated in
  Reference §10.
- No board or SGF behaviour changed.

### Version 1.1.21

Released 2026-11-26. The Windows artifacts are `MultiGo-Neo-1.1.21-setup.exe` and
`MultiGo-Neo-1.1.21-portable.exe`, plus `MultiGo-Neo-1.1.21-web.zip` for the browser build.

- **Basic theme** — reproduces MultiGo 4.4.4's initial look with its stock 50×50
  `board-default.bmp` wood tile, black grid and coordinate labels, glass-style stones, a white
  board surround and classic grey Windows chrome with Tahoma menus. Select **Basic** in
  **Options → Theme**; the choice is remembered.
- **Basic workspace preset** — selecting Basic switches the Info panel to **Comment** and hides
  **Node Name**, **Variations** and **Messages**, matching MultiGo's initial right-side workspace.
  The View menu can restore any part later.
- The five theme previews and the PDF manuals include the new theme.

### Version 1.1.20

Released 2026-11-26. The Windows artifacts are `MultiGo-Neo-1.1.20-setup.exe` and
`MultiGo-Neo-1.1.20-portable.exe`, plus `MultiGo-Neo-1.1.20-web.zip` for the browser build.

- **Bowl sides follow the player seats** — in the default layout the bottom player's bowl is on
  the screen's right and the top player's bowl on the screen's left. After **View → Swap Player
  Sides**, White at the bottom gets the right-side bowl and Black at the top gets the left-side
  bowl. (From 1.1.31 onward, board flips do not move either bowl.)

### Version 1.1.19

Released 2026-11-26. The Windows artifacts are `MultiGo-Neo-1.1.19-setup.exe` and
`MultiGo-Neo-1.1.19-portable.exe`, plus `MultiGo-Neo-1.1.19-web.zip` for the browser build.

- **Sidebar part visibility** — **View** now has independent checkboxes for **Show Info Tabs**,
  **Show Node Name**, **Show Variations**, **Show Game Tree** and **Show Messages**. Hidden parts
  release their layout space; the remaining panels and splitters reflow automatically.
- Choices persist across sessions. In portrait mode the accordion skips hidden panels and opens
  the first available one.

### Version 1.1.18

Released 2026-11-26. The Windows artifacts are `MultiGo-Neo-1.1.18-setup.exe` and
`MultiGo-Neo-1.1.18-portable.exe`, plus `MultiGo-Neo-1.1.18-web.zip` for the browser build.

- **Multiple instances** — the desktop app no longer takes a single-instance lock. Launching it
  again, or double-clicking another `.sgf`, starts a separate process and window instead of
  focusing the old one. **File → New Window** (`Ctrl+Shift+N`) opens another window in the same
  process; in the browser build it opens a new tab.
- Each window/tab keeps its own board, game tree and engine session. Preferences, recent files
  and layout are shared (the last window to change them wins).

### Version 1.1.17

Released 2026-11-25. The Windows artifacts are `MultiGo-Neo-1.1.17-setup.exe` and
`MultiGo-Neo-1.1.17-portable.exe`, plus `MultiGo-Neo-1.1.17-web.zip` for the browser build.

- **Named sidebar** — the right-hand column now has a **Sidebar** heading. Its parts carry
  explicit names: **Info tabs** (Info, Comment, Engine, Score), **Node Name**, **Variations**,
  **Game Tree** and **Messages**. Tooltips/ARIA labels match the visible names.

### Version 1.1.16

Released 2026-11-24. The Windows artifacts are `MultiGo-Neo-1.1.16-setup.exe` and
`MultiGo-Neo-1.1.16-portable.exe`, plus `MultiGo-Neo-1.1.16-web.zip` for the browser build.

- **Bar overflow mode** — **View → Scroll Menu and Tool Bars** switches the two top bars from
  wrapping mode to **Scrolling mode**. In scrolling mode each bar stays on one row and gains a
  horizontal scrollbar instead of growing to a second/third row; menu popups stay fixed below
  the complete bar. The choice is remembered.
- Default remains **Wrapping mode**.

### Version 1.1.15

Released 2026-11-21. The Windows artifacts are `MultiGo-Neo-1.1.15-setup.exe` and
`MultiGo-Neo-1.1.15-portable.exe`, plus `MultiGo-Neo-1.1.15-web.zip` for the browser build.

- **Compact menu bar** — the grey application menu is now **36 px** tall (was 49 px), with the
  18 px labels keeping 6 px above and below. The bar still wraps to a second row at narrow
  widths (2 × 36 px), and menu popups still open directly below it.

### Version 1.1.14

Released 2026-11-21. The Windows artifacts are `MultiGo-Neo-1.1.14-setup.exe` and
`MultiGo-Neo-1.1.14-portable.exe`, plus `MultiGo-Neo-1.1.14-web.zip` for the browser build.

- **PDF manuals** — `README.pdf`, `Features.pdf` and `Tutorial.pdf` are generated from the
  Markdown sources with the print stylesheet in `scripts/build-docs-pdf.mjs`.
- **Help links** — Help now opens the PDF editions (`README (PDF)`, `Features (PDF)`,
  `Tutorial (PDF)`). The PDFs and the Markdown sources are both bundled with the desktop and
  web builds.

### Version 1.1.13

Released 2026-11-20. The Windows artifacts are `MultiGo-Neo-1.1.13-setup.exe` and
`MultiGo-Neo-1.1.13-portable.exe`, plus `MultiGo-Neo-1.1.13-web.zip` for the browser build.

- **Help documentation links** — **Help → README**, **Features** and **Tutorial** open the
  bundled manuals. The desktop app opens the copy beside `MultiGo Neo.exe`; the portable web
  build opens the copy beside `index.html`.
- All three files remain included in the installer, portable exe and web zip.

### Version 1.1.12

Released 2026-11-20. The Windows artifacts are `MultiGo-Neo-1.1.12-setup.exe` and
`MultiGo-Neo-1.1.12-portable.exe`, plus `MultiGo-Neo-1.1.12-web.zip` for the browser build.

- **Packaged documentation** — every distribution form now carries `README.md`, `Features.md`
  and `Tutorial.md` at its root:
  - installed app: next to `MultiGo Neo.exe`;
  - portable exe: at the extracted app root;
  - web folder/zip: beside `index.html`.
- No application behaviour changes; this is a documentation/distribution release.

### Version 1.1.11

Released 2026-11-20. The Windows artifacts are `MultiGo-Neo-1.1.11-setup.exe` and
`MultiGo-Neo-1.1.11-portable.exe`, plus `MultiGo-Neo-1.1.11-web.zip` for the browser build.

- **Double-size coordinates** — clicking a coordinate letter/number, or the margin outside the
  stones, toggles the labels between the normal size and double size. The board margin grows so
  the larger labels stay inside the board and clear of edge stones, then shrinks back. The
  choice is remembered across launches, and clicking an intersection still plays a move.

### Version 1.1.10

Released 2026-11-19. The Windows artifacts are `MultiGo-Neo-1.1.10-setup.exe` and
`MultiGo-Neo-1.1.10-portable.exe`, plus `MultiGo-Neo-1.1.10-web.zip` for the browser build.

Maintenance repackaging of 1.1.9 with no application changes: the binaries are rebuilt from the
current source and the web folder plus its matching `web.zip` are regenerated, so the release
matches the tagged tree. The feature set is the 1.1.9 phone/portrait accordion layout, wrapping
menu and tool bars, collapsible Game Tree and Message, the Node name/Variations panels and the
smaller Electron locale payload.

### Version 1.1.9

Released 2026-11-14. The Windows artifacts are `MultiGo-Neo-1.1.9-setup.exe` and
`MultiGo-Neo-1.1.9-portable.exe`, plus `MultiGo-Neo-1.1.9-web.zip` for the browser build.

- **Phone/portrait layout** — below 1120 px the goban takes up to 72% of the workspace height
  and the full available width, with a width cap that removes the empty strip below the board on
  phones. Info, Game Tree and Message become an **accordion**: their 32 px header strips stay
  visible, tapping a header opens that panel and collapses the other two, and the Game Tree is
  open by default. Go bowls are disabled in portrait and return automatically in landscape.
- **Node names** — the 1.1.7 editable `N` labels remain available from the tree.
- **Resizable window** — the Electron minimum is now **360×480**, so the OS window can reach the
  phone layout instead of stopping at 960×640.
- **Narrow-screen scrolling bars** — at **820 px or narrower** the menu bar and toolbar
  automatically stay on one row each and scroll horizontally, so wrapping never consumes board
  height. Wider windows keep the remembered wrapping/scrolling choice.
- **Scrolling mode** — **View → Scroll Menu and Tool Bars** forces one-row bars on wider windows.
  Popups stay fixed below the complete bar, and the choice persists.
- **Slightly shorter chrome** — the menu row is **36 px** (was 49) and the toolbar row is
  **41 px** (was 46), leaving more height for the board.
- **Node name and Variations panels** — two collapsible sections sit directly above the Game
  Tree. Node name edits the current node's `N` value; Variations lists the immediate next moves
  with their move coordinate and branch name, and clicking a row navigates to it. Each header
  collapses/restores its section, and the state persists.
- **Collapsible Game Tree and Message** — their headers now toggle their bodies. A collapsed
  Game Tree keeps the Node name/Variations strips visible and releases the remaining height;
  Message collapses to its 32 px header. Both states are remembered.
- **Help → documentation** — the Help menu now opens the bundled **README**, **Features** and
  **Tutorial** files. The desktop app opens the copies beside the executable; the portable web
  build opens the copies beside `index.html`.

### Version 1.1.8

Released 2026-11-13. The Windows artifacts are `MultiGo-Neo-1.1.8-setup.exe` and
`MultiGo-Neo-1.1.8-portable.exe`, plus `MultiGo-Neo-1.1.8-web.zip` for the browser build.

Maintenance release with no application changes: `npm run dist:web` now builds the
`web-portable/` folder **and** writes the matching `release/MultiGo-Neo-<version>-web.zip` from
it, so the folder and the release archive cannot drift apart. The README explains which form to
use: the folder for direct USB copying, the zip for downloads and archiving.

### Version 1.1.7

Released 2026-11-13. The Windows artifacts are `MultiGo-Neo-1.1.7-setup.exe` and
`MultiGo-Neo-1.1.7-portable.exe`, plus `MultiGo-Neo-1.1.7-web.zip` for the browser build.

- **Node names** — add or edit a node's FF[4] `N` property directly in the game tree.
  Double-click a node, press **F2**, or choose **Edit → Edit Node Name**; a small editor opens
  beside that node. Enter/Save stores the name in the SGF, an empty value removes it, and Escape
  cancels. Named nodes show their name beside the node in the tree, so the name is visible again
  when the file is reopened.
- **Phone/portrait layout** — below 1120 px the board takes 72% of the workspace height (and uses
  the full width on phones). Info is a fixed 72 px strip, Message collapses to its 32 px header,
  and the Game Tree keeps the remaining panel height. Go bowls are disabled in portrait so they
  never shrink the goban; they return automatically in landscape.

### Version 1.1.6

Released 2026-11-13. The Windows artifacts are `MultiGo-Neo-1.1.6-setup.exe` and
`MultiGo-Neo-1.1.6-portable.exe`, plus `MultiGo-Neo-1.1.6-web.zip` for the browser build.

- **Largest SGF to open** — **Preferences → Edit** has a size limit (5 MB by default, 1–500 MB)
  that caps opening, importing and saving. The main process enforces it, and imports report the
  files they skip instead of dropping them silently.
- **Bundled study records** — the installer and the portable/web builds include the 13×13 study
  SGFs under `sgf\十三路打谱操`; rebuilding refreshes them.
- **Portable web distribution** — `npm run dist:web` builds a self-contained folder that runs
  from `index.html`; a zipped copy ships with this release.

### Version 1.1.5

Released 2026-11-09. The Windows artifacts are `MultiGo-Neo-1.1.5-setup.exe` and
`MultiGo-Neo-1.1.5-portable.exe`.

Maintenance repackaging of the 1.1.4 feature set, plus a clearer game tree: the first-child
**main variation is the leftmost column**, every branch uses the same **1.32× vertical row
pitch** (31.68 px instead of 24 px), and side variations stay on the same height levels as the
main line. Branch columns are widened to **64 px** so adjacent levels do not visually touch;
light halos behind the bones keep crossings visually separate. The docked Score tab, GTP
engines, Estimate/Score modes, captured-stone bowls and small-board fixes are all as described
in [Version 1.1.4](#version-114).

### Version 1.1.4

Released 2026-11-06. The Windows artifacts were `MultiGo-Neo-1.1.4-setup.exe` and
`MultiGo-Neo-1.1.4-portable.exe`.

- **GTP engines** — attach GNU Go or KataGo, generate moves, stream analysis into the board
  overlay and Engine tab, and drive the engine from the docked GTP console. See
  [GTP engines](#gtp-engines).
- **Estimate and Score** — a docked **Score** tab beside Info/Comment/Engine shows Chinese,
  standard **Area Scoring**, Japanese and **Territory Scoring**, plus Area and Territory audit
  tables. Compact black/white bordered squares mark ownership, red squares mark shared points,
  and green squares mark dead stones. Shell stones are clean, with no grey texture dot. The
  Score text has its own 12–36 px A−/A+ control. **Play → Estimate** pre-marks dead stones;
  **Play → Score** starts manual. See [Estimate and Score](#estimate-and-score).
- **Two consecutive passes** end the game and offer to count the result.
- **Captured-stone bowls** stay visible during Japanese-rules play: Black sits at the bottom by
  default, so the black bowl is lower-right and White's is upper-left. **BLACK** and **WHITE**
  seat labels are always shown, and the dark theme gives the bowls the same rosewood palette as
  the goban. **View → Swap Player Sides** reverses the seating.
- **Small boards (8×8 and below)** keep edge stones and coordinate labels inside the canvas.

### Version 1.1.2

Released 2026-11-04. The Windows artifacts are `MultiGo-Neo-1.1.2-setup.exe` and
`MultiGo-Neo-1.1.2-portable.exe`.

- **File → Reload** restores the exact selected branch and node after re-reading the file;
  if the branch disappeared after an external edit, it warns and returns to the root.
- **File → Import Files as Branch…** imports multiple SGFs under the current node, skipping
  empty root nodes.
- **Adjustable comment display size** — A−/A+ in the Comment header, persisted per app and
  never written into the SGF.
- **Explorer integration** — the installer registers a per-user `.sgf` association; double-click
  launches the app and loads the file, and a running instance focuses and opens it. The portable
  build accepts the same path after manual **Open with** association.
- **File → Save Board as Picture** opens a MultiGo-style export dialog with partial-board
  drag selection, PNG/JPEG, size/space and coordinate/grayscale options; the first opening
  selects the full board, later openings restore the last selection, the cursor becomes a hand
  and save dialogs start beside the SGF (or in Pictures/Images). `Ctrl+Q` triggers the command,
  while Quit is `Ctrl+Shift+Q`.
- **Unsaved guard**: orange `UNSAVED` status, red file dot, title bullet and confirmations
  before New/Open/Recent/Reload/Quit/Reset operations.
- **View → Rotate Clockwise / Flip Horizontally / Flip Vertically / Reset Board (`G`)**:
  display-only orientation changes with transformed hit testing and coordinates.
- **View → Toggle Full Screen (`F11`)**: native Electron fullscreen via IPC, Fullscreen API in
  browsers.
- **Synchronized lighter icon** across the application, installer, uninstaller and portable
  executable.

See [Reload, imports and picture export](#reload-imports-and-picture-export),
[Board orientation](#board-orientation) and [Unsaved changes](#unsaved-changes).

### Game tree and SGF

- Immutable `@sabaki/immutable-gametree` model with real variations.
- Sabaki-style **game graph** in the lower-right panel (columns for branches, current path,
  comment badges, click to select).
- Connectors are **orthogonal tree bones** rather than long diagonal parent-child lines:
  vertical runs through a sequence plus a single clean elbow at branches.
- The first-child **main variation is always the leftmost column**. Every branch uses the same
  **1.32× vertical row pitch** (31.68 px), so nodes at the same move depth share a height level
  across the main line and its side variations. Branch columns are **64 px** apart, giving lower
  levels room beside higher levels in the adjacent branch. Column allocation reserves the full
  child row, so expanding a middle branch shifts later branches right instead of overlapping an
  upper-level node with the previous branch's bone.
- On first load, the main line and its **first-level variation branches** are expanded; deeper
  branch points start collapsed so a large game tree does not open as an unreadable wall of
  nodes. The user can expand those deeper branches normally.
- Every branch node has a small grey **`+` / `−` collapse toggle** centred at the **bottom** of
  the node (MultiGo-style). Collapsing hides the subtree, compacts the remaining layout, keeps
  the selected node visible, and shows the visible/total node count in the panel header.
- Nodes can carry a MultiGo-style **node name** stored as the standard FF[4] `N` property.
  Double-click a node, press **F2**, or choose **Edit → Edit Node Name**; the editor opens in the
  tree beside that node. Save/Enter stores it, an empty value removes it, and Escape cancels. A
  named node displays its name beside the circle, including after reopening the SGF.
- Above the Game Tree, **Node name** shows the current node's `N` in an editable field, and
  **Variations** lists every immediate next move with its move coordinate and branch name.
  Clicking a variation row navigates to that child. Both section headers collapse and restore
  their bodies, and the open/closed state is remembered.
- The **Game Tree** header collapses the tree canvas to a header while leaving the Node
  name/Variations strips available; **Message** collapses to its 32 px header. Click either
  header again to restore it. Both open/closed states persist across sessions.

![Node name and Variations sections above the Game Tree](preview/preview-branch-panels.png)

![Editable node names displayed in the game tree](preview/preview-node-name.png)
- Expanding restores the subtree; collapse state is kept while editing the same game.
- Play a move, create a variation by playing a different move from an earlier node, pass,
  and switch the player to move.
- Cut the current node (and its subtree), cut everything after the current node, make a
  variation main, shift it left/right, and remove sibling variations.
- Undo/redo across tree mutations.
- **Lossless SGF read/write** through `@sabaki/sgf`: unknown properties, variations, setup
  stones, comments, markup and the fork's coloured `AR`/`LN` and `DD`/`SBKDD` values survive
  a round trip.
- Pass nodes (`B[]`, `W[]`, or the legacy `tt` form on boards up to 19×19) show a compact
  **`p`** in the game tree; the tooltip and accessibility label spell out **pass**.
- New games get `GM[1] FF[4] CA[UTF-8] AP[MultiGo Neo:1.0] SZ[…]`.

![Orthogonal Sabaki-style game tree with branch collapse toggles](preview/preview-tree-expanded.png)

![Leftmost main variation with 1.32x vertical row pitch and aligned side branches](preview/preview-tree-main.png)

![Collapsed branch showing the plus toggle and compact 2/6 node count](preview/preview-tree-collapsed.png)

### Editing

- Tabbed **Info / Comment** panel; comments support a [safe Markdown subset](#supported-comment-markdown).
- The Comment textarea starts at **three lines**, remains vertically resizable, and its
  height is remembered across launches. The same comment is rendered below the editor using
  the Markdown subset, so formatted text can be checked while editing. In Read Only mode the
  editor is hidden and only the rendered comment is shown.
- The rendered comment has **A− / A+** display-size controls in its header (**12–36 px**). The
  size is stored only in the app’s `localStorage` preference; it is not written to the SGF and
  survives both page reloads and loading a different SGF.
- The docked **Score** tab has the same independent **A− / A+** control, also **12–36 px** and
  persisted only in app preferences.
- While the comment field has focus, **Ctrl+Shift+↑/↓** move up and down the **current branch**
  (previous/next move), and **Ctrl+Shift+←/→** switch to the previous/next branch at the current
  level (landing on the last node when the target branch is shorter). The arrows do not change
  branch on their own. The current comment is committed first and focus stays in the comment
  field for continuous entry.
- **Ctrl+S** and **Ctrl+Shift+S** work even while a comment or game-info field has focus; the
  pending comment is committed before the SGF is serialised.

![Comment display font-size controls and rendered Markdown](preview/preview-comment-font.png)
- Edit tool strip: black/white stones, eraser, cross, triangle, square, circle, line, arrow,
  dim, label, and number.
- **Delete Move** is available from the toolbar in both Play and Edit modes (and from the
  Play/Edit menus or `Ctrl+Delete`); the button is disabled at the root.
- my-Sabaki palette for lines/arrows and dim rectangles: black, white, red, yellow, blue,
  green, plus the theme default.
- Coloured line/arrow values use the fork's optional third field:
  `LN[aa:ae:red]`, `AR[ha:he:blue]`.
- Dim uses standard inherited `DD[kk:mm]` plus the private `SBKDD[blue:kk:mm]` companion, so
  other SGF viewers still dim the correct area.
- Right-click erases the mark/line/dim rectangle/setup stone under the pointer (edit mode).
- Labels and numbers write `LB`; per-node comments write `C`; game comment writes `GC`.
- **AR is drawn at double the original stroke width; LN at triple.**
- The current move is always marked with a **red triangle**; variation hints are blue letters
  rather than translucent stones.
- Every successful board move writes its FF[4] property to the **Message** panel, e.g.
  `12. B[dd]` or `13. W[cc]`. Advancing with **Next**, a board click on an existing child, or a
  tree-node click logs the selected move's FF[4] codes as well.
- Non-move properties are logged too: setup (`AB/AW/AE`), markup (`CR/SQ/TR/MA/SL/LB`),
  lines/arrows (`AR/LN`), dim rectangles (`DD/SBKDD`) and `PL`, e.g. `12. DD[kk:mm]` or
  `12. AR[aa:ae:red]`. Comments stay in the Comment tab rather than flooding the log.
- Setup stone tools are toggles: clicking the same colour removes the stone, clicking the
  opposite colour replaces it.
- **Ctrl+1** selects the Black stone tool; pressing it again while a stone tool is active toggles
  Black ↔ White. The toolbar **Toggle Black/White** button performs the same switch.
- Scoring is manual and lives in [Estimate and Score](#estimate-and-score).

![FF[4] move and non-move properties in the Message panel](preview/preview-property-log.png)

### Supported comment Markdown

The comment editor intentionally implements only this safe Markdown subset. HTML is escaped
and shown as text, never executed.

**Block elements**

| Syntax | Result |
| --- | --- |
| `# Heading` | Heading level 1 |
| `## Heading` | Heading level 2 |
| `### Heading` | Heading level 3 |
| `#### Heading` | Also rendered as level 3 |
| `> quoted text` | Blockquote |
| `- item` or `* item` | Bullet-list item |
| `1. item` | List item rendered as a bullet (not an ordered list) |
| Blank line between blocks | New paragraph |

**Inline elements**

| Syntax | Result |
| --- | --- |
| `**bold**` | Bold |
| `*italic*` | Italic |
| `` `code` `` | Inline code |
| `[label](https://example.com)` | HTTP/HTTPS link |
| `https://example.com` | Automatic HTTP/HTTPS link |
| Single newline | Line break |

Block elements should start their own paragraph, separated by a blank line from surrounding
text.

**Not supported:** underscore emphasis (`_italic_`, `__bold__`), strikethrough, images,
nested lists, task lists, ordered-list numbering, tables, fenced code blocks, horizontal
rules, raw HTML, nested blockquotes, footnotes, and relative/`mailto:` links.

### Edit menu

The Edit menu now covers variation editing as well as display edits:

- Undo / redo, edit mode, game info, and node comments.
- **Cut Current Node** (keeps the node's subtree in the variation clipboard) and copy/paste
  variations.
- **Duplicate the current node** and **insert an empty node**. The Edit menu no longer exposes
  **Delete Node**; deletion remains available from the toolbar/Play menu as Delete Move.
- Make a variation main, remove sibling variations, and **flatten the current variation**.
- **Flatten Current Variation** (`Ctrl+Alt+F`) removes every sibling branch along the path from
  the root to the selected node, so the current line becomes the only line in the file. It is
  deliberately stronger than **Remove Other Variations**, which affects only the current node’s
  siblings; use Undo if too much was removed.
- Keyboard: `Ctrl+Alt+C/X/V` for copy/cut/paste variation, `Ctrl+Alt+D/N` for
  duplicate/insert, and `Ctrl+Alt+F` for flatten.
- **Read Only** is available directly in this menu.

### Advanced menu

Advanced is the single menu home for its MultiGo-derived commands:

- **Switch Black/White**, **Hide All Stones**, **Delete All Comments**, **Delete SGF
  Properties…**, **Set Move Number…**
- **Move Branch Up / Down** (formerly also Edit → Shift Variation)
- **Hide Markers**, **White Move First**
- **Copy SGF / Paste SGF** (formerly also in Edit and Tools)
- **Delete All After Current** (formerly Edit → Cut All After Current)
- **Clear Node Markup** — removes `CR`, `MA`, `SQ`, `TR`, `LB`, `L`, `AR`, `LN`, `DD`,
  `SBKDD`, `BM`, `TE`, `DO` and `IT` from the **current node only**. The move, comment, setup
  stones, names and the rest of the tree are untouched; Undo restores it.

### Read Only

**Edit → Read Only** turns the document into a strict viewer:

- Board play, edit mode, all markup/setup tools, game-info and comment edits, variation
  operations, undo/redo, board-size changes and loading from the clipboard are blocked.
- **Save** and **Save As** are disabled and the save functions refuse to run.
- Navigation through the tree, branch selection, autoplay, copying SGF/variations, themes,
  zoom, language and viewing controls remain available.
- A red **READ ONLY** status cell and a `— Read Only` title suffix make the mode obvious.
- The comment editor is replaced by the rendered comment preview.

![Read Only mode with locked controls and status badge](preview/preview-readonly.png)

### GTP engines

**Status:** new in **1.1.3**.

The **Engine** tab (next to Info and Comment) attaches an external GTP engine. The engine
layer is ported from my-Sabaki/Sabaki: `electron/gtp.js` speaks the protocol, `src/engine.js`
owns the session and UI, and `src/engine-core.js` holds the shared coordinate, analysis and
position-rebuild helpers.

- **Manage Engines…** (Engine menu, or the tab button) stores a name, executable path and
  arguments per engine. Examples: GNU Go `gnugo --mode gtp`; KataGo
  `katago gtp -model <model.bin.gz> -config <gtp.cfg>`.
- **One shared configuration file**: [`engines/engines.json`](engines/engines.json) is
  hand-editable and is exactly what Manage Engines reads and writes. Relative paths resolve
  next to the JSON, then against the bundled `engines/` folder; set `MULTIGO_ENGINE_CONFIG`
  to use another file.
- **Local shims**: [`engines/`](engines/) contains one `.cmd` per engine on this device
  (GNU Go, Fuego, Pachi 11/12, KataGo CUDA/OpenCL/legacy, Leela Zero/0.11, AQ, AQ-mini,
  Zen7, ZenEstimate), modelled on `Documents\Weiqi\bin`. See
  [`engines/README.md`](engines/README.md).
- **Attach / Detach** starts the executable as a child process. `name`, `version`,
  `protocol_version` and `list_commands` are queried on attach; engines are stopped when the
  window closes, the page reloads or the engine is detached.
- **Board sync** rebuilds the position from the root on every move or navigation:
  `boardsize`, `komi`, `clear_board`, `set_free_handicap` (or replayed handicap stones),
  setup stones, then every `B`/`W` and `pass` in the current path.
- **Generate Move** sends `genmove` for the side to move and appends the answer as a normal
  tree node; `pass` and `resign` are handled.
- **Engine plays** (Off / Black / White) makes the engine answer every human move
  automatically; with Black selected it moves immediately after attaching or starting a new
  game. In Off mode, Generate Move stays manual. The engine only auto-answers at the end of
  the current variation, never while reviewing an earlier position.
- **Analysis** streams `kata-analyze`, `lz-analyze` or `analyze` (the first command the engine
  advertises, reporting every 500 ms). The top candidates appear as a translucent board overlay
  with win-rate labels; the Engine tab shows the side-to-move win rate, score lead and a
  clickable candidate list. Analysis restarts automatically after every position change.
- **GTP Console…** opens a docked console panel at the lower right of the workspace (not a
  modal). It accepts raw commands (`genmove B`, `showboard`, `final_score`) and closes when
  you leave the Engine tab or press its ×.

![KataGo-style analysis overlay and Engine tab](preview/engine-analysis.png)

![Docked GTP console at the lower right](preview/engine-console.png)

![Manage Engines editing engines/engines.json, with the active configuration path shown](preview/engines-config.png)

![GNU Go 3.8 attached and answering a move on a 13×13 board](preview/gnugo-game.png)

![Engine playing Black automatically](preview/engine-auto.png)

Limitations: GNU Go is playable but implements no analysis command, so its Analysis checkbox
stays disabled; KataGo is the intended analysis engine. Rectangular boards are sent as
`boardsize W H`, which KataGo accepts and strict GTP engines may reject. The analysis interval
is fixed, there is no engine-vs-engine mode and no win-rate graph yet, and engines are external
programs the user installs.

### Game Information

The Info tab now covers every field in the MultiGo Game Information dialog:

| Group | Fields |
| --- | --- |
| Common | Game Name `GN`, Black/White Player `PB`/`PW`, Black/White Rank `BR`/`WR`, Black/White Team `BT`/`WT`, Komi `KM`, Handicap `HA`, Result `RE`, Rules `RU` |
| When / where | Date `DT`, Time `TM`, Place `PC`, Round `RO`, Event `EV` |
| Other | User `US`, Source `SO`, Game Comment `GC`, Copyright `CP`, Annotation `AN` |

Values are read from and written back to the root SGF node. They are preserved when the board
size is changed and disabled while Read Only is active.

The player fields are grouped into two columns: **Black / Black rank / Black team** on the
left and **White / White rank / White team** on the right. The default Info panel is compact:
about six rows tall, showing **Game Name** through **Rules**, while the Message panel is limited
to roughly three log lines. Both panes remain resizable with their splitters.

![SGF fields populated with Black/White columns](preview/preview-game-info.png)

![Compact initial Info panel through Rules and compact Message panel](preview/preview-r17-layout.png)

### Game Info editing focus

Choosing **Edit → Edit Game Info** now expands the right-hand Info panel to its practical
maximum before focusing the Black field: the info column takes the widest allowed share of the
workspace (82%), while the Game Tree and Message panes stay at their 48 px minima so they
remain recoverable. A **Done** button appears in the Info header; pressing it restores the
exact layout that was in use before focus. The focus layout is session-only;
**View → Reset Panel Layout** also restores the default workspace proportions.

![Game Info panel expanded for focused editing](preview/preview-info-focus.png)

### Move numbers

Move-number display is controlled by the **View → Move Numbers** dropdown:

- **None**, **All**, **Last 10 / 25 / 50**, **Custom…**
- A second **Numbering** dropdown chooses **Game Start** or **Variation Start**.
- The toolbar **Nums** button still toggles between none and all.

![Expanded Edit menu with variation, node and SGF operations](preview/preview-edit-menu.png)

![Red triangle marking the most recent move](preview/preview-last-move.png)

![Only the last ten moves carry numbers](preview/preview-move-numbers.png)

### Coordinate labels

The alphabet/number gutter is clickable: click anywhere in the margin outside the stones, or
directly on a label, to toggle the coordinate labels between the normal size and **double size**.
Clicking an intersection still plays a move. The choice is remembered across launches, and the
board margin grows automatically so the larger labels stay inside the board and clear of the
edge stones.

### Fast navigation

The toolbar now has **←←** / **→→** fast-rewind and fast-forward buttons, plus Play-menu
entries. Fast navigation advances by **moves**, not raw tree nodes, and stops at the root or
the end of the current branch. The number of moves is configurable in
**Options → Preferences → View → Board → Fast forward/rewind steps** and defaults to **20**.

### Recent files

The File menu keeps the **last seven opened or saved SGF files** under **Recent Files**:

- The list is numbered and deduplicated (reopening a file moves it to the top).
- In the desktop/portable build the **complete path** (folder + filename) is remembered,
  re-read through the main process, and used as the Save As default location.
- In the browser preview up to 400 KB of SGF text per entry is cached in `localStorage`, so
  recent games reopen without the original file.
- Chromium also stores the File System Access **file handle** in IndexedDB. This lets a recent
  file reopen and later save back to the same location, even though browsers intentionally hide
  the literal filesystem path.
- Missing or oversized files fail with a message; **Clear Recent Files** empties the list and
  removes the stored browser handles.

![File menu with seven recent files](preview/preview-recent.png)

### Reload, imports and picture export

- **File → Reload** re-reads the current SGF from disk (Electron) or from the retained browser
  file handle/cache, with the same unsaved-changes confirmation as Open. It restores the exact
  branch path and node that was selected before reloading, so study can continue in place; if
  the file changed and that path no longer exists, it reports that the previous position is
  gone and falls back to the root.
- **File → Import Files as Branch…** accepts multiple SGF files and appends each game as a
  branch under the current node. Empty SGF roots are skipped so their first moves become the
  branch points.
- **File → Save Board as Picture** now opens a MultiGo-style **Save As Picture** dialog with:
  File Name + browse button, **png / jpg** format, **Image size**, **Add space**, **Show dead
  stones**, **Show coordinate**, **Black and white board and stones**, **Automatically select
  best area**, **Snap to close border** and **Show saved picture**.
- The first opening selects the **whole board**. Later openings restore the **last selected
  area**; **Automatically select best area** remains available as an explicit one-shot action.
- Uncheck **Automatically select best area** (or start dragging) to choose a partial
  rectangle. The blue translucent overlay marks the selected region. In the exported picture,
  the goban is clipped to the selected rectangle (no neighbouring lines leak into the margin),
  and coordinate labels are drawn in a dedicated gutter on **all four sides** without touching
  the goban lines.
- While the picture dialog is open the board cursor becomes a **grab hand** (and a grabbing
  hand while dragging); the round stone hover ghost is suppressed.
- **Add space** adds a grid-unit margin around the selection; **Image size** is the longest
  exported side in pixels (100–4000). **Snap to close border** expands a manual selection that
  is close to a board edge.
- The native save dialog starts in the **SGF file’s folder** when available, otherwise in the
  system **Pictures** or **Images** folder. Browser pickers start from the retained SGF file
  handle when possible.
- The picture command uses the native save dialog in Electron and the File System Access picker
  (or download fallback) in browsers. **Show saved picture** opens an in-app preview after a
  successful save.
- **Show dead stones** is retained for MultiGo dialog parity. Dead-stone marking is not yet
  represented in this SGF editor, so there are no dead-stone overlays to add to the export.
- `Ctrl+Q` is now **Save Board as Picture**; Quit moved to `Ctrl+Shift+Q`.

![Imported SGF files as sibling branches](preview/preview-import-branch.png)

![Save As Picture dialog with partial board selection](preview/preview-picture-dialog.png)

![Partial board exported to PNG with coordinates](preview/preview-board-picture.png)

### Save/open location messages

File operations now report the actual location used in the Message panel.

**Web version:** in Chromium browsers that support the File System Access API, the first
**Save** (or any **Save As**) opens a folder/file picker, so the destination is chosen
explicitly instead of always landing in Downloads. **Save As** is prefilled with the current
file name (not a newly generated game name); accepting it overwrites the same file. Later
**Save** actions write to the same chosen file without reopening the picker. For **Save As**
the current file handle is passed as the picker's `startIn` value, so Chromium opens the
current file's folder; a fixed picker `id` makes it reopen the last selected save folder when
no handle exists. The browser deliberately does not expose the full folder path, so the
Message says “folder selected in the browser”. Firefox/Safari or browsers without the API
fall back to the normal Downloads behavior, with a message saying so.

**Portable version:** the Electron portable build does **not** use the browser download path.
It calls the native `dialog.showSaveDialog` and can write to any folder the user picks; the
dialog starts at the current file's folder (or the last chosen folder/Documents when there is
no current file), prefills the current name for **Save As**, and logs the full filesystem path.
A normal **Save** writes directly back to the current file. Installed and portable Electron
builds share this behavior.

- Browser open logs the picked filename and states that the browser does not expose its folder.
- Browser recent-cache loads identify the cached filename, and errors include the path/name
  that failed.

### Unsaved changes

- Any tree/info/comment mutation marks the document dirty.
- A prominent orange **UNSAVED** status cell, a red dot beside the filename, and a `•` in the
  window title show the state.
- New Game, Open SGF, Open Recent, Quit, Reset Settings and risky load/replace operations ask
  for confirmation before discarding unsaved changes.
- Browser reload/close is guarded by `beforeunload`; intentional quit/reset paths suppress the
  duplicate native prompt after their own confirmation.

![Unsaved indicator in the file label and status bar](preview/preview-dirty.png)

### Board orientation

The View menu now provides display-only orientation controls:

- **Rotate Clockwise**: rotates the rendered board 90°; rectangular boards swap displayed
  dimensions.
- **Flip Horizontally** and **Flip Vertically**.
- **Reset Board** (shortcut **G**) restores the identity orientation.
- The transforms also apply to hit testing, stone/marker positions, coordinates, dim rectangles,
  arrows and move numbers. They do not modify the SGF or mark it dirty.
- Bowl covers stay with their player seats and are **not affected by rotation, horizontal flips
  or vertical flips**. Only **View → Swap Player Sides** changes which side owns which bowl.

![A 5×9 board rotated clockwise to 9×5](preview/preview-board-rotate.png)

![The same board flipped horizontally](preview/preview-board-flip.png)

### Workspace

- 13×13 default, with 9×9/19×19 presets and **custom boards from 2×2 to 52×52**.
- Small boards (8×8 and below) keep their **edge stones inside the canvas**: the board margin
  grows with the stone radius so nothing is clipped, and the coordinate labels stay outside
  the stones.
- Custom size syntax is `width*height`, e.g. `5*9` (five columns, nine rows). The wood
  surface and grid are genuinely rectangular, and `SZ[5:9]` is written to the SGF.
- Invalid custom sizes keep the dialog open and show an inline error such as
  “Each side must be an integer from 2 to 52 (60*2).”
- **The last board size is remembered across launches**, including rectangular sizes; the
  Options menu can disable or re-enable this.
- Coordinates, move numbers, last-move marker, star points, textured board. Shell stones are
  clean: the old grey texture dot/arcs were removed, while black stones keep their faint mineral
  flecks.
- Coordinate systems: **A1**, **1–1**, and **四4** (Arabic column numbers with Chinese
  numerals down the rows).
- **Five CSS board themes** — Basic, Classic, Flat, Dark and Paper — with the surface, grid colours
  and stone palette driven by custom properties in `src/themes/*.css`.
- **Responsive layout**: below 1120 px the board moves above the panel column; the board keeps
  a 58% height ratio and the panels keep at least 280 px. View → Responsive Layout toggles it.
- Resizable board / Info / Game Tree / **Message** panes, remembered layout and preferences.
- The three right-hand panes can each be squeezed down to roughly **48 px**, giving the
  remaining pane almost the whole column.
- The message console has moved from the bottom edge into a resizable lower-right panel.
  The bottom status bar now contains only the status cells and the single lower rule.
- Electron native Open/Save dialogs remember the last folder, matching the fork's dialog
  convenience; the renderer has a browser download/file-picker fallback.

### Multiple windows and instances

MultiGo Neo no longer enforces a single running instance. Launching the app again, or
double-clicking another `.sgf`, starts a separate process and window instead of focusing the
existing one. **File → New Window** (`Ctrl+Shift+N`) opens another window in the same process;
in the browser build it opens a new tab.

Each window/tab keeps its own board, game tree, current file and GTP engine session. Preferences,
recent files and layout are shared: the last window to change them wins.

### View menu

The View menu now covers the practical MultiGo-style display controls:

- **Board Size** dropdown: 9×9, 13×13, 19×19 and **Custom…**
- **Coordinates** dropdown: **None**, **A1**, **1–1**, or **四4**, drawn on all four sides
- **Move Numbers** dropdown: **None / All / Last 10 / Last 25 / Last 50 / Custom…**
- **Numbering** dropdown: **Game Start** or **Variation Start**
- **Show Next Moves**: the first continuation from the current node as a blue **A** badge
- **Show Sibling Variations**: **all child variations of the current node**, labelled
  **A, B, C…** in child order, but **only when there is more than one child**. A single
  continuation is the main branch and gets no sibling marker.
- **Show Go Bowls**: the captured-stone bowls shown during play and scoring in Japanese rules
  (hidden automatically when the board pane is too narrow)
- the last move keeps the **red triangle** marker in every mode
- **Responsive Layout**
- **Zoom In / Out / Reset**
- **Rotate Clockwise**, **Flip Horizontally**, **Flip Vertically**, **Reset Board** (`G`)
- **Toggle Full Screen** (`F11`): Electron uses the native window fullscreen state through IPC;
  browsers use the Fullscreen API
- **Show Game Tree** and **Reset Panel Layout**

There is deliberately no Video menu; it is not part of the Go editor.

![Custom 5×9 board with 1–1 coordinates](preview/preview-custom.png)

![Compact View menu with dropdowns and display controls](preview/preview-view-menu.png)

### Variation badges

**What they are.** Small blue letters drawn on the board — `A`, `B`, `C`… — at the points of
the moves that can be played from the current position. They are canvas overlays, not stones,
so the position underneath stays readable.

**Why they matter.** Variations normally live only in the game tree, at the side of the board.
Badges put the alternatives *on the board*, so you can see at a glance which continuations
exist here, compare them with the surrounding stones, and keep the shape in view while
reviewing. It is the MultiGo convention, and it deliberately avoids the visual noise of
translucent ghost stones.

**How to use them.**

- **View → Show Next Moves** marks only the first continuation with a blue **A**.
- **View → Show Sibling Variations** marks **all children of the current node** with
  **A, B, C…** in child order, and only when there is more than one child. A single main
  branch gets no marker, and it does not look at the parent's other branches.
- The letters follow the game-tree order, so **A** is the child the tree lists first.
- A badge is also a shortcut: clicking the point selects the existing continuation — the
  renderer reuses the child whose move matches instead of creating a duplicate node.
- The red triangle still marks the last move, and badges never change the SGF.

This was verified against `ff4_ex_new.sgf`: the 19×19 node with six continuations shows
**A–F**, and the following `W d16` node shows **A–D**, matching the good MultiGo captures.

![All six child variations A-F at the current position](preview/preview-variation-node23.png)

![Four child variations A-D after W d16](preview/preview-variation-node24.png)

Hover ghosts are still used for the active edit tool: a ghost stone in play mode; setup
stone/cross/replacement plus; markup shapes; the next number or existing label; and a dashed
line/arrow/dim preview.

![Triangle ghost in edit mode](preview/preview-hover-tool.png)

![Pass nodes use the compact p label](preview/preview-pass-tree.png)

### Estimate and Score

**Play → Estimate** (`Ctrl+Shift+E`) and **Play → Score** (`Ctrl+Shift+R`) are the two scoring
modes, following Sabaki. Estimate opens the scoring card with the dead stones already estimated;
Score opens it with no dead stones and waits for you to pick them. The board is shaded either
way, and the editor does the arithmetic.

- **Estimate**: runs a heuristic over the position — a chain with no eye whose liberties are
  sealed inside enemy territory is marked dead — and then lets you toggle groups to correct it.
- **Score**: starts clean; clicking a stone marks its whole chain dead, clicking again revives
  it. Dead stones get a **green square** marker.
- **Markers**: compact black-owned squares with a white border, white-owned squares with a
  black border, borderless red **shared/dame** squares, and green dead-stone squares — all
  the same size so they fit inside a stone. A dead black stone has a white edge; a dead white
  stone has a black edge.
- **Docked Score tab**: the Score panel lives beside **Info / Comment / Engine** in the right
  column, not as a floating board popup. It shows Chinese, standard Area Scoring, Japanese and
  Territory Scoring results simultaneously, with no rule selector. Clicking the **Score** tab
  when it is not active behaves like **Play → Score** / `Ctrl+Shift+R`. Komi or handicap edits
  made in Info recalculate both scoring and the audit tables when the panel is re-displayed.
  While a scoring session is open the Score panel takes the full right column; the Game Tree and
  Message panes return when scoring closes.
- **Chinese Rule** counts alive stones + territory, adds `shared / 2`, and applies `+komi/2` to
  White and `−komi/2` to Black. Captures are not counted. This is MultiGo's half-count
  convention: the displayed result halves the area difference (`B+6.25` for a 30.75–18.25
  total) and is explicitly captioned **Half-count result** so it cannot be mistaken for the
  standard Area result below.
- **Area Scoring** is the standard full-area result below Chinese Rule: area = alive stones +
  controlled territory, komi and handicap go to White, dame are neutral, captures are not
  counted, and the result is **not halved**. The 7×7 reference is `B+12.5` before dead stones
  and `W+1.5` after.
- **Japanese** counts territory + prisoners/dead stones + komi for White; shared points are not
  scored. The card labels the prisoner terms **Black's Dead** / **White's Dead**.
- **Territory Scoring** repeats the territory calculation below Japanese Rule with its own total
  and result, making a side-by-side study layout.

- **Area table** and **Territory table** show Area, Territory, Captures, Komi, Handicap and the
  respective total for both sides. `HA` is read into the handicap term for Area Scoring only
  (territory scoring, like Sabaki, does not add it).
- **Write RE** writes the **standard area result** for `RU[Chinese]` and the normal territory
  result for `RU[Japanese]` into the SGF’s `RE` (game result) property on the root node. It
  updates the in-memory game/title but does **not** save the file; use File → Save afterwards.
  **Done** or `Esc` closes scoring. The panel shows this explanation next to the button.
- **Captured-stone bowls**: by default Black sits at the bottom, so the black bowl is at the
  **lower right** of the goban and the white bowl at the **upper left**. **View → Swap Player
  Sides** flips the seating and therefore the bowls. The words **BLACK** and **WHITE** are
  shown at the bottom and top of the board pane so the seating is always legible, even when the
  bowls are hidden. New games and opened SGFs reset to Black at the bottom and the default
  unrotated, unflipped orientation; board flips and rotation never move the bowls or the seat
  labels. Bowls stay beside the board when the pane
  resizes and fall back to the board corners when there is no outer room. They are drawn
  **top-down**: captured stones are stacked in the bowl (White's stones in the black bowl,
  Black's in the white one), with 3D shading and shadows. No number is printed in the bowl — the
  status bar shows `Captures: B n · W n`. They update live during play and scoring. In Chinese
  rules they stay hidden, they disappear when the board pane is too narrow, and
  **View → Show Go Bowls** turns them off manually.
- **Capture sound**: when a move captures one or more stones (or an edit/undo removes
  stones), a short wooden body, a high bowl/cover click and a bright high-passed noise rattle are
  generated with Web Audio. Stones land 28–46 ms apart, each with a small random pitch offset
  (±70 cents on the body, ±50 on the click), so a group never sounds mechanical. The rattle
  carries the sound on laptop speakers, where the 105–220 Hz body is nearly out of range —
  Sabaki's recorded capture samples are 95 % above 2 kHz for the same reason. Enable
  **Preferences → Traverse → Play sound on moves and captures** to hear it. **Hear it on its
  own:** open [`preview/capture-sound-test.html`](preview/capture-sound-test.html) and click
  **1**, **3** or **8** stones — the surrounded white group lifts off the goban into the bowl —
  or play [`preview/capture-sound.wav`](preview/capture-sound.wav), a 4.0 s audition of one,
  three and eight stones. `npm run sound` re-renders that WAV from the same voice.

Seki and life-and-death are the player's judgement: whatever is not marked dead is treated as
alive, just like Sabaki's score mode. Estimate is only a heuristic, so correct it by hand when
it gets a group wrong.

![Reference 7×7 scoring before dead stones: Chinese half-count, Area Scoring, Japanese territory and the Area table](preview/preview-scoring-reference.png)

![After marking B7 and B1 dead: green dead-stone squares, white control of the vacated region, and all scores updated](preview/preview-scoring-reference-dead.png)

![Dark theme: the bowls and seat labels use the goban's rosewood/gold palette](preview/preview-scoring-dark.png)

![Play > Estimate: the sealed white stone is estimated dead and counted](preview/preview-estimate.png)

![Play > Score: both rule results, shared red points and the captured-stone bowls](preview/preview-score.png)

The bowls are live during play as well, not only while scoring — here Black has captured one
White stone and the bowl shows it:

![Captured-stone bowls during play, drawn top-down on light wood](preview/preview-bowls.png)

![The white bowl holding a captured black stone, clearly visible on the light wood](preview/preview-bowls-white.png)

When two passes are played consecutively the game is over: a prompt offers **Count Result** or
**Keep Playing**, and accepting opens the same scoring card.

### Board themes and responsive layout

Five CSS-only board themes ship with the app: **Basic**, **Classic**, **Flat**, **Dark** and
**Paper**. Pick one in **Options → Theme**; the choice is remembered across launches. A theme
only changes the board surface, grid, labels and stones — the shell stays the same. All five
images below show the same **13×13** position at 1440×1024.

| Basic | Classic |
| --- | --- |
| ![Basic MultiGo-style board on a 13x13 position](preview/preview-theme-basic.png) | ![Classic kaya board on a 13x13 position](preview/preview-theme-classic.png) |

| Flat | Dark |
| --- | --- |
| ![Flat board on a 13x13 position](preview/preview-theme-flat.png) | ![Dark rosewood board on a 13x13 position](preview/preview-theme-dark.png) |

| Paper |
| --- |
| ![Paper diagram board on a 13x13 position](preview/preview-theme-paper.png) |

- **Basic** — the MultiGo 4.4.4 initial look: its stock 50×50 `board-default.bmp` wood tile,
  black grid and labels, glass-style black/white stones, white board surround and classic grey
  Windows chrome with Tahoma menus. It opens the **Comment** tab and hides Node Name, Variations
  and Messages.
- **Classic** — warm kaya wood with CSS-only grain; the default.
- **Flat** — a solid board colour with no grain.
- **Dark** — old rosewood with a golden-brown grid and warm stone highlights, based on the
  old-board photographs in `study/design/old-board/`; the stones get a glassy top-left
  specular cap and a warm lower rim so black stones separate from the dark wood. Captured-stone
  bowls and their labels use the same rosewood/gold palette.
- **Paper** — light diagram paper, thin ink lines and flat printed stones (no gradient,
  drop shadow or highlight), for print-like review diagrams.

Palettes live in `src/themes/basic.css`, `classic.css`, `flat.css`, `dark.css` and `paper.css`;
the renderer reads their custom properties on each switch, so the canvas stays transparent over
the CSS surface. The Basic theme also ships the sourced 50×50 board tile as
`src/themes/basic-board.png`. `node scripts/verify-themes-ui.mjs <port> preview` regenerates the
five screenshots against a DevTools-enabled Chromium.

Below **1120 px** the workspace switches to a portrait column: the board sits on top at up to
72% of the workspace height, capped by the available width so a phone uses the full screen
width instead of leaving an empty strip. The three lower panels become an accordion: each keeps
a 32 px header, one panel is open at a time (Game Tree by default), and the open panel takes the
remaining height. Go bowls are hidden in portrait; the layout returns to the remembered
landscape proportions, with bowls, when the window grows again. The desktop window can be
resized down to **360×480**, matching the phone layout, instead of stopping at 960×640.
At **820 px or narrower**, the menu bar and toolbar each collapse to a single horizontally
scrolling row, keeping the maximum height for the goban. Wider windows wrap when needed. Popup
menus still open below the complete bar. The menu row is 36 px and the toolbar row 41 px.

![Portrait workspace at 980×900](preview/preview-portrait.png)

![Phone portrait workspace at 390×844](preview/preview-portrait-mobile.png)

![Phone menu dropdown opened from the one-row scrolling menu bar](preview/preview-portrait-menu.png)

![Vertical separator dragged to give the lower panels more room](preview/preview-portrait-splitter.png)

![Scrolling mode keeps both bars on one row](preview/preview-portrait-scrollbars.png)

![Portrait accordion with the Info panel open](preview/preview-portrait-accordion.png)

![四4 coordinates with Chinese row numerals](preview/preview-cjk.png)

### Position links

The compact path DSL is shared with the embed viewer (`src/path-spec.js`):

- `N<n>` / `n<n>` moves forward along first children; a bare number is next mode.
- `B<n>` / `b<n>` selects the n-th child (1-based, `0` = last child).
- Other characters are separators. `20`, `n5b1b1` and `b2,3,0,1` are all valid.

**Tools → Copy Position Link** puts a self-contained link on the clipboard:
`index.html?sgf=<encoded SGF>&path=<spec>`. Opening it restores the game and jumps to the
position. Electron accepts the same value as `--path=<spec>`; the path is applied as soon as
an SGF is opened.

### Embeddable viewer

`src/embed.html` demonstrates the zero-JS embed: include `sabaki-bundle.js`,
`path-spec.js`, `embed.js` and the theme sheets once, then write plain markup.

```html
<div data-multigo
     data-sgf="(;FF[4]GM[1]SZ[9];B[ee];W[cc])"
     data-path="2"
     data-theme="dark"
     data-coords
     data-variations
     data-width="420"></div>
```

Supported attributes: `data-sgf`, `data-path`, `data-size` (empty board), `data-theme`,
`data-coords` (optionally `1-1`), `data-variations`, `data-controls="false"`, `data-width`
and `data-label`. Widgets support click/wheel/keyboard navigation and a hover stone.

![Three data-attribute embeds](preview/preview-embed.png)

### Language and Options

- Options now offers a **Language** dropdown with **English / 简体中文**. Switching language
  immediately translates the menus, toolbar, tabs, panel titles, game-info labels, rules,
  status cells, dialogs and option labels; the choice is persisted across reloads.
- The Chinese shell is demonstrated below:

![Bilingual Chinese interface](preview/preview-chinese.png)

- Additional Options: **Remember Last Board Size**, a **Theme** dropdown (Basic / Classic / Flat /
  Dark / Paper), an **Autoplay Delay** dropdown (0.5/1/2/3 s), Preferences, and **Reset All
  Settings**.
- Runtime log entries and SGF/game content stay in their original language.

![Options menu with language, theme, size memory and autoplay dropdowns](preview/preview-options-menu.png)

### Options → Preferences

The former **Set Up…** entry has been merged into **Options → Preferences…**. The single
Preferences dialog follows the MultiGo Options categories:

- **Board** — theme, brightness, show coordinates, coordinate style, default board size and
  **Fast forward/rewind steps** (default 20).
- **Stones** — enable/disable the procedural stone texture.
- **Markers & Numbers** — focus marker (triangle / dot / none), focus colour,
  hide markup, show next moves, show sibling variations, move-number range, numbering mode,
  and label start character.
- **Other** — show the game result in the window/file title.
- **Traverse** — move and capture sounds, auto-play interval, and “visit variation branch first”.
- **Edit** — default Komi, White moves first in new games, right-click board removes the
  current move, and open existing files as Read Only. **Largest SGF to open** (5 MB by
  default, 1–500 MB) caps opening, importing and saving; the main process enforces it,
  and imports report the files they skip instead of dropping them silently.

Options take effect on **OK**; **Cancel** discards changes, and **Reset Defaults** only resets
the dialog controls until OK is pressed. Values persist in `localStorage`.

![Merged Options Preferences dialog](preview/preview-preferences.png)

MultiGo bitmap-board/stone image paths, random stone images, window-side/tree-position choices,
custom panel background colours, BIG5 auto-detection, new-file templates, branch merging and
resume-last-position are not applicable or are not implemented in the canvas-only
architecture; the dialog notes these limitations.

## Verification

The suites behind `npm test` cover variations, unknown-property preservation, immutable tree
mutation, captures, custom rectangular sizes, the 52-point alphabet, markup round-trips, the
position-path parser/resolver (including build/resolve round-trips through every branch),
territory/area scoring (dead stones, prisoners, komi, dame, automatic dead-stone estimation),
the GTP session layer against a
fake engine, and engine-configuration loading/saving.
The legacy pure-Go helper tests remain available as `npm run test:legacy`.

The UI was driven in Chromium at exactly 1440×1024, plus a 980×900 pass for the responsive
layout and a 1100×1700 pass for the embed page:

- played a main line and created a sibling variation from the root;
- undone/redone and deleted a node, then undone the deletion;
- placed a setup stone, cross, line, red line, dim rectangle, blue dim rectangle, number and
  label; erased the cross by right-clicking;
- wrote and previewed a Markdown comment;
- loaded an SGF containing an unknown `ZZ` property and two variations, then wrote it back
  with the same structure and values;
- created a **5×9** board through the Custom… dropdown, confirmed the rectangular surface,
  and checked the 52×52 and 2×52 limits;
- exercised the View dropdowns for board size, coordinates, move numbers and numbering,
  next-move hints, zoom, game-tree hiding, and reset;
- entered an invalid custom size (`60*2`), confirmed the dialog stayed open with the inline
  range error, then entered `5*9` successfully;
- reloaded the page and confirmed the **5×9 board** and the selected **Chinese** language
  both survive;
- resized the Message panel with its splitter and confirmed the bottom bar is now a single
  24 px status row with no message log;
- squeezed the Info, Game Tree and Message panes down to their small state, including a
  48 px Game Tree;
- verified AR/LN line widths of **3.6 px / 5.4 px**;
- used **Insert Empty Node**, **Duplicate**, **Copy/Paste Variation**, **Flatten**,
  **Cut Current Node** and **Cut All After Current** from the expanded Edit menu, restoring
  each with Undo;
- confirmed the Edit menu has **no Delete Node** entry but still has **Cut Current Node**;
- cut all continuations after a two-child branch (15 → 13 nodes, current branch retained),
  pasted them back (15 nodes with both children restored);
- confirmed the last move is marked with a **red triangle**;
- changed **Move Numbers** and **Numbering** through their View dropdowns;
- confirmed the autoplay icon is distinct from First Child, the status bar has only the lower
  rule, and the menu bar contains no Video item;
- confirmed **Reload** prompted for unsaved changes, kept the same 4-node branch on
  `W[cc]` / move 2, and cleared dirty;
- imported two SGF files as branches (3 nodes total, two root children) and confirmed the
  imported node was current;
- opened the **Save As Picture** dialog, confirmed it initially selected the full **13×13**
  board, then exported a **6×5** region as a **500×444** / 293,745-byte PNG with labels on all
  four sides and goban lines clipped to the selected rectangle;
- reopened the dialog and confirmed the previous **6×5** selection was restored; dragged a
  separate **6×7** manual region on the board, then exported a grayscale JPEG through the same
  dialog and confirmed `image/jpeg`;
- `Ctrl+Q` opened the dialog without invoking a file picker until **OK** was pressed;
- marked a document dirty and confirmed the orange **UNSAVED** status, red file-label dot and
  title bullet; New Game and Open SGF both showed the unsaved-loss confirmation, and Cancel
  preserved the 2-node dirty document;
- verified board transforms on a 5×9 board: identity, 90° (9×5), 180°, horizontal and vertical
  flips; fixed physical clicks mapped to `aa`, `ai`, `ei`, `ea` and `ai`; **G** reset the
  orientation; transforms did not dirty the SGF;
- verified the fullscreen menu command and **F11** both issued a browser fullscreen request;
  Electron uses the native window IPC;
- loaded a six-node two-branch SGF and confirmed every tree connector path is orthogonal
  (`M/V/H`, no diagonal `L`); used the branch toggles to collapse 6 nodes to 2 (label `2/6
  nodes`), saw the `+` state and current node move to the collapsed branch, then expanded back
  to 6 with the `−` state;
- loaded `ff4_ex_new.sgf` and confirmed **Show Sibling Variations** labels all six children
  of the `Style & text type` node **A–F** (D16, D4, Q4, C17, C3, R3), and all four children
  after `W d16` **A–D**; no parent-sibling badges or ghost stones leaked onto the board;
- verified the last move uses the **red triangle**, and the hover ghost stays available;
- checked the toolbar **Coords / Nums** labels: white bold when active, dimmed when off;
- confirmed the compact View menu has four dropdowns and a working Show Sibling Variations
  entry;
- enabled **Edit → Read Only**: the game tree was locked, play produced no node, Save/Save As
  were disabled, Info/comment/board-size controls were disabled, and tree navigation still
  worked; the red **READ ONLY** status cell appeared and disappeared correctly;
- populated every Game Information field from SGF and edited Source `SO` successfully;
- confirmed the Comment tab starts with a three-line editor and shows the rendered Markdown
  comment below it; a 120 px resize survived reload, while Read Only still shows only the
  rendered preview;
- changed the rendered comment from 12 px to 15 px, confirmed the SGF text did not change,
  the 15 px size survived a page reload and loading a different SGF, and the app remained
  clean;
- chose **Edit → Edit Game Info** and confirmed the info panel grew to 1180×802 px at
  1440×1024, the Game Tree and Message panes stayed at 48 px, the Info tab was active and the
  Black field received focus;
- pressed the new **Done** button and confirmed the panel returned to its earlier
  394×324 px / 1045 px board layout and the button hid itself;
- confirmed Black/Black rank/Black team share the left column and White/White rank/White team
  the right column; the initial Info panel was 324 px tall, showed Game Name through Rules, and
  the Message panel was 81 px (two visible log lines);
- confirmed **Show Sibling Variations** produced no hint for a single main continuation and
  two hints at a real two-child branch;
- used the **←←/→→** toolbar buttons and Play-menu commands: fast forward moved 20 moves,
  fast rewind returned to the root; the Preferences step count accepted 5 and reset to 20;
- deleted a move from both Play and Edit modes using the new toolbar Delete Move button;
- opened **Options → Preferences**, verified six categories, applied theme/brightness/coordinates,
  stone-texture, focus-marker/colour, hidden markup, next/sibling hints, move-number range,
  numbering, label character, result title, sound, autoplay interval, fast-step count,
  variation preference, Komi, White-first, right-click undo and open-as-Read-Only settings;
- confirmed Cancel left settings unchanged and Reset Defaults only reset the dialog until OK;
- created a new game and confirmed the selected Komi and White-first defaults reached the SGF
  root; opening a file with open-as-Read-Only enabled locked it automatically;
- advanced with the Next control and confirmed the Message panel logs the selected move's
  FF[4] code;
- navigated to a node containing `CR`, `AR`, `LN`, `DD` and `SBKDD`, and confirmed all five
  property codes appear; also confirmed setup, markup, line, dim and `PL` edits log the
  updated property immediately;
- switched to the **Dark** theme through the Options dropdown and confirmed the old-board
  colours, golden grid, glassy black-stone specular highlight and warm rim;
- switched to the **Paper** theme and confirmed flat printed stones: solid black center
  `rgb(29,29,27)`, solid warm-white center `rgb(251,247,237)`, and thin ink outlines;
- switched **Language** and **Autoplay Delay** through their dropdowns and confirmed the
  values were applied;
- emulated **980×900** and confirmed the portrait workspace, hidden vertical splitter and
  450 px board pane; restored 1440×1024 afterwards;
- opened `?sgf=…&path=B1B2` and confirmed move 2 / `W[cc]` was selected;
- confirmed the setup stone tool toggles the same point between `AB` and `AE`;
- loaded `src/embed.html` and confirmed three auto-initialised widgets, 3/19/3 move cursors,
  the dark theme class and non-zero canvases;
- confirmed the message log prints the FF[4] move property (`1. B[cc]`, `2. W[dd]`);
- added ten recent files, confirmed the **seven-entry cap**, menu fit and the numbered labels,
  reopened the newest entry, then cleared the list;
- confirmed browser loads report the filename and “browser file picker (original folder
  unavailable)”; a stubbed File System Access picker used for **Save As** suggested the current
  filename `existing.sgf`, used the remembered `multigo-sgf-save` picker ID, wrote the SGF, and
  the following **Save** reused the same handle without reopening the picker; a further
  **Save As** passed the file handle as the picker's `startIn` folder and used the new current
  name;
- Electron sends the current full `filePath` into the Save As dialog so the native picker opens
  in the current file's folder (native runtime remains unexercised headlessly);
- confirmed the no-picker fallback still reports `Downloaded …` and the browser-controlled
  download location; Electron paths use the full filesystem path returned by the native dialog;
- loaded a record ending in `B[]`, `W[]` and confirmed both tree nodes show **`p`** with the
  `pass` tooltip;
- switched coordinates to **四4** and confirmed Arabic column numbers with Chinese row numerals;
- attached an engine from the Engine tab and confirmed the GTP handshake status;
- generated a move and confirmed the engine answer arrived as a normal tree node;
- ran analysis and read the win rate and candidate list in the Engine tab, including at the
  root, with the overlay drawn on the board;
- opened the docked GTP console, sent commands, and closed it by leaving the Engine tab;
- chose **Play → Score** on a 13×13 position with a black and a white wall and confirmed the
  docked **Score** tab showed Chinese, Area Scoring and Japanese results;
- confirmed the captured-stone bowls are already visible **during play** on a Japanese-rules
  game, showing exactly one white stone (no duplicated number) with the status bar reading
  `Captures: B 1 · W 0`;
- mirrored the sequence so White captured a Black stone and confirmed the white bowl shows the
  dark stone clearly on the light wood;
- confirmed the default seats place Black lower-right and White upper-left, then used
  **View → Swap Player Sides** and confirmed the bowls swapped corners and the setting restored;
- loaded the same position with `RU[Chinese]` and confirmed the bowls stay hidden;
- opened `preview/capture-sound-test.html`, captured one surrounded white stone and confirmed it
  left the goban for the black bowl while the page created two oscillators and a filtered rattle
  (body, bowl click and noise); repeated with three and eight stones and confirmed 24
  oscillators, eight stones in the bowl, and randomised 28–46 ms gaps with varying pitches;
- chose **Play → Estimate** and confirmed it entered Estimate mode with the sealed white stone
  already marked dead and all four results shown; **Play → Score** opened with no dead stones;
- clicked the lone white stone inside Black's area and confirmed its green dead marker, the
  score updates in all rule blocks, and the black bowl showed **1**;
- confirmed the 7×7 Area Scoring result moves from `B+12.5` before dead stones to `W+1.5`
  after, while the Chinese **Half-count result** stays `B+6.25` / `W+0.75`;
- loaded the same position with `HA[2]` and `KM[0.5]` and confirmed the Area table shows
  handicap **2**, White total **11.5** and Area result `B+16.5`;
- confirmed **Territory Scoring** is shown below Japanese Rule and the Territory table sits
  directly below the Area table, with White totals **6.5** before dead stones and **20.5** after;
- confirmed the compact scoring markers: black squares with white borders, white squares with
  black borders, borderless red shared points and green dead stones; dead black stones carry a
  white marker edge and dead white stones a black edge;
- changed the Score tab display font from 12 px to 14 px, then 16 px, and confirmed the A−/A+
  boxes stayed 20×18 px with no overlap; the Comment and Score font preferences are independent;
- confirmed new games and opened SGFs reset rotation/flip to zero and seating to Black at the
  bottom, with **BLACK**/**WHITE** labels at the bottom/top of the board pane;
- changed komi from 6.5 to 0 while scoring, returned to the Score tab and confirmed the Area
  result recalculated from `B+12.5` to `B+19`;
- pressed the inactive **Score** tab and confirmed it started a score session just like
  **Play → Score**;
- switched to **Dark** and confirmed the bowl wood stop colour is the goban rosewood
  `rgb(74, 45, 31)` and the bowl labels use the light gold board-label colour;
- scoring unit tests reproduce the MultiGo reference exactly: Chinese **30.75 / 18.25**
  before dead marking, **23.75 / 25.25** after; Japanese **17 / 6.5** before and
  **17 / 20.5** after, with results `B+6.25`, `W+0.75`, `B+10.5`, `W+3.5`;
- wrote the Japanese result to `RE` and confirmed it round-tripped into the SGF; with
  `RU[Chinese]`, **Write RE** stored the standard Area result (`B+12.5`); `Esc` closed scoring;
- shrank the board pane to 520 px and confirmed the bowls hid themselves;
- played two consecutive passes, saw the **Count Result** prompt, and confirmed accepting it
  opened the scoring card;
- rendered **8×8, 4×4 and 2×2** boards and confirmed the edge stones stay inside the canvas
  (14–17 px clearance) with the coordinate labels 8 px clear of the stones;
- no console exceptions.

All screenshots live in the [`preview/`](preview/) subfolder.

Screenshots: [main editor](preview/preview.png), [custom 5×9 board](preview/preview-custom.png),
[View menu](preview/preview-view-menu.png), [Edit menu](preview/preview-edit-menu.png),
[all six sibling variations A-F](preview/preview-variation-node23.png),
[all four variations A-D after W d16](preview/preview-variation-node24.png),
[Read Only mode](preview/preview-readonly.png), [Game Information fields](preview/preview-game-info.png),
[merged Options Preferences dialog](preview/preview-preferences.png),
[compact initial Info layout](preview/preview-r17-layout.png),
[unsaved indicator](preview/preview-dirty.png), [imported branches](preview/preview-import-branch.png),
[picture dialog](preview/preview-picture-dialog.png), [partial board picture](preview/preview-board-picture.png),
[rotated board](preview/preview-board-rotate.png), [flipped board](preview/preview-board-flip.png),
[focused Game Info panel](preview/preview-info-focus.png),
[restored layout after Done](preview/preview-info-restored.png),
[red last-move triangle](preview/preview-last-move.png), [last 10 move numbers](preview/preview-move-numbers.png),
[FF[4] property log](preview/preview-property-log.png),
[Chinese interface](preview/preview-chinese.png), [Options menu](preview/preview-options-menu.png),
[edit tools](preview/preview-edit.png), [comment tab](preview/preview-comment.png),
[triangle hover ghost](preview/preview-hover-tool.png),
[pass nodes](preview/preview-pass-tree.png), [recent files](preview/preview-recent.png),
[orthogonal game tree](preview/preview-tree-expanded.png), [collapsed branch](preview/preview-tree-collapsed.png),
[四4 coordinates](preview/preview-cjk.png),
[basic theme](preview/preview-theme-basic.png),
[classic theme](preview/preview-theme-classic.png), [flat theme](preview/preview-theme-flat.png),
[dark theme](preview/preview-theme-dark.png), [paper theme](preview/preview-theme-paper.png),
[portrait layout](preview/preview-portrait.png),
[engine analysis](preview/engine-analysis.png), [GTP console](preview/engine-console.png),
[engine configuration](preview/engines-config.png), [GNU Go playing](preview/gnugo-game.png),
[automatic engine play](preview/engine-auto.png),
[reference scoring before dead stones](preview/preview-scoring-reference.png),
[reference scoring after dead stones](preview/preview-scoring-reference-dead.png),
[dual-rule score card](preview/preview-score.png),
[play-time captured-stone bowls](preview/preview-bowls.png),
[captured black stone in the white bowl](preview/preview-bowls-white.png),
[capture sound test](preview/preview-capture-sound.png),
[Play > Estimate](preview/preview-estimate.png), [Play > Score](preview/preview-score.png),
[8×8 board with edge stones](preview/preview-8x8.png)
and [embeds](preview/preview-embed.png).

The four theme images are the same 13×13 position captured at 1440×1024 by
`scripts/verify-themes-ui.mjs`.

**Electron caveat:** Electron needs an interactive desktop and, in this restricted agent
session, only started with `--no-sandbox --disable-gpu`. The window, engine IPC and CDP tests
ran that way; native dialogs and installers were not exercised here. Run `npm start` from a
normal interactive desktop terminal.

## Install on Windows

MultiGo Neo ships as a normal Windows application — no Node.js, no internet connection and
no Microsoft Store required.

1. Download **`MultiGo-Neo-1.1.43-setup.exe`** from the
   [Releases page](https://github.com/lots/my-MultiGoNeo/releases), or build it yourself
   (see *Standalone build* below).
2. Run the installer. It is per-user by default, so it does not ask for administrator
   rights, and it lets you choose the install folder, a desktop shortcut and a Start-menu
   entry.
3. Launch **MultiGo Neo** from the shortcut.

`MultiGo-Neo-1.1.43-portable.exe` is the same app as a single portable executable — copy it
to a USB stick and run it; nothing is installed.

**PDF manuals (optional):** the installer, portable exe and web zip carry the Markdown manuals
but not the PDF editions. Download `MultiGo-Neo-1.1.43-docs.zip` and extract its PDFs beside
`MultiGo Neo.exe` (installed app), beside the portable exe, or beside `index.html` (browser
build). **Help → README (PDF)**, **Features (PDF)**, **Tutorial (PDF)** and
**Reference (PDF)** then open them. Without the archive, those entries offer to open the
Releases page; **Help → Get PDF Manuals…** always opens it. The PDFs can also be opened
directly from the archive.

**Open SGF by double-clicking:** the installer registers the `.sgf` file association, so
double-clicking an SGF in File Explorer launches MultiGo Neo and loads that file. If the app is
already running, the existing window is focused and the file is opened there; unsaved changes
are confirmed first. For the portable build, use **Open with → Choose another app** once to
associate the portable executable with `.sgf`; it accepts the file path from Explorer and then
behaves the same way.

**Requirements:** Windows 10 or Windows 11, 64-bit (x64). Windows 11 on ARM runs the x64
build through the built-in emulation.

**Offline:** the app never needs a network connection. All code, styles, themes, icons and
SGF libraries are packed inside `app.asar`, every resource loads from `file://`, and the
pages carry `connect-src 'none'` in their Content-Security-Policy. There is no
auto-updater, no telemetry and no CDN.

**Unsigned build:** the installers are not code-signed, so SmartScreen may show
"Windows protected your PC" the first time. Choose **More info → Run anyway**. Signing with
an Authenticode certificate removes the warning.

## Clone and run

```powershell
git clone https://github.com/lots/my-MultiGoNeo.git
cd my-MultiGoNeo
npm ci            # dependencies, including the Sabaki libraries and esbuild
npm start         # Electron window
```

`npm ci` restores `node_modules/` from `package-lock.json`. `src/sabaki-bundle.js` is
committed, so the browser preview works without a build step.

## Portable web build (USB)

`npm run dist:web` assembles a self-contained browser copy in `web-portable/`:

```
web-portable/
  index.html          <- open this
  styles.css  themes/  *.js
  README.txt  LICENSE  license.html
  Open MultiGo Neo.cmd
```

Copy the whole folder to a USB stick and double-click `index.html` on any Windows PC with
Chrome or Edge. No installation, no local server and no internet connection are needed: every
stylesheet, theme and script is referenced relatively inside the folder, and nothing is fetched
at runtime.

The PDF manuals are not copied into the folder or the web zip (they are several megabytes
compared with about 1 MB for the app); they are written to the separate
`release/MultiGo-Neo-<version>-docs.zip`.
Extract that archive beside `index.html` to make the Help → PDF entries open their PDFs.
Browser-only limits: GTP engines, native Open/Save dialogs, the `.sgf` Explorer association and
the installers are Electron-only. Open/Save use the browser's file picker and downloads;
settings, theme, recent files and layout live in the browser's `localStorage` for that folder.
The generated folder is git-ignored (`web-portable/`); run `npm run dist:web` after source
changes. The same command also writes the matching `release/MultiGo-Neo-<version>-web.zip` from
the freshly built folder, and that is the file attached to each GitHub release. Use the folder
for direct USB copying and the zip for downloads or archiving; because both are produced by one
command, they cannot drift apart.

### Bundled SGF study records

Both distribution paths include the 13×13 study records from `AQ\sgf\十三路打谱操` under
`sgf\十三路打谱操`:

- **Installer** — `<install folder>\sgf\十三路打谱操` next to `MultiGo Neo.exe`.
- **Portable exe** — inside the extracted app folder at `sgf\十三路打谱操`.
- **Web build** — `web-portable\sgf\十三路打谱操`.

The source folder is local and git-ignored, so a clean clone or CI build simply omits the
records. Both builders copy the folder fresh on every run: update the SGFs in
`AQ\sgf\十三路打谱操`, then run `npm run dist:web` and `npm run dist:win` to refresh the
packages.

### Documentation in the package

Every distribution form carries the Markdown sources at its root, so the manuals can be read
offline with any text editor:

- **`README.md`** — the full manual, menus, shortcuts and SGF details.
- **`Features.md`** — the tabulated feature register.
- **`Tutorial.md`** — the beginner tutorial.
- **`Reference.md`** — the command-by-command lookup reference.

The installed app places them next to `MultiGo Neo.exe`; the portable build has them at the
extracted app root; the web folder/zip has them beside `index.html`.

The print-ready PDF editions are no longer bundled. At their original full-resolution size
they were about 35 MB — 97% of the web zip and a large share of the installer — so they ship
as the optional `release/MultiGo-Neo-<version>-docs.zip` (built automatically by `dist:win`,
`dist:mac`, `dist:linux` and `dist:web`; standalone command: `npm run docs:zip`). Its four
PDFs are `README.pdf`, `Features.pdf`, `Tutorial.pdf` and `Reference.pdf`, plus
`PDF-Manuals.txt` with the extraction instructions. Extract them beside `MultiGo Neo.exe`
(installed app), beside the portable exe, or beside `index.html` (web build);
**Help → README (PDF)** and friends then find them. Without the PDFs, those entries show a
dialog offering the Releases page, and **Help → Get PDF Manuals…** opens it directly.

Regenerate the PDFs after editing the Markdown with:

```powershell
node scripts/build-docs-pdf.mjs
```

The generator uses marked for Markdown and Chrome DevTools print-to-PDF, with A4 print CSS in
`scripts/build-docs-pdf.mjs`. Before printing, it replaces each large screenshot (in the live
page only) with a canvas-generated JPEG at most 1200 px wide (quality 0.82), which cuts the
four PDFs from ~35 MB to ~8.5 MB and the docs zip to ~6.4 MB. Then run `npm run docs:zip` (or
any `dist*` command) to refresh the docs archive.

## Run

```powershell
npm start          # Electron window
npm test           # tree/SGF, position-path, GTP and engine-config tests
npm run test:path  # position-path parser only
npm run test:gtp   # GTP session against the fake-engine fixture
npm run test:engines  # engine configuration load/save
npm run test:legacy
npm run bundle     # rebuild src/sabaki-bundle.js after changing src/vendor or src/sabaki-entry.js
npm start -- --path=B1B2   # Electron opens with a pending position path
```

Browser previews:

```powershell
start src\index.html
start src\embed.html   # zero-JS embed examples
```

Standalone build:

```powershell
npm run icon       # regenerate build/icon.ico (equivalent: scripts/make-icon.ps1)
npm run pack       # unpacked app in release/win-unpacked
npm run dist:win   # NSIS installer + portable exe in release/
```

Artifacts:

- `release/MultiGo-Neo-1.1.43-setup.exe` — NSIS installer (per-user, selectable folder).
- `release/MultiGo-Neo-1.1.43-portable.exe` — single-file portable build.
- `release/MultiGo-Neo-1.1.43-web.zip` — portable web build, written by `npm run dist:web`.
- `release/MultiGo-Neo-1.1.43-docs.zip` — optional PDF manuals, with downscaled screenshots.
- `README.md`, `Features.md`, `Tutorial.md`, `Reference.md` — also copied to the install root and web folder.
- `release/win-unpacked/MultiGo Neo.exe` — unpacked application.

The package contains only the app sources in `resources/app.asar` plus the Electron runtime;
it does not embed `node_modules`, build caches, test folders or `.git`. Packaging keeps only the
`en-US` Chromium locale (dropping 54 language packs, about 44 MB unpacked) and removes the unused
`resources/default_app.asar` stub. The inspected 1.1.9 build is about **289 MB unpacked**, with a
**92.6 MB** installer and **85.2 MB** portable exe.

The first build downloads the NSIS toolchain once into `ELECTRON_BUILDER_CACHE`;
`electronDist` points at `node_modules/electron/dist`, so the Electron binary is not
downloaded again. Code signing is skipped unless a certificate is configured
(`CSC_LINK` / `CSC_KEY_PASSWORD`).

## Controls

| Action | How |
| --- | --- |
| Play | Click an intersection |
| Move log | Message panel shows `N. B[xy]` / `N. W[xy]` and non-move codes such as `DD[...]`, `AR[...]`, `LN[...]` |
| Recent files | File → Recent Files (last 7) |
| Coordinate style | View → Coordinates dropdown (None / A1 / 1–1 / 四4) |
| Board size | Toolbar or View → Board Size dropdown; `Custom…` accepts `5*9` |
| View modes | View dropdowns: board size, coordinates, numbers, numbering |
| Next-move hint | View → Show Next Moves (current branch only) |
| Sibling hints | View → Show Sibling Variations (all child variations, A/B/C…) |
| Tree branches | Click `−`/`+` beside a branch node to collapse/expand its subtree |
| Board theme | Options → Theme dropdown or Options → Preferences → View → Board |
| Preferences | Options → Preferences…; OK applies, Cancel discards |
| Read Only | Edit → Read Only; navigation only, save disabled |
| Comment editor | Comment tab; three-line editor, vertically resizable, height remembered; rendered Markdown below |
| Comment display size | A− / A+ in the Comment header; 12–36 px, persisted per app and never written to the SGF |
| Navigate while commenting | `Ctrl+Shift+↑/↓` previous/next move in the current branch; `Ctrl+Shift+←/→` previous/next branch; comment focus stays |
| Save while typing | `Ctrl+S` / `Ctrl+Shift+S` from comment or game-info fields; pending comment is committed first |
| Score display size | A− / A+ in the Score tab header; 12–36 px, independent app preference |
| Edit Game Info | Edit → Edit Game Info; maximizes the Info panel and focuses Black; **Done** restores the previous layout |
| Responsive layout | View → Responsive Layout (auto below 1120 px) |
| Copy position link | Tools → Copy Position Link |
| Position path | `?sgf=…&path=…` or Electron `--path=…` |
| Language | Options → Language dropdown |
| Coords / Nums buttons | White bold when active, dimmed when off |
| Message panel | Lower-right panel; resize with its splitter, clear with Clear |
| Full screen | `F11` |
| Pass | `P` or toolbar Pass |
| Edit mode | `Ctrl+E` or the edit button |
| Tools | `Ctrl+1`…`Ctrl+9`; dim is `Ctrl+Shift+D` |
| Line/arrow/dim colour | Colour swatches in the edit bar |
| Erase a mark | Right-click it in edit mode |
| Parent / first child | `↑` / `↓` |
| Sibling variations | `←` / `→` |
| Root / end of variation | `Home` / `End` |
| Auto-play / pause | `Space` |
| Toggle player to move | `Ctrl+Shift+P` |
| Delete move | Toolbar Delete Move, Play menu, or `Ctrl+Delete`; the Edit menu uses Cut Current Node instead |
| Cut current / after | Edit → Cut Current Node; Advanced → Delete All After Current |
| Fast rewind / forward | Toolbar ←← / →→ or Play menu; step count in Preferences → View → Board |
| Rotate / flip board | View → Rotate Clockwise, Flip Horizontally, Flip Vertically |
| Reset board orientation | View → Reset Board or `G` |
| Full screen | View → Toggle Full Screen or `F11` |
| Cut / copy / paste variation | `Ctrl+Alt+X` / `Ctrl+Alt+C` / `Ctrl+Alt+V` |
| Duplicate / insert node | `Ctrl+Alt+D` / `Ctrl+Alt+N` |
| Flatten variation | `Ctrl+Alt+F` |
| Move-number count | View → Move Numbers dropdown |
| Undo / redo | `Ctrl+Z` / `Ctrl+Shift+Z` |
| New / open / save SGF | `Ctrl+N` / `Ctrl+O` / `Ctrl+S` |
| New window | File → New Window (`Ctrl+Shift+N`); the browser build opens a new tab |
| Open SGF from Explorer | Double-click the associated `.sgf` (installer registers it; portable: Open with → Choose another app) |
| Save SGF As | `Ctrl+Shift+S` |
| Reload current file | File → Reload |
| Import files as branches | File → Import Files as Branch… |
| Save board as picture | File → Save Board as Picture or `Ctrl+Q` (PNG/JPEG, partial selection) |
| Quit | File → Quit, `Ctrl+Shift+Q`, or the window X (same unsaved-game confirmation; desktop only) |
| Copy / paste SGF | `Ctrl+Shift+C` / `Ctrl+Shift+V` |
| Engine tab | Click **Engine** next to Info / Comment |
| Manage engines | Engine → Manage Engines… |
| Attach / detach engine | Engine → Attach Engine; the same item becomes Detach Engine |
| Generate Move | Engine → Generate Move (or the Engine tab button) |
| Engine analysis | Engine → Analysis |
| GTP console | Engine → GTP Console… |
| Estimate / Score | Play → Estimate (`Ctrl+Shift+E`) or Play → Score (`Ctrl+Shift+R`); click stones to mark them dead |
| Close scoring | `Esc` or the **Done** button in the scoring card |
| Captured-stone bowls | View → Show Go Bowls (Japanese games, wide board panes only) |
| Swap player seats | View → Swap Player Sides |
| Menus | `Alt+F / E / A / P / V / T / O / H / G` |
| Help | `F1` |

## SGF support and limits

### Modified FF[4]

Game files are SGF **FF[4]**, and standard FF[4] from other editors opens unchanged. On top
of the format, MultiGo Neo writes a small, documented extension set — the **modified FF[4]**
dialect inherited from the my-Sabaki fork — so colours survive a save/load round trip:

| Extension | Written as | Notes |
| --- | --- | --- |
| Coloured lines and arrows | `LN[aa:ae:red]`, `AR[ha:he:blue]` | The optional third component names the colour: `black`, `white`, `red`, `yellow`, `blue`, `green`. |
| Coloured dim rectangles | `DD[kk:mm]` plus `SBKDD[blue:kk:mm]` | The standard `DD` still dims the region in other viewers; the private `SBKDD` companion stores the colour. |
| Producer tag | `AP[MultiGo Neo:1.0]` | Identifies the app in newly created files. |

Everything else stays untouched FF[4]: unknown properties, variations, setup stones, comments
and markup are preserved losslessly, which the round-trip tests cover. Other readers ignore
`SBKDD` and keep dimming the correct area from `DD`; a reader that does not implement the
fork's colour extension may ignore or mis-read the third `AR`/`LN` value.

Supported root properties: `GM`, `FF`, `CA`, `AP`, `SZ`, `PB`, `BR`, `PW`, `WR`, `RE`,
`KM`, `HA`, `RU`, `DT`, `EV`, `PC`, `GN`, `GC`, `C`.

Setup and markup: `AB`, `AW`, `AE`, `PL`, `B`, `W`, `C`, `CR`, `MA`, `SQ`, `TR`, `LB`, `L`,
`AR`, `LN`, `DD`, `SBKDD`, `BM`, `TE`, `DO`, `IT`.

Known limitations of this milestone:

- **Only the first game tree in a collection is loaded.** Saving writes that one tree.
- **No NGF, GIB or UGF import.** SGF only for now.
- **No find/hotspot mode or guess mode.** Scoring is manual: seki and life-and-death are the
  player's judgement; Estimate offers a heuristic dead-stone suggestion that you can correct.
- **GTP engines are external programs**: GNU Go has no analysis command, analysis interval and
  win-rate graph are not configurable yet, and engine-vs-engine play is not implemented.
- Markdown is a [safe subset](#supported-comment-markdown), not full Sabaki react-markdown; code blocks and images are not
  rendered as code/images.
- No user theme/texture **directory** (the five built-in CSS themes are fixed), no
  board-transformation UI, and no full localization of runtime log messages (the editor
  interface itself is bilingual).
- `HA` is stored as a root property; automatic handicap stone placement is not applied.
- Star points on very large or irregular boards use the simple edge/centre rule, not a
  tournament-specific hoshi table.
- Display labels above 25 columns continue with `AA`…`AZ`; SGF coordinates use the standard
  `a`–`z`/`A`–`Z` 52-point alphabet.
- The dialog-folder memory is in-memory for the current app session.

## Architecture

```
src/sabaki-entry.js       imports the Sabaki libraries + my-Sabaki modules
src/vendor/gametree.js    adapted from my-Sabaki (MIT): board/markup extraction, game info
src/vendor/linecolor.js   adapted from my-Sabaki (MIT): coloured AR/LN values
src/vendor/dim.js         adapted from my-Sabaki (MIT): DD/SBKDD rectangles
src/sabaki-bundle.js      esbuild IIFE bundle exposing window.SabakiLibs
src/path-spec.js          position-path parser/resolver/builder, shared with the embed
src/scoring.js            territory/area scoring, dead-stone lifting, dame and ownership
src/engine-core.js        GTP vertex/analysis/sync helpers shared by renderer and tests
src/engine.js             engine list, attach/detach, sync, analysis overlay, console
src/index.html            menus, toolbars, tabs, board, graph, dialogs
src/styles.css            MultiGo Neo shell, edit bar, tabs, graph, comments, portrait layout
src/themes/*.css          Basic / Classic / Flat / Dark / Paper board palettes (CSS custom properties)
src/themes/basic-board.png  MultiGo 4.4.4 stock 50x50 board tile used by Basic
src/renderer.js           tree state, canvas rendering, tools, themes, overlays, file actions
src/embed.html            zero-JS embed examples
src/embed.js              auto-init canvas viewer for [data-multigo] elements
src/embed.css             embed widget and demo-page styles
electron/main.js          native window, dialogs, folder memory, IPC, --path
electron/gtp.js           dependency-free GTP controller (framing, streaming, timeouts)
electron/engine-config.js reader/writer for engines/engines.json
electron/engine-manager.js  engine process registry and IPC event forwarding
electron/preload.js       contextBridge API
engines/*.cmd             local engine shims (GNU Go, Fuego, Pachi, KataGo, Leela, AQ, Zen)
engines/engines.json      hand-editable engine connection list shared with Manage Engines
engines/README.md         shim and configuration reference
scripts/test-tree.js      5 tree/SGF/go-board tests
scripts/test-path.js      5 position-path tests
scripts/test-scoring.js   13 territory/area scoring and estimator tests, including the MultiGo 7×7 reference and standard Area/handicap checks
scripts/test-gtp.js       GTP controller, analysis parsing and sync-command tests
scripts/test-engine-config.js  engine JSON load/save/path tests
scripts/test-sgf-limit.js  SGF size-ceiling resolution, fallback and clamping tests
scripts/test-sgf-guard.js  IPC size guard, import skip report and save-ceiling tests
scripts/fixtures/fake-gtp-engine.js  deterministic GTP engine for tests and CDP runs
scripts/test-engine.js    legacy coordinate/rules tests
scripts/verify-port-ui.mjs CDP test for the seven ported ideas and screenshots
scripts/verify-requests-ui.mjs CDP test for FF[4] logs, recents, pass labels and 四4
scripts/verify-menu-ui.mjs CDP test for dropdown menus, branch hints, toolbar state and nav logs
scripts/verify-properties-ui.mjs CDP test for FF[4] logging of non-move properties
scripts/verify-tree-ui.mjs CDP UI smoke test and screenshot generator
scripts/verify-view-ui.mjs CDP test for custom boards and View controls
scripts/verify-options-ui.mjs CDP test for validation, messages, language and persistence
scripts/verify-edit-ui.mjs CDP test for Edit operations, panel limits and move markers
scripts/verify-review-ui.mjs CDP test for sibling badges, Read Only, game info and comment editor
scripts/verify-r17-ui.mjs CDP test for player columns, compact panes, single-branch hints, fast/steps, delete and comment height
scripts/verify-tree-collapse-ui.mjs CDP test for orthogonal tree bones and branch expand/collapse
scripts/verify-tree-main-ui.mjs CDP test for leftmost main variation, 1.32x row pitch, 64 px columns, bottom toggles and initial collapse
scripts/verify-node-name-ui.mjs CDP test for N labels, the inline tree editor, and the Node name/Variations sections above the Game Tree
scripts/verify-paper-theme-ui.mjs CDP test for flat printed stones in the Paper theme
scripts/verify-dirty-transform-ui.mjs CDP test for unsaved prompts, board transforms, G reset and fullscreen
scripts/verify-file-tools-ui.mjs CDP test for Reload, branch imports, board PNG export and Ctrl-Q
scripts/verify-comment-font-ui.mjs CDP test for adjustable comment font persistence
scripts/verify-comment-nav-ui.mjs CDP test for comment-focused branch navigation, focus retention and Ctrl+S
scripts/verify-themes-ui.mjs CDP capture of the four 13x13 theme screenshots
scripts/verify-count-ui.mjs CDP test for dual-rule Estimate/Score, dead stones, markers, bowls, RE and double passes
scripts/verify-capture-sound-ui.mjs CDP test that a real capture creates the bowl sound
preview/capture-sound-test.html  standalone sound-test page for the capture voice
scripts/render-capture-sound.mjs  renders preview/capture-sound.wav and its cue manifest
scripts/verify-capture-sound-test-ui.mjs CDP + WAV test for the sound-test page
scripts/verify-setup-ui.mjs CDP test for merged Preferences categories, apply/cancel/reset and defaults
scripts/verify-engine-ui.mjs CDP test for attach, genmove, analysis and the GTP console
scripts/build-sabaki-bundle.mjs  rebuilds src/sabaki-bundle.js
scripts/make-icon.ps1     publishes asset/MultiGo-Neo-classic.ico into build/ (no external tools)
build/icon.ico            shared Windows icon for the app, installer, uninstaller and portable exe (16-256 px)
build/icon-512.png        512 px icon export for store/desktop use
```

`window.SabakiLibs` exposes `GameTree`, `Board`, `sgf`, `getBoard`, `getGameInfo`,
`getMatrixDict`, `getPlayer`, the line-colour helpers and the dim helpers. The renderer is
plain DOM/canvas; no front-end framework was introduced.

### Attribution

The Sabaki/my-Sabaki modules in `src/vendor` are adapted from
[`lots/my-Sabaki`](https://github.com/lots/my-Sabaki) / [SabakiHQ](https://github.com/SabakiHQ),
MIT licensed. The original copyright and licence terms apply. The visual shell,
canvas renderer, tabs and game graph presentation are this project's own work.

## Reference

- [`study/my-Sabaki`](study/my-Sabaki) — source snapshot of
  [`lots/my-Sabaki`](https://github.com/lots/my-Sabaki), the primary functional reference
  (study fork of Sabaki 0.60.2). [`study/README.md`](study/README.md) records the exact
  commit and the licences.
- [SabakiHQ/Sabaki](https://github.com/SabakiHQ/Sabaki) — upstream project and libraries
- [`study/design/my-Fig-test2.png`](study/design/my-Fig-test2.png) — the MultiGo screenshot
  that started this evolution
- [`study/design/my-Fig-test.figcraft`](study/design/my-Fig-test.figcraft) /
  [`study/design/my-Fig-test.png`](study/design/my-Fig-test.png) — original design files
  (unchanged)
- [`study/design/old-board/`](study/design/old-board) — old-board photographs used as the
  colour reference for the **Dark** theme

## Next phases

1. Automatic dead-stone suggestion and score-drawer refinements for scoring.
2. Engine-vs-engine play, configurable analysis interval/visits, win-rate graph, engine presets and score-lead display refinements.
3. NGF/GIB/UGF import, collections/game chooser.
4. Find/hotspots, guess mode, board transformations, and full SGF property editing.
5. User theme/texture packs, richer Markdown, and complete localization of runtime messages.
