# Demand Desk — ABAP Work Tracker

A single, self-contained HTML file for tracking ABAP demands/tasks, branching
subtasks, objects touched, and transport requests. **No install, no admin
rights, fully offline, portable.**

## How to run
Double-click `DemandDesk.html`. It opens in your default browser (use **Edge**
or **Chrome** for the best file experience). Nothing to install.

**For changes to the app** (not needed to use it): the source lives in `src/` — the
page shell, the styles in `src/css/` and the code in `src/js/`, one file per area.
`python build.py` assembles them into the single `DemandDesk.html`;
`python build.py --check` confirms the built file matches the source. Edit `src/`,
never the built file.

## Appearance
**Bench is the default look** — the Instrument aesthetic from the Bench utility
cockpit, in **Paper** (light) and **Backlit** (dark), with the **Instrument v2**
pieces where they carry a value or a state: the save state as a status light
(live · not written yet · no file chosen · file changed on disk — hover for the cause
and the fix), a wordmark that only moves while something is working, a dot-matrix
clock on Today and a dot-matrix *Hours logged* on Effort (a new value wipes in), a
transport's route as a rail (reached stations with their dates, the next import
pulsing), a task's rail from the ask to the answer, leader callouts on the peak and
this week in *Where the hours went*, a *Days on it* dot calendar on a demand's
Effort tab, sliding segmented controls, and a demand's ID that settles in as you
open it. Under **⋯ → Settings → Appearance** pick **Follow Windows** (default),
**Paper** or **Backlit**; the **☀ / 🌙** button in the title bar flips Paper ↔ Backlit.
(The three classic themes — Dark, Light, Instrument White — were retired in v48; a
browser that had one saved opens in Bench.)

**Line icons.** Every icon is a line drawing in the side rail's style — one stroke
weight, the colour of the text around it — so it follows Paper, Backlit and the
status colours. (The app used emoji until v48; they're swapped for their line icon
as the page draws. Dropdown options and tooltips, which can only hold text, keep
the character; ✓ ✕ ✎ stay as typed marks.)

**Dialogs.** The app asks its own questions — never the browser's grey prompt or
confirm box — above whatever is open: Enter for OK, Esc to cancel. Deleting doesn't
ask "are you sure?": it happens, and **Deleted … · Undo** shows for five seconds
(everything as it was is kept that long). Only what can't be undone still asks, in
red — deleting an image file, removing encryption, deleting a comment.

**What Bench adds**
- **Shell:** an icon rail on the left (with a sliding indicator, counts for
  active demands, open tasks and open meeting actions, and Settings at the
  bottom), an animated wordmark and clock in the title bar, and a **status bar**:
  which file you're linked to, whether it's saved, a live
  **"autosave in N s"** countdown, and totals.
- **Today becomes a cockpit**, read straight from your data file:
  - a banner with the date, a greeting, your headline numbers, search and quick
    actions, over a flow field whose colours are your demand statuses (more
    demands in a status → more of that colour);
  - **Active demands** ring (split by status), **Overdue radar** (distance from
    the centre = days late; inner ring = due within 7 days; the four most urgent
    are labelled), **Waiting** gauge (longest open wait against a 30-day follow-up
    rule) and **Go-live** (how many transports wait at DEV / QA / PRD in your two
    busiest landscapes) — each tile opens the matching view of your demand list;
    *Overdue & due soon* opens only the demands late or due within 7 days. The
    counts in the greeting line (active, overdue, clashes, short of go-live) are
    links to the same views;
  - **Transport pipeline:** one bead per **demand**, per landscape, at the
    furthest system its transports have reached (*10421 ×3* = three of them
    there). Hover a bead to see its transports and where they're headed; click to
    open them. A hollow ring is not released, a pulse is waiting for its next
    import; Prod shows an active or coming change freeze;
  - **Epic rings** (share of demands done, follow-ups due) and a **10-week
    calendar** of freezes, recurring duties, due dates and next actions;
  - then the usual **Needs attention** cards and today's journal.
- **Demands:** status is a segmented control; changing it sends a dot flying to
  the demand's card, which flashes. Each transport card shows its **route**
  Dev → QA → Prod (lit up to where it has reached, the go-live target ringed, a
  dot travelling toward the next import, a pulsing ring if unreleased). Tabs have
  a sliding indicator. An **object clash** shows as a band under the title
  (in every theme) — with two orbiting dots in Bench.
- **Demand page:** a header with the ID line (◆ epic and wave link to the
  epic), a large title, and a readouts strip — received, due (days late),
  age, system/client, go-live (TRs at the target), subtasks, rework, waiting
  on. Next action and object clash appear as bands under it. Every tab's
  sections sit in framed panels; notes are writing panels; subtasks, actions
  and comments are dotted rows with dot checkboxes; **History is a timeline**
  with a dot per event in its status colour.
- **Epic page:** a header with the epic's status control and ✎ Edit (name,
  code, owner, target, status, role, how often to chase), 📄 Epic brief,
  📋 Run sheet and 🔗 Assign demands; readouts for demands, done, overdue,
  transports short of go-live, waiting on others, days to target and story
  size; a ⏸ Parked band when nothing of yours is moving. **Overview puts the
  Story first** — add entries, filter sources, every event on one timeline —
  with a side column: **Waiting on others** (a gauge per team of days since you
  last chased them against your follow-up interval, and 📞 Checked in / 💤 /
  ✓ right there), **Waves** (progress and target) and the epic's **Demands**.
  *Scope & go-live* holds the description, wave targets, go-live readiness,
  objects and transports; *Waiting on others* keeps the full editable table.
- **Every other workspace** (Debug, Journal, Meetings, Playbook, Vault) gets the
  same voice: large titles, labelled fields, panels per section, dotted rows.
- **Entrances:** content rises in when you arrive somewhere, never on ordinary
  edits.
- **Motion** — ⋯ → Settings → Motion: *Follow Windows* (default; honours
  Windows' "reduce animations"), *Calm*, *Full*, or *Off*. Off keeps every
  instrument, just still. **Full** adds motion tied to what happens:
  - **Power-on** — once a session Today wipes in panel by panel behind a scan line,
    and its readouts count up from zero.
  - **Rolling readouts** — a number that changes rolls to its new value.
  - **Transports travel** — on the board, a recorded import sends a dot along the
    route to the station it reached.
  - **Done becomes a dot** — ticking a step sends a trail of dots into the day's
    hours bar, which fills dot by dot; a full working day closes a ring beside it.
  - **Save ripple** — a save sends one ring of dots outward across the page.
  - **Workspaces sweep in** behind a scan line; **search results decode** in; the
    **Seen before** box gets one sweep when you open a demand.
  - **A running timer** has a small scope trace beside it; **late agenda rows**
    breathe.
- **▶ Replay** — on Review (the chosen period) and the Friday wrap-up (the week):
  the period played back in up to 16 seconds — a dot a day sized by hours and
  coloured by where they went, the date running, counters for hours, deliveries,
  transport moves, wins and tasks, and what happened as it passes. Esc closes;
  ↻ plays it again. Works at any motion level.
- **Greeting** — optionally put your first name in Settings.

**Instrument White** (once a theme of its own, now the basis of Bench) is the scientific-plotter aesthetic from the Yantra
dashboard (see `instrument-white/`), the same one Team Desk offers: white paper
with a faint engineering dot-grid, hairline rules, corner registration tics on
every panel, uppercase silkscreen micro-labels, and tabular monospaced figures.
Colour is reserved for meaning — ink carries all structure, so anything coloured
is a real state. The pens are fixed for the life of the app:

| Pen | Used for |
|---|---|
| prussian `#1B4FA0` | Open · Development tier · links |
| saffron `#CF7A12` (Backlit `#FFB24D`) | In progress · QA tier · waiting & warnings |
| viridian `#0E7C63` | Delivered · Production tier · reached / good |
| cinnabar `#D93A1E` | Bug · overdue · expired (the "past a limit" pen) |
| violet `#6B3FA0` | projects · Transports of Copies |

Typography uses three faces, all stock on Windows so nothing needs installing:
**Bahnschrift** (Windows' DIN — the typeface of engineering drawings) for the
uppercase silkscreen micro-labels, **Cascadia Mono** for every figure (tabular,
so numbers don't jitter as they change), and Segoe UI Variable for prose. The
page sits on a faint engineering dot-grid, with each panel reading as a sheet of
paper laid on the blueprint.

Theme, motion and greeting are remembered on this browser (display preferences,
not part of your data file — so they also work on the lock screen) and the theme
is applied before the first paint, with no flash.

## Saving your data
- Click **💾 Save** (or `Ctrl+S`). The first time, pick where to keep your
  `.json` data file (e.g. a OneDrive or Documents folder).
- After that, Save writes straight back to that file.
- **Auto-save** — once a file is connected, the app also writes to it
  automatically within ~30 seconds of a change, however long you keep working (header shows
  "✓ Auto-saved"). Close the window before that and the app remembers: next time it opens as
  *Unsaved* and writes the changes as soon as the file is connected. No more forgetting Ctrl+S. Toggle it in the **⋯ menu**;
  the defensive save guard still applies (a suspicious or suddenly-empty
  state is never auto-written).
- **📂 Open** reconnects to an existing `.json` file — do this each time you
  reopen the app so it writes to the same file.
- Every change is also auto-mirrored to the browser's local storage as a safety
  net, so an accidental close won't lose work. The **⋯ menu → Restore** brings
  that back.

## 🧳 Handover pack
Today sidebar or ⋯ menu. One document for the colleague covering your open work
while you're away: who it's for, the away dates, an opening note, then an *at a
glance* table and, per demand, where it stands, the next action, open subtasks,
transports and what's still short of Prod, object clashes, reference entries
(secrets left out), debugging in progress with its resume note, latest comments
and open action points from linked meetings. It ends with other teams you're
waiting on (from the epics) and freezes / recurring duties (optionally your
tasks due before you're back) that fall in the period. Choose which demands go in (default: open work
plus delivered-but-not-in-Prod). Copy as Markdown, download .md, or print to PDF.

## Portability
Copy `DemandDesk.html` **and** your `.json` data file to any folder, USB stick,
or OneDrive. Open the HTML there, then **📂 Open** the JSON. Identical anywhere.

## Workspaces (top nav)
**Today**, **Demands**, **Tasks**, **Epics**, **Debug**, **Journal**, **Meetings**,
**Playbook**, and **🔒 Vault** — switch between them in the header. The search box
(top, or `Ctrl+K`) spans all of them.

### Today (the cockpit — default landing)
A cross-cutting dashboard that pulls everything needing attention into one glance:
**Overdue**, **Bugs / Rework**, **Go-live: TRs not yet at Prod** (counting ToC
coverage), **Waiting on** (blocked demands), **Due this week**, **Open action
points** (from meetings),
**Recurring processes due** and **Freeze periods** (from the Playbook), **Stale**
(open, untouched 14d+), **Debug sessions gone quiet** (active but untouched 14d+ —
one click **✓ Resolved** or **⏸ Paused** right on the card), plus today's journal.
Click any item to jump straight to it.
- **Today's agenda** — the first thing under the greeting: one ordered list of what
  the day asks of you, late items first — next steps due (demands and tasks), your
  own meeting action points due, **follow-ups** on what you've waited on for 3+ days,
  and demands or tasks due. Each is done right there: **✓ Done**
  / **Move** on a step, **✓ Done** / **↗ Task** on an action point, **Chased** /
  **Answer in** on a follow-up (a chase is noted in History and the follow-up comes
  back 3 days later; both have Undo). An action point counts as yours when its owner
  is empty, "me" / "myself" / "I", or your Greeting name (⋯ menu). Ten rows, then
  "＋ N more". Its foot shows the hours logged today and **☾ Close the day**.
  Two more kinds come from your transports and your team: **Release** — a transport
  left unreleased past the days set in the ⋯ menu (**Released** clears it) — and
  **Check in** — a demand built by someone in your team with no update for a week
  (**Checked in** notes it in History; a future next action on the demand keeps it off).
- **☾ Close the day** — a sheet with today's meetings, then every demand, task and
  epic touched that day (with what you did — steps, status changes, notes) and an
  hours box each, plus **Anything else** (meetings, admin, support, learning). The
  bar adds it up against your working day; one **Log** button, with Undo; ‹ › for
  an earlier day. A meeting's hours become its duration. The button turns solid
  after 7.30 pm on a working day that isn't fully logged.
- **🗓 Week wrap-up** — Friday to Sunday a card opens the page: hours this week
  against the working days so far (holidays and leave left out), any day with no
  log (＋ log / day off), what was delivered or closed, where most time went, and
  the wins and lessons noted — and if there are none, *"any win or lesson this
  week?"* with **🏆 Note a win** and **💡 lesson on** buttons for the demands you
  worked on. **✓ Wrapped up** hides it until next Friday; **Week wrap-up** (cockpit
  buttons / sidebar) opens it any day. Empty sections are hidden; if everything's clear it says so. A first-run
**getting-started** guide appears when the data file is empty.

## Data safety
- **Self-test** — open `DemandDesk.html?selftest` (add `?selftest` to the address).
  It runs in a sandbox: your data file, the browser backup and the snapshots are
  never read or written. It upgrades old-format data and checks no text is lost and
  a second upgrade changes nothing; checks the numbers the app shows (rework, rounds,
  hours, review totals, transports and ToCs, clashes, shared ticket IDs, meeting
  time…); checks behaviour — the file round-trips with a master password (and not
  without it), a data file changed by something else is noticed, the newer browser
  backup wins, Undo brings a deleted entry back, the main dialogs do what they say,
  and moving a delivered demand back from ✎ Edit asks why; then opens every page,
  demand tab, epic tab and dialog in Paper, Backlit and Follow Windows; and checks
  the v48 pieces — one look, to-dos become tasks, delete with Undo, the app's own
  dialogs, the keys, line icons, the Task and Meeting headers, the Edit dialog in
  groups, a day in Next 10 weeks.
  A green or red report lists anything that broke (**⧉ Copy report** to send it on).
  Takes about 15 seconds — run it after every update, on the work laptop too.
- **Newer-data guard** — every data file records the format version that wrote it.
  If an **older copy** of the app opens a file from a **newer** one, it shows a red
  bar and **switches all saving off** (file, auto-save, browser backup, snapshots),
  because saving would silently drop the fields it doesn't know. Open the file with
  the newest `DemandDesk.html` instead. Copies older than this guard (before data
  version 28) can't protect themselves — delete old copies of the HTML.
- **Defensive save guard** — the app refuses to overwrite your file (or the local
  backup) with a corrupted state, and asks for confirmation before saving an
  *empty* dataset over a file that had data. A freak bug can't silently nuke your
  work.
- **Local backup store** — uses **IndexedDB** when available (large, sturdier),
  automatically **falling back to localStorage** if IndexedDB is blocked (e.g. on
  a locked-down machine). It's written about a second after you stop changing
  things, and at once when the window is hidden or closed; each copy is
  time-stamped and the newer one is used. Either way it's just a safety mirror; the
  `.json` file you Save is the source of truth. The ⋯ menu shows which store is in use.
- **Remember my file (🔌 Reconnect)** — when supported, the app remembers the
  `.json` you last used. On the next launch a **🔌 Reconnect** button appears in
  the header; one click (and a one-time browser "Allow") re-links it so Ctrl+S
  saves straight to your file — no need to 📂 Open every time. If your browser/IT
  blocks this, nothing changes: you just use 📂 Open as before. "Forget remembered
  file" is in the ⋯ menu.
- **Half-typed text is never lost** — fields normally commit when you leave them.
  Long text boxes (notes, journal, meeting notes, descriptions) now also commit
  after about a second's pause in typing, so the backup and auto-save include
  them. `Ctrl+S` and closing the window commit whatever field you're still in.
- **Typing a date** — the date is stored when you leave the field or press Enter, not on
  every key. A two-digit year means 20xx; a half-typed date goes back to what it was.
- **⋯ → Import** opens a file as a copy: the file you had linked is left alone and let go,
  and 💾 Save asks where the imported data goes.
- **"⚠ File changed on disk"** — the app remembers the data file's timestamp from
  its own last save. If the file changed since (another tab, another PC through
  OneDrive, a copy restored over it), auto-save **pauses** instead of overwriting
  it, and a red notice appears by the Save button. Click it to either **load the
  newer file** (what was on screen is kept as a snapshot first) or **overwrite
  the file** with what's on screen.
- **Open in two tabs? You're warned** — a red banner appears in both copies when
  Demand Desk is open more than once, since both write to the same file and
  backup. It clears when the other copy closes (or within about 2½ minutes if that one crashed).
- **Saves never overlap** — an auto-save and a `Ctrl+S` queue one behind the
  other, and anything you change *while* a save is writing stays marked unsaved
  and goes out with the next save.
- **Ctrl+S re-links your remembered file** instead of popping up a "Save as"
  dialog that could split your data into a second file.
- **Wrong-file protection** — 📂 Open refuses files that aren't Demand Desk data
  (e.g. Snip Desk `.marks.json` sidecars or Team Desk files in the same folder),
  and asks before replacing changes that haven't been saved yet (a copy is kept
  as a snapshot either way).
- **Locked means locked** — if you cancel the master-password prompt at start-up,
  the app stays covered until you unlock or open another file, so nothing can be
  typed into the empty placeholder and saved over your encrypted data.
- **Unreadable backup is set aside, not overwritten** — if the browser's backup
  is ever damaged, it's kept separately and you're told to 📂 Open your file.
- The browser tab title shows **●** while there are unsaved changes.
- Treat the saved `.json` as the source of truth; the local mirror and the 14
  daily snapshots are convenience/rollback only.

## Security & encryption
- **Reminder on Today** — while the file isn't encrypted but holds Vault passwords
  or secret reference entries, Today opens with a card saying how many, with
  **🔒 Turn on encryption** (or *Remind me in a month*).
- **Optional master password** (Vault banner, or ⋯ menu) AES-GCM-encrypts the
  **entire** data file at rest using the browser's built-in Web Crypto
  (PBKDF2, 200k iterations). The local-storage mirror and snapshots are encrypted
  too. **There is no recovery if you lose the password.**
- **Snapshots follow the password** — turning encryption on immediately
  re-encrypts all stored daily snapshots (no plaintext copies linger); changing
  or removing the password re-keys them too.
- **Idle lock** — when encryption is on, the screen locks after 15 minutes of
  inactivity and asks for the master password again. Unsaved changes are kept.
- The Vault shows a red warning until encryption is on. Turn it on before storing
  real credentials. Even encrypted, revealed passwords are visible on screen while
  the app is open — lock your laptop.

### Demands
- **The Demands page**:
  - **Three panes** — list · demand · **context rail**. The rail shows the next
    action, key facts, pinned Reference entries, Linked items and image thumbnails
    so you don't have to open those tabs. ⇥ in the header hides/shows it (the rail
    also hides itself on narrow screens).
  - **List rows** — each demand is a compact row: ID · wave · owner, title, a
    status tag with what's due, and a **transport strip** (one dot per system each
    transport has reached). Saved-view chips show how many demands they match.
  - **List / Board** — the toggle next to ⚙ View switches to a status board
    (Open · In progress · Bug · Delivered). Drag a card to change its status
    (logged in History). Click a card to slide the demand over the board; Esc
    or ✕ closes it. The board ignores status filters so cards don't vanish.
  - **Overview tab** (new first tab) — a journey line through every status the
    demand passed, description + notes, four instruments (subtasks, objects,
    transports, go-live) that click through to their tabs, and a Latest feed
    with a comment box.
  - **Work tab** — subtasks and comments side by side.
  - **Transports tab** — a **transport map** at the top: one row per transport,
    one column per system, marked origin / reached / pending / not a destination,
    with Transport-of-Copies brackets. Cards below fold to one line once they have
    a number; click a row on the map (or ▾ details) to open that card.
  - Reference · Linked · Images are secondary tabs after the divider.
  - Keys: **↑ ↓** move through the list, **1–6** switch the main tabs, **T** logs time.
- **Tasks** — Demand ID, type, title, received & due dates, status, description,
  working-notes log, and a **timestamped comments thread**.
- **Quick status** — the status badge in the demand header is a dropdown: change
  it there without opening ✎ Edit. Every change is logged in History as before.
  A **closed** demand no longer counts as overdue or "waiting on" because of
  leftover subtasks or an old blocker.
- **⚠ Object clash warnings** — the same object being changed in two demands at
  once is how transports overwrite each other in QA/Prod. An object counts as
  *in flight* from the moment it's logged until the transports carrying it reach
  that demand's go-live system (objects marked *Analyzed*, and closed demands,
  never count; names match regardless of case/spaces). When two demands have the
  same object in flight you get:
  - a red line under the object on the **Objects** tab naming the other demand
    and where its copy stands (e.g. *In progress · H03K901000 at H02*) — plus a
    warning the moment you type a clashing name;
  - a **⚠ clash** badge on both demand cards and on the Objects tab;
  - a line on each **transport** that carries it ("agree the import order");
  - an **Object clashes** card on **Today**, a mark in the epic's object list,
    and an **only clashes** filter in **⌕ Objects**.
  Once you've agreed the order with the other demand, click **✓ Sequenced — stop
  warning**; that silences the pair on both demands (↺ Warn again undoes it).
  Clashes clear on their own when a transport reaches Prod or a demand closes.
- **📋 Transport run sheet** (Transports tab, and the epic's Transports section
  for every demand in the epic) — the import request for Basis. Pick the target
  system; it lists what still has to be imported there, in release order. A ToC
  replaces the TRs bundled in it, customizing TRs name their client, anything
  already in the target drops off, TRs from other landscapes are left out.
  Unreleased TRs, object clashes and active freezes are flagged. Add notes
  ("after 18:00"), then **Copy for email** (a formatted table for Outlook/Teams)
  or **Copy as text**. When Basis confirms, **✓ Mark all imported…** records the
  import on every listed transport/ToC in one go.
- **⏰ Next action** — "look at this again on…": a date plus what to do. Quick
  picks (tomorrow, next Monday, in 2 weeks…). It shows under the demand title and
  on its card, and the demand comes back on **Today's agenda** on that
  date. A demand parked with a future next action isn't counted as stale.
  - **A chain of steps** — **✓ Done** ticks the step off and asks *"and the next
    step?"* in the same box, dated the next working day (weekends, holidays and
    leave skipped). **Set next step** carries on; **Just done** stops there.
    **Time it took** (optional — type `1.5` or tap ½ / 1 / 2 / 3 h) logs the hours
    for today with the step as the note.
    Every finished step is noted in History, and the context rail lists them
    under the next action (**Done so far**).
- **Delete safety** — deleting a subtask that has sub-subtasks or comments, a
  numbered transport (its sync history goes with it) or a named object asks first.
- **Subtasks** — branch infinitely; each has its own received/due dates, a done
  checkbox, overdue highlighting, and its **own comments** (💬 button → thread).
- **Source system & client** — where the demand lives, e.g. `H03` / client `010`.
  The system is picked from your landscape grid and the client list follows the
  landscape (so H1x offers 030/040/050/150/190/560). It shows as a tier-coloured
  chip on the card and in the demand header, filters the sidebar (**All systems**),
  is searchable, and appears in the Tech Spec and Epic brief. New demands default
  to your default system; a new transport starts from the demand's system.
- **Project & Theme** — two grouping dimensions on each demand. **Project** = a
  named initiative spanning many demands (e.g. "Sailpoint integration"); **Theme**
  = a functional area (e.g. Travel, TRem, Payroll). Both have reuse-suggestions
  (type-ahead), filter the sidebar, are searchable, and appear in the Tech Spec.
  The **▦ Portfolio** button gives a rollup grouped by Project or Theme — every
  demand, plus the aggregated objects and transports, for "all work done for X".
- **Requestor** — "who asked" per demand, shown on cards/header and filterable
  in the sidebar (handy when management circles back months later).
- **👷 Built by** — when you hand a demand to someone in your team, add them as its
  builder (one or more people): in the side panel (*Built by*), the header, or ✎ Edit,
  where *＋ new person* also adds someone to your team list. None ticked means you're
  building it. It shows on the card, in the header and the Tech Spec; History notes
  every hand-over ("Built by Ravi (was …)" / "Back with you"). Your own hours —
  guiding, reviewing, testing — are still logged on the demand as usual. In the list:
  ⚙ View → *Filter by: Built by* (a person, or "me"), *Only: built by someone in my
  team*, or *Group by: Built by*.
- **⏳ Waiting on** — flag a demand as blocked (QA team / Functional / Transport
  import / …) with a since-date; shows an amber badge with days-waiting on the
  card/header and surfaces in the Today dashboard.
- **Object ↔ Transport linking** — on each transport, tick which objects it
  carries ("Objects in this TR"); each object then shows which TRs delivered it
  (many-to-many — the same object can be in several TRs). Also reflected in the
  object index and Tech Spec.
- **History tab** — auto-logged status-change timeline with delivery dates and a
  **rework-cycle counter** (delivered → bug → redelivered), for QA bugs found late.
- **Reference** — key facts & artifacts you created for the demand: API proxy
  URLs, endpoints, credentials, config, RFC destinations, spec links, etc. A
  flexible label→value list. Mark an entry **secret** to mask it (reveal + copy,
  excluded from search, protected by file encryption); **pin** important entries
  to surface them at the top of the Work tab. Non-secret entries flow into the
  Tech Spec; secrets show as label only.
- **📄 Tech Spec** — generate a post-delivery technical specification from
  everything captured (requirement, work breakdown, objects, transports, linked
  call decisions, notes, requestor, delivery/rework history). Copy as Markdown,
  download `.md`, or print to PDF.
- **⌕ Objects** (sidebar) — object cross-reference index: pick an object and see
  every demand and transport that touched it.
- **📈 Aging** (sidebar) — open demands ranked by age (days since received, days
  in current status, waiting-on), red >30d / amber >14d, plus delivery lead-time
  stats (received → first delivered: average, median, and rework counts).

- **Several demands, one ticket ID** — when a ticket is split into several demands,
  everywhere that shows only the ID (effort charts and legends, clash warnings,
  search, readiness, dialogs) shows *ID · start of the title* instead, so they never
  look alike.
  - **The ticket band** — on each of them, a band under the title lists the other
    demands under that ticket with their status (click to open one), and the whole
    ticket's hours and transports (how many reached their destinations).
  - **Group by → Ticket** in the demand list puts each shared ticket in a block with
    its combined hours and transports; one-demand tickets sit together at the end.

### Documents — tech spec, unit test, functional specs
Each demand carries its own documents, in a **Documents** box on Overview (at the top once
it's delivered, at the foot before that) and in the side panel:
- **Technical spec** and **Unit test document** — each *To do*, *Done* or *Not needed*, with
  a link to where it's stored and the day it was done. **Pasting a link marks it done.**
  *📄 Draft* on the tech spec opens the app's generated spec to start from.
- **Functional specs by others** — any number, each with a title, who wrote it and a link.
- **When a demand is delivered** (status buttons, board or ✎ Edit) the checklist opens on
  its own. *Later — remind me* leaves it on **Today's agenda** until the documents are done
  or marked not needed; the demand's card shows *docs missing*.
- **Docs missing** (quick view, or ⚙ View → Only) lists every delivered or closed demand
  still without its documents — the backlog to catch up on.
- Functional-spec titles and authors are searchable; the readable copy lists every link.
  Data v34.

### When the requirement changes (rounds)
- Moving a **Delivered** or **Closed** demand backwards (status buttons, the board, the
  status dropdown) asks **why**:
  - 🐞 **A defect in my work** → Bug / rework, counted as rework (as before).
  - 🔄 **The requirement changed** → back to In progress (or Open, waiting for the new
    spec) and **round 2** starts. Optionally add hours to the estimate for the new
    round and note what changed. Never counted as rework.
  - ↩ **Just reopening** — no label.
- Rounds show everywhere: a *Rounds* readout in the header, a violet "requirement
  changed" marker on the journey and the effort chart, hours **by round** (with each
  round's estimate) on the Effort tab, a round tag on log entries, the epic story.
- **Fix the past:** in History, a move to Bug has **"not a defect? → requirement
  changed"**; a requirement change has **"it was a defect?"** to switch back. Rework
  counts, rework hours and the Review correct themselves.
- In the Review, each round's first delivery counts as a delivery, request → delivery
  is measured from the round's start, and requirement changes appear as their own
  line ("absorbed after delivery — N h, not counted as rework").

### Effort — the hours you put in
Log what you worked on, and see where your time goes.
- **Log time from anywhere** — **⏱ Log time** in the title bar or the **T** key.
  Pick the day (‹ ›, Today, Yesterday), the hours (`2`, `1.5`, `2h30`, `90m`,
  `1:15`), an activity (Analysis · Build · Testing · Debug / fix · Transport & Basis ·
  Documentation) and what you did. A bar shows how full that day already is
  ("3.5 h logged + 2 = 5.5 h of 8"). `Ctrl+Enter` logs.
- **Your working day** — ⋯ menu → *⏱ Working day*, a dot knob you drag up or down,
  scroll or arrow-key (4–12 h in quarter hours, default 8 h): the full-day mark for the day bars, the dashed line in *Where the hours
  went*, missing-hours hints and the week wrap-up.
- **Not every hour is a demand** — Meetings, Admin & email, Support & small asks and
  Learning are buckets of their own, so a whole day adds up.
- **Log against an epic** — in the Log time dialog, *Against → Epics* (or the box on
  the epic's Effort tab): calls about the epic, wave planning, chasing other teams —
  work that belongs to no single demand.
- **Epic Effort tab** — the epic's hours (its demands + epic-level work) for the whole
  epic, a calendar month (‹ Sep 2026 ›) or custom dates; month-by-month chart (click a
  month), by demand, by wave, by activity, epic-level entries, estimate vs actual,
  rework vs changed-requirement hours; **⧉ Copy as table** for a status mail.
- **Days worked on the Overview journey** — under the demand's journey line, a dot per hour
  on each day you logged time (coloured by activity).
- **Timer** — **▶ Start timer** on a demand's Effort tab; the title-bar button shows
  it running. Click it to stop, and the dialog opens with the hours filled in.
- **Effort tab on every demand** (key **5**) — log time inline; gauges for logged vs
  **estimate** (set or change it right there), days worked, **rework** (hours
  logged while the demand was in Bug — automatic) and last worked; a chart of the
  demand's life (status line on top, a dot per half hour by activity, the running
  total against the estimate; click a day); the log by week (hover to ✎ edit or ✕
  delete — with Undo); hours by activity and by subtask. The Overview tab gets an
  Effort gauge, the header a *Logged* readout, list rows a ⏱ tag.
- **Effort workspace** (⏱ in the rail) — range (this week · 4 · 13 · 26 weeks · a
  calendar **Month** ‹ › · **Custom** dates; long ranges show per month) and
  group by demand · epic · activity · theme; click a legend chip to focus on one.
  - **Noticed** — plain sentences: who took most of your time, demands over
    estimate, rework, working days with no log (with a *Fill* button).
  - **26 weeks in dots** — a dial of dots per day: a dot = ½ h round the ring and
    a full ring = your working day, lit in the colours of where the hours went
    (unlit dots are the rest of the day; overtime spills into an inner ring). Red
    dots = a working day with no log; a small hollow ring = a holiday or leave; a
    dotted rule marks the selected range (days outside it are faint). Click a day for its **day ledger** (edit entries, log more, mark it as
    a holiday or leave).
  - **Where the hours went** (dot columns per week or day), **activity mix**,
    **week sheet** (demands × Mon–Sun; click an empty cell to log it;
    **⧉ Copy for timesheet** gives a tab-separated table to paste into your
    timesheet or Excel; when demands share a ticket ID, **By ticket** adds them
    up into one row — the copy follows), **estimate vs actual**, **rework cost**, and **your week's
    rhythm** (demand work vs everything else, per weekday). **⬇ CSV** exports every
    entry.
- **Holidays & leave** — **🏖 Days off** (Effort workspace, Today) marks a day, or a
  stretch (From–To, weekends skipped), as 🎉 Holiday or 🌴 Leave with an optional
  label. Paste your company's holiday calendar (one per line, date first:
  `2026-10-20 Diwali`, `20.10.2026 Diwali`, `20/10/2026, Diwali` — day-first). A day
  off never counts as "no log" and isn't a working day in the averages; you can
  still log hours on one. Wherever the app says a day has no log — the Today card,
  Noticed, the week sheet, the calendar, the log dialog (**🏖 Day off…**) — you can
  mark it as a day off instead.
- **Today** shows a ⏱ Time card: logged today of 8 h, this week, and working days
  in the last two weeks with nothing logged (each with **＋ Log** and
  **🏖 Holiday / leave**).
- Search (`Ctrl+K`) finds time entries by what you wrote.
- Stored in your data file as `efforts` (plus `daysOff`, and `estimate` on each
  demand) — data version 26 (`epicId` on entries logged against an epic; `cause`/`est`
  on status changes for requirement changes; `lessons` on demands). Deleting a demand deletes the hours logged on it (the
  confirmation says how many).

### Review — your year, for the appraisal
- **Review** workspace (🏆 in the rail) — pick the period: **FY (Apr–Mar)**, last FY,
  this calendar year, last year, last 12 months, or custom dates.
- Readouts: demands delivered, hours logged, rework rate and request → delivery time
  (each against the period before), on-time share, wins.
- **My summary** — your own words, saved per period; **✍ Draft one from my data**
  writes a first-person starting paragraph from what's in the file (delivered work,
  biggest pieces, epics you led or contributed to, hours, rework, learning, wins).
- **Month by month** (hours, deliveries, wins), the **Delivered** list (★ a demand to
  feature it in Highlights), your **Wins**, and **where the time went** (by theme and
  activity).
- **The document** — at a glance, highlights, wins by kind, epics and your role,
  every delivered demand (days to deliver, hours, reworked / after due date), and
  where the time went. **⧉ Copy** (formatted — paste into Word, Outlook or the
  appraisal form), **⬇ .md**, **🖨 Print / PDF**.
- "Delivered" means the demand first moved to Delivered inside the period.

### Wins
- **🏆 Note a win** — press **W** anywhere, 🏆 in the title bar, on Today, or **🏆 Win**
  in a demand's header (linked to that demand). Kinds: 🙏 Appreciation · 🚀 Delivery ·
  🧯 Rescue / fix · 🎓 Helped / taught · 💡 Improvement · ⭐ Other.
- Wins appear in the Review (edit ✎ / delete ✕ with Undo), the month chart, the
  draft summary and the document, and in search.
- Stored as `wins` and `reviewNotes` in your data file — data version 24.

### Tasks — work that isn't a demand
The ask from a call ("check this with Basis by Friday"), the mail nobody owns, anything
you've been asked to do that has no transports or objects. Each task has:
- **The ask** — title, *asked by* (type-ahead from earlier tasks), *came in by* (call,
  meeting, email, chat, myself), received date and **expected by** date, and the brief
  as given.
- **Log** — dated entries typed 📞 Call · 🔍 Analysis · 📨 Update in · ✉ Sent / reported ·
  📝 Note, newest first; adding the first entry moves the task to *In progress*.
- **Next action** — the same chain as demands: **✓ Done** asks for the next step (next
  working day), and each finished step lands in the log.
- **⏳ Waiting on** — who and since when; shown on the list and on Today after 3 days.
- **Reference** — label / value facts (contacts, mailboxes, numbers); tick *secret* to
  hide a value.
- **Linked** — the meeting it was asked in (that meeting's duration can then be logged
  against the task), and demands or epics if it turns out to touch one.
- **Time** — every hour logged against it; click one to edit.
- **✓ Close…** asks what you reported back and when, and says whether that was before,
  on or after the date expected. Set the status to *Dropped* for tasks that stopped
  mattering.

The list filters Open / Waiting / Done / All with a text filter. Tasks show up on
**Today** (expected within 3 days or late, next action due, waiting 3+ days), in ⏱ **Log
time** and the timer (*Tasks — not demands*), in Effort charts, the week sheet and the
day ledger, in the **Friday wrap-up** (done this week), in **Review** (tasks handled and
how many were answered by the date expected — a tile, a line and a table in the
document), in **Search** and in **Browse by month**. The Journal's old to-do list
became tasks in v48 (*came in by: myself*) — one list for things to do.
- **The header** works like a demand's: how it came in and who asked on top, the
  title (click to rename), a status segment (To do · In progress · Done · Dropped),
  ⏱ Log time · ✓ Close… · ✎ Details · delete, and readouts — received, expected
  (red when late), hours, log entries, waiting on. The fields (who asked, how it came
  in, the dates) fold under **✎ Details**, open by themselves for a new task.

### Debug
A debugging workbench per investigation, so a weekend gap doesn't lose you:
- **▶ Resume here** — a highlighted box at the top for "where I left off / what to
  try next".
- **Objects involved** — searchable, and folded into the ⌕ object index (so a
  recurring issue months later is one search away).
- **Breakpoints** — object / include, line, condition, hit flag, note.
- **Findings log** — timestamped entries tagged Works ✓ / Fails ✗ / Dead-end ⊘ /
  Note, newest first.
- **Variable watches** — variable, value/observation, where (object · line).
- Optional **Demand ID** and a link to an existing demand; a status
  (Active/Paused/Resolved/Abandoned). Linked sessions appear on the demand's
  **Linked** tab (amber 🐞 cards), so a demand shows its debugging history.

### Vault
Stores user IDs & passwords for the H-systems (system picked from the landscape
grid), with an optional **Client (mandant)** per credential — drawn from that
system's landscape client list, the same clients used by customizing transports.
Credentials are **grouped by landscape** (Landscape H0, H1, …, with an Unassigned
group for credentials without a system) and **sorted by System, then Client, then
Label** within each group, so big landscapes stay scannable. Passwords are masked
with reveal + copy buttons. Protect it with the master password (see Security
above).
- **Objects touched** — name, type, action (Created/Modified/Deleted), and a
  free-text note of what was done. The **type** list is yours to edit: **⚙ Types**
  on the Objects tab (or ⋯ menu → *Object types*) lets you add, rename, reorder
  and remove entries, with **↺ Restore defaults** to go back to the built-in list.
  Each row shows how many objects use that type; renaming or removing one never
  touches objects already logged — a removed type simply stops being offered and
  still shows on the objects that carry it.
- **Transports** — TR number, description, origin system, released flag (recording
  a transport reached another system marks it released — a ToC move doesn't), and a
  list of **sync targets** (each system + import date). Transports are **ordered**
  (release order; reorder with ↑↓).
  - **Description from your naming pattern** — if your descriptions end in initials
    and a running number (`… : AB12`), **＋ Add transport** fills in the next one:
    this demand's last description with the number one past the highest you've
    used anywhere; on a demand without one yet, your latest from another demand
    with the ticket ID and text swapped for this demand's (kept within SAP's 60
    characters). Edit it if it's not right.
  - **Workbench vs Customizing** — each TR is marked **🔧 Workbench**
    (client-independent — moving H13 → H12 copies across all clients, so no
    client is shown) or **🗂 Customizing** (client-dependent). A customizing TR
    carries one **client / mandant** (picked from its landscape's client list),
    which is preserved across the track (H13/150 → H12/150 → H11/150) and shown
    on every sync chip, the go-live badge, CSV, and the Tech Spec. Customizing
    cards get a teal edge. A single demand can carry customizing TRs for
    different clients (one for 120, one for 190) — each keeps its own.
  - **Client lists** are maintained per landscape in the **⋯ menu** ("🗂 Clients
    per landscape"), so the landscape grid and pills stay uncluttered. e.g.
    H0 → 010; H1 → 030, 040, 050, 150, 190, 560.
  - **Transports of Copies (ToC)** are first-class: a ToC has its own number and
    its own sync targets, and you bundle TRs into it. A bundled TR then **inherits
    the ToC's downstream systems** — so 9-10 TRs carried to Prod by one ToC show
    "reached H01 via ToC" instead of looking stuck in QA.
    When a ToC has been moved to more than three systems, each bundled transport
    shows one line (*via ToC … · 12 systems · 28 – 29 Oct*) and a small grid — a
    row per landscape, a column per DEV / QA / PRD, the date on hover — instead of
    a chip per system. The ToC card shows the same grid; its date rows open with
    **✎ Edit moves** and fold back with **✓ Done editing**. A transport synced
    straight to more than three systems (no ToC) gets the same grid and folding.
  - **＋ ToC for this transport** (under *Bundled in Transport of Copies*) — for
    one-ToC-per-transport demands: asks only the ToC number, creates the ToC with
    the transport's description and bundles the transport into it.
  - **Go-live coverage check** (top of the tab) — pick a target system (defaults
    to the production tier of the origin landscape) and it flags any TR that
    hasn't reached it (counting ToC coverage), so you don't miss a TR before
    go-live. The chosen target is remembered **per demand**.
  - **Destinations per transport** — for a TR that's built in one system but is
    only ever *synced* elsewhere (e.g. created in H03, meant for H43 → H42 → H41),
    or that has to reach several landscapes, set its own **destinations** on the
    TR card: *＋ destination…* adds a whole route (H4 route = H43 → H42 → H41) or
    single systems, ✕ removes one, and *↺ use go-live target* goes back to the
    default. Each destination shows ✓ with the date it was reached, or ○ while
    pending — click a pending one to record it reached today. The origin is
    always reached (a transport is in the system it was built in), so a whole
    route never lists it. The transport is
    **complete** when every destination is reached. A TR without its own
    destinations follows the demand's go-live target, as before — unless it was
    built in another landscape and has only moved inside it (H13 → H12 → H11 on a
    demand going live in H01): then it is bound for that landscape's same tier
    (H11). With no go-live target set, the demand takes the production system of
    the landscape most of its transports belong to. Everything that
    checks completion uses this: the go-live check, object clash warnings, Today,
    the transport pipeline (the TR appears in the lane of each destination
    landscape, waiting at its entrance until it arrives), the run sheet (a TR only
    appears on the sheet for one of its destinations), the route line on the card
    (H03 → H43 → H42 → H41), the CSV (*Destinations*, *Complete* columns), the
    Tech Spec, the handover pack and search.
- **Linked** — everything tied to this demand in one tab, clearly differentiated:
  **👥 Meetings**, **📓 Journal entries** (teal), and **🐞 Debug sessions**
  (amber, with their status). Link any of the three right from the tab, or from
  their own sections. Click a card to jump to it.
- **Images** — screenshots attached to the demand (see *Images & screenshots*
  below).

**The demand list view** — the top of the Demands sidebar has four parts:

1. **Saved views** — one-click chips. Five starter views come built in:
   **My active** (open, in progress and bugs, grouped by epic, by due date),
   **Go-live** (transports not yet in Prod, grouped by system), **Waiting**
   (longest wait first), **Clashes** (demands with object clashes) and
   **Everything** (most recently updated first). The chip for the view you're on
   is highlighted; change anything and a **★ Save view** chip appears to keep the
   new combination under a name.
2. **Quick filter box** — type part of a demand ID, title, object name, TR or ToC
   number, requestor, project, theme, system or epic; the list narrows as you
   type (several words must all match). `Esc` clears it.
3. **⚙ View** — one panel for everything else, applied live as you click:
   - **Group by:** no grouping, epic, epic wave, status, system, project, theme,
     requestor, demand type, due date (overdue / within 7 days / within 30 days /
     later / none), next action, built by or ticket.
   - **Sort by:** due date, next action, received, last updated, age, time waiting,
     status, object clashes, demand ID or title — ascending or descending. Demands
     with no value (no due date, not waiting…) always go last.
   - **Show:** tick statuses (none ticked = all), hide closed / delivered, and
     *only* demands that are overdue, waiting on someone, with object clashes,
     with transports not yet in Prod, or with a next action due. Plus dropdown
     filters for epic (or "no epic"), system, project, theme, requestor and type.
   - **Saved views** at the bottom: click a name to apply it, ← to move it left,
     ✎ to rename, ✕ to delete, and **↺ starter views** brings back any built-in
     view you deleted. **Reset** returns to a plain, ungrouped due-date list.
   The small number on the ⚙ View button counts the active filters.
4. **Summary chips** — what the current view is doing, e.g. `Group: Epic` ·
   `Due date ↑` · `System: H03`. Click the group chip to open the panel, click the
   sort chip to reverse the order, and ✕ on any filter chip to drop it
   (**clear filters** removes them all).

A **shown** counter appears in the stats row whenever the view hides some demands.

**Groups** — each group is a collapsible block with a header that sticks to the
top while you scroll. It shows how many are open and shown (e.g. `2 open · 3`,
or `2/3` when filters hide some of an epic), an ⚑ count if any are overdue, and
for epics a **›** to jump to the epic. Click a header to collapse it; collapsed
groups are remembered separately for each grouping, and a group re-opens by
itself when the demand you're working on is inside it. The sort order still
applies inside every group.

The view, saved views and collapsed groups are remembered per browser and are
**not** stored in your data file.

### Transports — every one on its way (⇢ in the rail, or **Transports**)
One page for every transport of an open demand that hasn't reached all its
destinations, grouped by its **next stop** (Dev first, then QA, then Prod). Each row:
the number and text (a *via ToC* tag when it moves with a Transport of Copies), the
demand, its route (filled = reached, ringed = next, outline = still ahead), released or
not — and for how many days — and how long it has sat where it is. Filter by
landscape, **not released only**, or text; **show complete** adds the ones already at
their destinations. Click a row to open the demand's Transports tab. The Transport
pipeline on Today opens this page.
- **Record an import for several at once** — tick transports (or a whole group with
  the box by its title) and a bar asks *Record an import into [system] on [date]*.
  Transports not routed through that system are left out; one inside a ToC records it
  on the ToC, once. Undo puts it all back.
- **📋 run sheet** on each group — the usual import request for Basis, for that system.
- **⇢ Move along a route…** on a ToC card — pick the route (e.g. H43 → H42 → H41) and
  one date; every system on it is recorded in one go (ones already reached are left
  alone), and the transports bundled in it follow.
- **Unreleased too long** — a transport not released after 5 days (⋯ menu →
  *Unreleased transports*) comes up on Today's agenda; **Released** clears it. Each
  transport keeps the day it was added and the day it was released (transports made
  before v47 count from the day the app was upgraded).
- **Fold the ones in production** (a demand's Transports tab) — on a demand with many
  transports, **↥ Fold N in production** (in the Transport map's heading, or beside
  Run sheet) folds every transport and ToC that has reached production behind one
  line, in the map and in the cards. Production means the transport's own landscape:
  one built in H13 and moved to H11 counts as in production even when the demand goes
  live in H01. What's still to move stays, numbered as
  before, and the **last one to reach production** stays in view, marked, as a point of
  reference. Click the folded line or **↧ Show all** to see everything again. The
  choice is remembered for every demand (in this browser, not in your data file).

### System landscape
Sync targets are picked from your landscape grid, generated from `H0`–`H6` ×
tier digit: **x3 = Development, x2 = Pre-prod/QA, x1 = Production** (e.g. `H03`,
`H02`, `H01` … `H63`). Colour-coded by tier. Edit the landscape list in the
**⋯ menu**. Every system code is searchable — type `H42` to find every transport
that touched it. **Clients (mandants)** for each landscape are also set in the
⋯ menu and used only by customizing transports (see Transports above).

### Meetings
One unified place for **calls and team meetings** (the old Calls and Team tabs
are merged here). Each meeting has a date, a **Team** field (e.g. "Portal Team",
"FI" — type-ahead suggests teams you've used) so you can classify meetings for
the different teams you manage, an attendees list, free-form notes, **linked
demands** (chips + 🔗 link button — these show under a demand's *Linked* tab),
and **action points** (text, owner, due date, done).
- The sidebar has a **team filter** and open-action counts.
- The pinned **⚑ All open action points** entry rolls up every open action across
  all meetings, sorted by due date and filterable by **team** and **owner** — so
  you can see just the Portal Team's open items, or just Anjali's.
- **↳ Outcome / resolution notes** — every action point has a 📝 button to record
  the answer (e.g. "Confirmed: cutover on 15.08"). The note stays with the point
  after you close it — the question and its answer live together — shows in the
  rollup, and is searchable. Click the teal ↳ line to edit it.
- **↗ Task** — turns an open action point into a Task (in the meeting and in the
  rollup, and on Today's agenda): the task is linked to the meeting, and the point
  is ticked off with "→ moved to Tasks".
- **Duration — the meeting's time, logged once.** Give a meeting a duration
  (`45m`, `1.5h`) and it's logged in **Effort** for you, as *Meetings & admin*,
  against its linked demand (or epic; else the Meetings bucket) — the line under
  the header lets you pick which. Changing the meeting's date, duration, title or
  links moves the entry; editing it in Effort updates the meeting, and deleting it
  there clears the duration. A meeting dated in the future is logged on its day.

### Journal
- **Daily entries** — one consolidated rough-notes entry per day.
- **Linked demands** — link an entry to the demand(s) the notes are about
  (chips + 🔗 button); linked entries appear on the demand's *Linked* tab.
- The Journal is the day's notes. Its old **My action items** list became Tasks in
  v48 (data v32) — every to-do moved across, done ones as done.

### Epics
Group related demands under one initiative. A **LUCA** epic might hold three
separate demands — set up a connection, build a report, modify a standard object
— which stay independent so each keeps **its own transports and go-live target**,
even when they share a ticket number.

An epic is a real record, not just a label: **code** (e.g. `LUCA`), name,
description, owner, target date, status (Active / On hold / Delivered / Closed),
**my role** (*Lead* — I own it, or *Contributor* — I deliver one slice of a bigger
programme) and **my part / scope**. Epics often run for more than a year, so the
detail page has four tabs:

**Overview** rolls up everything underneath it:
- **Demands, grouped by wave** — give each demand a *Wave / phase* in its ✎ Edit
  dialog (`Wave 1`, `Wave 2`, `Sync to backends`); waves are listed in the order
  they arrived, each with a done count and its own **🎯 target date** (set it
  right on the wave header; it shows "in 9d" / "6d over", and waves due within
  21 days appear on **Today** under *Waves nearing target*). Per demand: status, waiting-on flag,
  received date, outstanding go-live TRs and next due date; click through.
- A **⏸ Parked** banner when other teams still owe you something and none of your
  own demands are in flight, with how long you've been waiting.
- **Go-live readiness across the epic** — one line telling you whether *every*
  transport on *every* demand has reached its target, and which haven't (with a
  ❄ warning if the target system is inside a freeze period).
- **Objects touched** and **Transports** — the full cross-demand list, so "what
  did LUCA actually change?" is one screen.

**Story** — the epic's whole history on one timeline, grouped by month, newest or
oldest first. Add your own dated entries (📝 note, 🏁 milestone, ⚖ decision,
📞 follow-up) and **back-date them freely** to reconstruct what happened last
year. Woven in automatically: each demand's arrival, status changes and history
notes, transports reaching each system, meetings and journal entries linked to
the epic's demands, epic status changes, and when other teams started blocking
you or delivered. Toggle sources on/off with the chips.

**Linking meetings and journal entries to an epic.** Calls about the initiative
as a whole don't have to be pinned to one demand: a meeting or journal entry's
**🔗 Link** dialog now lists epics above demands, or use **🔗 Meetings** /
**🔗 Journal** on the epic's Story tab. Linked epics show as ◆ chips; either kind
of link puts the item in the epic's Story.

**Waiting on others** — for the months when your part is done but can't be
transported until another team finishes. One row per dependency: team, what they
owe, waiting since, expected date, last contact. **📞 Checked in** asks what they
said (and a new expected date, if any) and writes it into the Story;
**✓ Delivered** closes it and records how long it took. **💤 Later** snoozes the
nudges until a date you choose (a number of days, or a date) — e.g. "they said
nothing happens before the November release"; ✕ cancels it, and a check-in
clears it. A row turns *follow-up
due* when its expected date passes or nobody has chased it for N days (30 by
default, set per epic) — those appear on **Today** as *Epic follow-ups*, and as
📞 / ⏸ badges on the epic list.

**Subtasks** — a branching checklist for work that belongs to the initiative, not
to any single demand (alignment calls, cut-over prep, the hand-over note).

**📄 Epic brief** turns all of it into one document — scope, demands by wave,
dependencies, go-live readiness, objects, full story — to copy as Markdown,
download, or print to PDF. Useful for handovers, or when someone asks what
happened a year ago. Story entries, dependencies and epic subtasks are all in
Ctrl+K search.

Assign demands from the epic (**🔗 Assign demands**) or from the demand's own
✎ Edit dialog. Deleting an epic never deletes demands — they just become
un-grouped. Epics also appear on **Today** as they near their target date, and
as a third dimension in the **▦ Portfolio** rollup.

**Epic vs Project vs Theme** — all three coexist: an *Epic* is a first-class
record grouping demands; *Project* and *Theme* remain free-text labels for a
named initiative and a functional area (Travel, TRem, Payroll).

### Playbook
**👥 My team** is pinned at the top of the Playbook list: the people you hand
demands to (name and an optional role or note — nothing more). Each person shows the
demands they're building, open first, and your own hours on those demands over the
last 30 days. Tick **moved on** when someone leaves the team — they stay on their old
demands but no longer appear when assigning. People are found by Ctrl+K search too.

Your team's tribal knowledge — the stuff that otherwise dies in old mails and
long Teams chats — kept in one searchable place. One flexible entry type with
five **kinds**, all sharing a title, a **category** (free text with type-ahead:
Access, Go-live, Payroll, …), free-text notes (URLs become clickable), pasted
screenshots, and a 📌 pin to float important entries to the top:

- **📋 Process / How-to** — numbered, reorderable steps ("Request a new role",
  "Go-live mail — who to include"). 🖨 Print any entry to hand to a new joiner.
- **❓ FAQ** — the title is the question, the notes are the answer.
- **🔁 Recurring task** — a due date plus cadence (annually / quarterly /
  monthly / one-off). Surfaces on **Today from 14 days before it's due**;
  "✓ Done" advances it to the next occurrence automatically (month-end dates
  clamp correctly — Jan 31 → Feb 28).
- **❄ Freeze period** — from/to dates plus the frozen systems (toggle them on
  the landscape grid). Shows on Today from 14 days before it starts, and while
  active **every demand's go-live check warns** if its target system is frozen
  ("❄ H01 is FROZEN until 31 Dec").
- **👥 Contacts / Responsibilities** — name · role · contact tables per product
  or area ("Payroll product — responsible people").

The sidebar filters by kind and category; everything is in Ctrl+K search —
type "password reset" months later and the procedure appears.

### Images & screenshots
Attach screenshots (code, chats, bugs) to **demands** (Images tab), **meetings**,
**journal entries** and **playbook entries** — without ever bloating the data
file:
- Images live as **plain files in a folder you pick** (⋯ menu → 📷 Images
  folder, or the Connect button in any Images section). The `.json` stores only
  a record: filename, label, expiry, links. **No image data enters the JSON.**
- **Paste to attach** — snip with **Win+Shift+S**, open the demand / meeting /
  journal entry, press **Ctrl+V**: the PNG is written into your folder
  (`dd-YYYYMMDD-HHMMSS.png`) and attached in one step.
- **＋ From folder** — attach files already in the folder (e.g. saved by
  Snip Desk, the companion screenshot annotator); one image can attach to
  several places.
- **Expiry for data hygiene** — every image gets an expiry date (default 90
  days, configurable in the ⋯ menu; blank = never). Expired images get a red
  badge and surface in a **🧹 Expired images** card on Today; the 🗑 button
  deletes the actual file from disk plus its record. ⛓ unlinks without deleting.
- Thumbnails and a click-to-zoom lightbox render straight from the folder;
  labels are searchable (Ctrl+K).
- If the folder isn't connected on a given day, records still show (with a
  connect prompt) — nothing is lost.

### Exports & backups
- **Transports → CSV** (⋯ menu, or the **⬇ CSV** button on a demand's Transports
  tab) — one row per transport across every demand, opens cleanly in Excel.
- **Tech Spec → Markdown / .md / PDF** — per demand (see above).
- **📄 Spec for an old demand** (under *New Demand* on the Demands page, or the ⋯ menu) — for
  a demand from before this app: the ticket ID, title, type, system, who asked, received and
  delivered dates, what was asked, how it was built, the steps (one a line), the objects (one
  a line: `NAME | type | Created/Modified | what changed`), the transports (one a line:
  `H03K900412 its text → H02 H01`), the testing and links (`label | URL`). **Preview / export**
  gives the same technical specification a demand here gets (copy as Markdown, .md, or print
  to PDF); **Keep as a closed demand** also files it — with its History, steps, objects and
  transports — so Search, *Seen before* and the readable copy find it. Object names you type
  are looked up in your old notes, pasted Excel rows and other demands (click to search; the
  draft is kept in this browser as you type).
- **🗓 Weekly summary** (Today sidebar, or ⋯ menu) — a status report for any week:
  demands delivered / bugs raised / new / closed, every transport movement,
  meetings (with open-action counts), debug findings and the week's journal
  entries. Browse
  previous weeks with ◀ ▶; copy as Markdown, download `.md`, or print to PDF —
  ready for your status call.
- **Daily snapshots** — up to 14 are kept automatically on Save; restore any from
  the ⋯ menu (encrypted if encryption is on). Restoring marks the app "unsaved"
  so you remember to write it to your file.
- **📚 A readable copy, by year** (⋯ menu) — everything in the file as plain Markdown,
  in a folder you choose: `Demand Desk — readable copy / <year> /` Demands, Journal
  (a file a month), Meetings, Tasks, Debug, `Hours.md`, `Wins and lessons.md`, pasted
  Excel rows — plus `Epics/`, `Playbook/` and a `README.md` index. Readable in Notepad
  even if this app is ever gone. **Passwords and secret reference entries are left
  out.** Each run rewrites the files (a demand renamed since leaves its old file);
  without folder access, download a year as one `.md`. From mid-December to the end
  of January the agenda asks once: *Make this year's readable copy*.

### Seen before — have I been here already?
On a demand's side panel, and under the journal entry you're writing (it updates as
you type), a list of past **demands, journal entries, meetings, debug sessions and
pasted Excel rows** that share its **objects** (or object names you mention) or its
**rarer words** — words found in only a few entries, so common ones like *payroll*
don't count — best first, each saying what it shares. A similar demand's **lessons**
show right under it. Things already linked to the demand, and demands on the same
ticket, are left out. (*In your old notes*, below it, still matches the ticket ID,
objects and transport numbers in your .txt notes folder.)

### Excel rows
On the **Search** page: **＋ Paste rows from Excel** — select rows in Excel, `Ctrl+C`,
paste into the box, name them, keep them (first row as headings, or not). They're kept
in your data file — no file is read — and **Search** finds them row by row (*Sheet*),
*Seen before* matches them, and ▦ opens them as a table you can filter (or delete,
with Undo). Data v33.

### Search (`Ctrl+K`) — your data file and your old notes
- One box across demands, objects, transports, **system codes**, subtasks,
  comments, meetings, action points, to-dos, journal, effort notes, wins, epics,
  the playbook, debug sessions, the vault — and your **old .txt notes**.
- **Every word must appear** (any order); put words in `"quotes"` to match a phrase.
- The title-bar box shows the best few, each with the **sentence it matched in**.
  **Enter** (or *All results*) opens the **Search page**: filter by **kind** and
  **year**, order by best match / newest / oldest, matches highlighted.

### Lessons
- **Closing a demand asks**: "💡 anything worth remembering?" — what you'd tell yourself
  before the next demand like it. **Skip** if there's nothing; add one any time from
  **Lessons** on the demand's Overview.
- A lesson stays with its demand and is searchable. Tick **Also add to the Playbook** (or
  **→ Add to the Playbook** later) for rules you'd follow on *any* demand: it becomes a
  **💡 Lesson learned** Playbook entry (category *Lessons learned*) that links back to the
  demand; that copy is edited separately.
- Lessons appear in the year in review ("Lessons learned") and in Browse by month.

### Browse by month (▦ in the rail, or **Month**)
- Everything from one month, day by day: demands received, status changes (incl.
  requirement changes), comments, transports landing, meetings, journal, hours per day,
  wins and lessons, epic story and dependencies, debug findings, days off — and your old
  notes (dated by when the file was last saved).
- A strip of every year × month (bigger dot = more happened) to jump straight to, say,
  March 2023; ‹ › to step; filter by kind; click anything to open it (hours open the day).

### Old notes (.txt)
- On the Search page (or ⋯ Settings → *Old notes*): **Connect a folder…** and pick
  the folder that holds your notes. Every `.txt` in it and **all its sub-folders**
  is read — UTF-8, Notepad's "Unicode" and old ANSI files alike. Files over 4 MB are
  skipped.
- **Read-only.** Nothing in the folder is changed, moved or renamed, and the notes
  never go into your data file. A copy of the text is kept in this browser so search
  works immediately next time; **↻ Rescan** re-reads only new or changed files.
  After a browser restart, **🔌 Reconnect** (the browser asks again) — until then
  search uses the copy from the last read. **Forget** clears that copy.
- Click a note to read it, with the matches highlighted and ↑ ↓ to step between them.
- **In your old notes** (Bench context rail, on every demand): notes that mention
  the demand ID, its objects or its transport numbers — "have I seen this before?".

### Clickable links
Any `https://…` URL becomes clickable: in comments and debug findings it renders
as a link; non-secret Reference values get a **🔗 open** button; and a row of
link chips appears under the notes fields (demand notes, journal, meeting notes)
collecting every URL found in the text.

## A note on "secure"
Unless you set a master password (see *Security & encryption*), the `.json` is
**plain text** — it's as private as the folder it lives in. Keep it on your own
drive, not a shared location.

## Keyboard
- `Ctrl+S` — Save
- `Ctrl+K` — Search
- `Alt+N` — New demand
- `T` — Log time (when you're not typing in a field)
- `W` — Note a win
- `N` — next action on the demand or task you're on · `D` — ✓ done (tick the next
  action off, and log the time) · `E` — edit the demand
- `G` then a letter — go to a workspace: `T` Today · `D` Demands · `R` Transports ·
  `K` Tasks · `E` Epics · `M` Meetings · `J` Journal · `F` Effort · `V` Review ·
  `O` Month · `B` Playbook · `X` Debug · `S` Search
- `↑ ↓` — the demand above / below in the list · `1`–`6` — the demand's tabs
- `?` — every key on one sheet (also ⋯ → Keyboard shortcuts, and *? keys* on a demand)
- `Ctrl+Enter` — create / save in the demand dialog
- `Esc` — close the open dialog or image (a half-filled demand asks first)
