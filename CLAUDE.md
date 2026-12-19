# אקו – לומדים אנגלית (EchoEnglish): instructions for Claude

Shiran owns this app. She built it for her siblings: a Duolingo-style app for learning English from Hebrew.

**Talking with Shiran:**
- Write in Hebrew and address her in the feminine.
- Keep replies short and practical.

## Golden rules
1. **Work on `dev`, never directly on `main`.** `main` is production, published by GitHub Pages at https://shiran001.github.io/EchoEnglish/.
2. **After every change, update the hidden test copy** at https://shiran001.github.io/EchoEnglish/dev/ (see "Release flow") and ask her to check it there.
3. **Merge `dev` into `main` only after she explicitly approves.** That means "תעלה לפרודקשן", "תעלה", "כן תעלה" or similar. Anything under `supabase/` also deploys to the live backend from `main`, so it needs the same approval.
4. **Secrets:**
   - Never ask for or handle Supabase service_role/secret keys, the Google OAuth client secret, or the VAPID private key.
   - These live only in Supabase secrets or the Google console. If something needs one, tell Shiran where to paste it herself.
5. **Before a release:**
   - Bump `CACHE` in `sw.js` (`echo-vNN`).
   - If `travel.js` changed, bump `TRV` in `index.html` (`const TRV='NN'`); if `quest.js` changed, bump `QV`. Otherwise phones keep the old file.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app in one file: CSS, HTML and vanilla JS. The main script is wrapped in a `{ … }` block, so its consts are **not** global. |
| `travel.js` | Photo-trip game (מסע צילומים). Loaded lazily by `loadTravel()` as `travel.js?v=TRV`, and injects its own CSS. It talks to the app through `window.EchoAPI` and exposes `window.TRAVEL` = {view, act, LEVELS, I, words}. Actions use the `tr:*` prefix. |
| `quest.js` | Treasure-hunt map (מפת המטמון) that replaced the lesson path: islands = letters island + one per unit, pins, captain progress bar, letters-island games (learn → dig → chest). Loaded lazily by `loadQuest()` as `quest.js?v=QV`. Screens `qmap`/`qisle`/`qlet`, actions `q:*`. Letter stages are stored as `p.done['ql-N']`, short-word reading stages (speech recognition, 3 tries) as `p.done['qr-N']`, upper/lower-case matching stages (4 games in any order: lock, rope, bottle, mem; node is a circle split into 4) as `p.done['qm-N-game']` and `p.done['qm-N']` when all 4 are done; stage order is `SEQ`; `p.qintro`, `p.qmig`, `p.qchest` are its flags. |
| `audio/letters/` | 26 recorded clips (letter name + sound, ElevenLabs voice Odette). `tools/mkdev.py` copies them into `dev/audio/` too. When you replace a clip, bump `AV` in quest.js (and `QV`). |
| `img/logo.webp` | Shiran's "ECHO" logo (Echo holding the word). Use it wherever a logo is needed (welcome screen, story screen); the app icon stays separate. |
| `img/` | Captain artwork: `captain.webp` (neutral), `captain-sad*.webp` (caged), `captain-happy*.webp` (freed), each with a `-head` bust, made with ElevenLabs gpt-image and background removed. Used by quest.js; bump `CV` there when replaced. `tools/mkdev.py` copies `img/` into `dev/`. |
| `img/ch/` | The 12 dialogue characters (`N.webp` full body, `N-h.webp` head), N = unit×2 + lesson, cut from the approved ElevenLabs lineup sheet. Bump `CHV` in quest.js when replaced. |
| `video/` | `story.mp4`: Shiran's final intro film ("Echo_Rescue", re-encoded to 720p) shown on the map's first-visit story screen, plus its poster. Bump `?v=` in quest.js when replaced; `tools/mkdev.py` copies it into `dev/`. |
| `chestSvg(open)` | (in index.html, also `EchoAPI.chestSvg`) the treasure-chest drawing used at the end of every lesson/stage and on islands. |
| `sw.js` | Service worker: offline cache and reminder notifications. |
| `privacy.html` | Privacy policy, linked from Google OAuth consent. Contact: shiranswisa94@gmail.com. |
| `dev/` | **Generated** test copy, only on `main`. Never edit by hand. Use `tools/mkdev.py`. |
| `tools/mkdev.py` | Builds `dev/` from a `dev` checkout. |
| `supabase/` | Migrations and edge functions (`reminders`, `send-reminders`, `account`, `admin`, `leaderboard`; all `verify_jwt=false` and check auth themselves). Project `yywexcsqvcsniopkpfgw`. |

## App architecture (index.html)
- **State:**
  - Stored in localStorage key `angli.v1`. The test copy uses `angli.dev1`.
  - Multiple profiles. `P()` is the current one, `save()` persists.
- **Screens and actions:**
  - Routing is `V.screen` plus the `VIEWS` map.
  - `render(top)` redraws, then runs the hooks wrBind, drawRoads, countUp and skAnim.
  - Clicks are delegated through `data-a` (action) and `data-v` (value).
- **Build flag:** `const DEVBUILD=false;` becomes true only in `/dev/`. It shows dev tools, such as streak simulation and the admin delete-profile link.
- **Points:** `bal(p) = xp − spent`.
  - Lessons give 10, review 5, daily sentences 2 per correct answer, plus +5 for no mistakes, added at the finish only.
  - Writing practice gives 2 per glyph per day. The supermarket game costs 40 to start.
- **Cloud backup:**
  - Google sign-in through Supabase Auth (manual PKCE).
  - Progress goes to table `progress`, via upsert `on_conflict=user_id`.
  - Merging is field by field in `mergeP`/`mergeAll`: xp max, done/seen union, spent max, owned union, and so on. Deleted profiles are tombstoned in `S.dead`.
- **Leaderboard:** opt-in (`lb.on`), weekly via `p.wk`. Profiles with `p.test` are excluded.
- **Admin:** `ADMINS=['shiranswisa94@gmail.com']`. It appears in both `index.html` and `supabase/functions/admin`.
- **Features:**
  - Lesson path with units: new words, more words, sentences, and a vocabulary popup (`.vb`).
  - Daily sentences, review, the 60-second challenge, and a placement test.
  - Letter-writing practice (`STK` stroke paths).
  - Supermarket game (`SHOP`, 10 levels) and the photo-trip game (`travel.js`).
  - Store with streak freeze and mascot outfits (`OUTFITS`/`OCATS`, incl. a pirate category), plus the streak-lost screen. Echo (with the worn outfit) stands by the current island on the map and the current stage on the island.
  - Leaderboard, reminders, and the admin dashboard.

**Unit islands (quest.js `USEQ`):** words (`U-0`) → word games circle (`qw-U-L-scope|cannon|torn|wmem`; "cannon" is shown as the anchor game ⚓, wrong ships sink and are replaced, all 4 = `qw-U-L`) → words for the dialogue (`dw-U-L`, lesson kind `dw`, words in `DWORDS`) → dialogue (`qd-U-L`) → more words (`U-1`) → games → dialogue words → dialogue → sentences (`U-2`, adds the dialogue lines from `dlSents(U)`, also listed in its vocabulary popup) → chest. The next island opens once the previous one's 3 core lessons are done. Dialogues are `DLG`/`CHARS` in index.html (one continuing story, Echo following the pirates; in the test copy every dialogue can be opened); `*x*` marks the blank in English and Hebrew, item 4 = wrong choices, item 5 = Echo's mood. Audio: `audio/dlg/U-L-N.mp3?v=DV` (N = line index), falling back to the app voice while recordings don't exist.

**Ship flags:** the captain's ship on the map is `img/ship.webp` with a swappable flag `img/flags/ID.webp` (cut from Shiran's approved AI sheet), drawn by `shipImg()` in index.html (also `EchoAPI.shipImg`, used by quest.js `ship()`). `FLAGS` lists them with prices; 'echo' is free and the default. The store section "דגלים לספינה" buys them (`p.owned['f-ID']`) and sets `p.flag`. Bump `FGV` when the images change.

**Grammar ships:** the 10 lessons of the grammar module (`GRAM`, ids `g-N`) appear as ships on the map route, each just before the island that uses it: `SHIPAT` in index.html maps unit index → GRAM index (unit 7 "רגשות ותחביבים" has none). The ship button (`data-a="gship"`) starts the same GRAM lesson with `L.fromMap`, so quitting/finishing returns to the map. Ships are grey until the lesson is passed with ≥70%, which stores `p.stk[N]` (N = GRAM index, merged in `mergeP`) and adds that lesson's doodle to the journal with a reward animation (`showStk`: the AI film `video/journal.mp4` of the logbook opening, then the doodle is sketched on the right page, coloured and gets a gold halo + shimmer; falls back to a CSS book if the video cannot play) (`vJournal`, screen `journal`: lined notebook page with only the doodles `img/jsym/${JSYM[N]}.webp`, faded until collected; tapping one shows the lesson name, the ship and a sail button). **Story grammar lessons:** `GSC[N]` in index.html turns GRAM lesson N into a story lesson (done: 0 am/is/are, 3 word order, 1 a/an/the, 2 plurals, 5 negation with Leo & Nora, 7 present continuous with Ben & Grandma Mae (GCAST b, m; scene contrasts I eat / I am eating), 6 present simple + doesn't with Coco & Billy (GCAST c, y). 4 questions with Ruby & Kiwi at sea (Kiwi's mixed-up questions `x` then `fix`; islands 7–11 have no characters, so Ruby & Kiwi stand in). 9 future will / going to with Ruby & Kiwi facing the pirate island (Kiwi's mistake: "I will to help"). 8 past (-ed, went/ate/saw/had, was/were) with Ruby & Kiwi the morning after the night raid (the cage was empty; the captain waits on the last island). Part a can add a `show:'pairs'` page after the rule (`G.pairs` = [now, past] rows revealed one per step, audio `p0…pN`, `n:99` shows all). Cast wrappers use the class `gs-cs-ID` (a bare `gs-ID` once collided with `.gs-b`/`.gs-m`)). Each one: part a = Echo discovers the rule in the captain's logbook (Hebrew narration in Echo's voice: intro, examples page, rule, captain's note), part b = an animated scene (stops after every line; round green buttons in a row above the scene (outside it): play `.gs-play` (data-a `gsadv`, also after the last line) and a smaller back `.gs-prev` (data-a `gsback`); never use the bare class `.back`, it is the flip-card face) with the characters met on the island just before the ship (`GCAST`: v = Leo, n = Nora, `cast`, speaker spotlit, people meant marked, `'ship'` target, `x` = Kiwi's mixed-up line, `fix` = words drop in one by one), then games: `game:'chest'` (keys am/is/are) or `game:'crate'` (pick the right crate / load word crates in order) or `game:'net'` (fishing: drop the catch into the a/an net) or `game:'stall'` (Rosa's market stall: pick the plural, the item multiplies) or `game:'paint'` (Leo's wrong-coloured painting, CSS hue-rotate filter per item; the right not/don't repaints it with a brush) or `game:'window'` (Grandma Mae's night window `.gwn`: half-open shutters over props drawn with `gpImg`, the right am/is/are + ing swings them open and the scene lights up) or `game:'boat'` (Billy's toy boat `.gtb` sails one step toward the pirate island per right answer, a wrong one splashes it) or `game:'kiwi'` (Kiwi holds a question scroll missing its first word `.gkw`: right = he hops, wrong = feathers fly) or `game:'plan'` (Ruby's treasure-map plan `.gpl`: an SVG red dashed route grows one step toward the X per right answer, a wrong one leaves an ink blot) or `game:'log'` (Echo's travel log `.glg`: one sentence at a time, no earlier lines; the right answer is written in by hand, a wrong one is written in and then struck through in red). Wrong-answer feedback in every grammar game shows "התשובה הנכונה:" then the full sentence on its own line with the right word in red (`.glg-fix`): games set `tpl` (the sentence with `___`) next to `full`; without `tpl` the answer is found in `full` by word boundary. Hebrew stress trick: to move the stress to the last syllable, spell the vowel long in the TTS text only (יומן → "יוֹמַאן"). TTS trick: to make a voice say a wrong form like "goed" (not "good"), write it "go-ed". Hebrew narration: names the TTS misreads in Hebrew script (רובי → "ruvi") are written in Latin letters (Ruby). Hebrew narration tips: write letter names in Hebrew with niqqud (אֶס, אֶקְס, אִי-אֶס), add niqqud only to the single ambiguous word (לְךָ, אֶקוֹ), never to a whole sentence (that garbled the middle). Scene line item 7 = props (emoji, `ghost` = faded) shown in the sky, target `'p'` makes them glow. Each prop emoji with an entry in `GPIMG` is drawn as an AI drawing `img/gp/NAME.webp` (character style, cut from Shiran's approved 4×4 sheet; bump `GPV` when replaced); add a drawing there for new props. Recolourable props (`GPREC`: boat sails, apple, painting's lighthouse, lighthouse + its light, pirate flag, heart) were drawn with magenta/cyan parts that became grey shading + alpha masks `NAME-m.webp` / `NAME-c.webp`; a prop written `'name:color1:color2'` (e.g. `'lighthouse:yellow:red'`, colours from `GPCOL` or hex) paints them by multiply, and the lighthouse light gets a pulsing glow. The word "light" is always the lighthouse's light, never a lantern. Speak slowly: Shiran found the default pace too fast (lesson 3 lines were slowed with ffmpeg atempo 0.82, `av:2`). Text markup `{s:}` who blue, `{v:}` verb orange, `{o:}` object green, `{d:}` describing word purple (`gmk`). Lesson type `scene`, `vScene`/`gsPlay`, audio `audio/gram/N/*.mp3`. Use only words already taught before that ship (letters island words, earlier islands, earlier grammar). Shiran approves each script before recording. The journal button is the AI logbook `img/journal.webp`, pulsing in the map header only; every time the journal screen opens, `jOpenFx` plays `video/journal.mp4` over it and fades it away (tap to skip). Islands 7–11 (units 6–10) have no dialogues or dialogue words yet: `USEQ` gives them words + games only (`hasDlg`).

**Dialogue voices (ElevenLabs, approved by Shiran one story at a time):** Echo = `J7loh2InQEKnAW1w5slR` (designed "Echo v2": cute, lightly squeaky; use it for Echo everywhere. The earlier "Echo voice" `Wuz5n9yzPaYOwsltjUNI` was too squeaky), Kiwi = `N2lVS1w4EtoT3dr4eOWO` (Callum, as a raspy old harbor parrot), Sam = `cQM5BVS8WaKITkk3oMfP` (Oliver, young British), Grandpa Tom = `ZvSvMrn8PUoT10rsf371` (Jack Smith, old British sea-dog), Lily = `ocZQ262SsZb9RIxcQBOj` (Lulu Lollipop, sweet cartoon girl), Rosa = `gwrS2WAgS7ryu6j7RpXm` (Michelle, warm American), Max = `vb8RH49e0si1kbXLLYLI` (Jeff Wells, deep country cowboy), Leo = `J7ID9tN0yJ9kHM8jTl4l` (Kevin, friendly young American), Nora = `IJJySUEVLg9C7TLap4r6` (Chloe, warm British), Ben = `klk1EIvBNZXZ2vDZxoLF` (Danny, deep conversational), Grandma Mae = `0rEo3eAjssGDUCXHYENf` (Grandma Rachel, funny old Southern granny; prompt her as very old, wobbly, with a chuckle), Coco = `BOJvo8WJ82GISb40oWi9` (Genie, fast funny sidekick), Billy = `EeQEodFZVtBkjtgK3HBc` (Piku, real kid voice), Captain Ruby = `hJGSu1Zju42kOz5ilF4W` (designed "Rubi v1": determined, daring female captain; Kiwi is her parrot; image `img/ch/ruby.webp` + `ruby-h.webp`). Echo's voice also speaks Hebrew (eleven_v4) for grammar-lesson narration. All 12 characters + Echo now have approved voices. Recording the full lines goes story by story, each only after she agrees.

**New home screen, the captain's desk** (Dec 2026, `vHub2`): a separate view next to the untouched classic `vHub`. `VIEWS.home` picks it with `useHome2()`: `S.home` ('new'/'classic', set by the settings toggle "עיצוב המסך הראשי", `HOME2TOG`) or else `HOME2DEF` (= DEVBUILD: new in /dev/, classic in production). Rollback = set `HOME2DEF=false` (or remove the toggle). Art: `img/home/*.webp` cut from Shiran's approved AI sheet (flow CiKowYs0ireqafLwXMr3, upscaled ×3) + `desk.webp` background; bump `HMV`. CSS block "AI home" (prefix `hm-`). Layout: brass top bar (avatar, lantern streak, lifebuoy, coins, trophy, settings) → `vDaily` inside a parchment logbook card → compass goal strip (needle rotates and a green ring fills with `--p`) → treasure-map hero (wax seal play = `startnext`) with Echo → 4 wood tiles (ABC, spyglass = map, dice = games, chest = store) → grammar / stories / review / 60s buttons. Unused sheet items: log, quill, plate, ship (ship is the grammar button icon). **Buttons are AI-painted** (Dec 2026): `img/btn/*.webp` cut from Shiran's approved ElevenLabs sheet (gpt-image-2 in flow CiKowYs0ireqafLwXMr3, upscaled ×3 with Topaz CGI). The "AI-painted buttons" CSS block at the end of the main `<style>` draws them as 9-slice `border-image` (slice `0 80 fill`, `border-width:0 34px`, so the riveted ends never stretch): `.btn` = wood (`wood-p` pressed), `.sun` = brass (`sun-p`), `.ok` green, `.bad` red, `.ghost` = navy with brass rim, `:disabled` = grey plank, `.gst-tag` = parchment tag (`tag-sel` when selected), `.gs-play`/`.gs-prev` = round green play/back. Not used yet: `parch`, `rope`, `r-x`, `r-spk`. A rule that uses the `border:` shorthand on a `.btn` resets the image: set the full `border-image` there too. `.btn.ggl` (Google sign-in) keeps Google's white style. **Look & feel (not Duolingo):** Shiran asked to drop the Duolingo-like style. Buttons are wooden planks (`.btn`), gold brass (`.sun`), no chunky 3D bottom borders or hard `0 Npx 0` shadows (use soft shadows). Answer sounds are a ship bell "ding-ding" (right) and a soft wooden knock (wrong) in `beep`. Answer feedback is a parchment scroll that unrolls from the bottom with a wax seal (✓/✗). Hearts are lifebuoys (`IC.heart`, text "גלגלי הצלה"), the streak icon is a ship lantern (`IC.fire`), points are gold coins (`IC.gem`). Sentence building (`build`) is a message in a bottle (`.mb`: words are paper scrolls bobbing on the sea `.mb-sea`, the sentence is written on a parchment letter `.mb-letter`, a right answer rolls the letter up `.mb-go`; no bottle animation, Shiran disliked it; the Hebrew prompt is a parchment scroll `.mb-hep`). The "write" and "speak" prompts use the same parchment scroll (`parchRow`). The result screens (lessons, daily sentences, 60-second challenge) are an entry in the captain's log (`.lg`: coins, accuracy, time `R.secs`, coins dropping into a pouch, handwritten font Amatic SC; no flag seal). The overrides live in the "pirate restyle" block at the end of the main `<style>`.

**New lesson look** (Dec 2026, same switch as the new home: `useHome2()`; the settings toggle is now "העיצוב החדש (בית + שיעורים)"): `vLesson` wraps the screen in `.ls2` (desk background) and replaces the top progress bar with `seaBar(i,n)`: a sea strip with one buoy per exercise (gold = done, white = current), a dashed route, an island with a red X (`ISLE` svg) and `img/ship.webp` that bobs and sails one buoy on each new exercise (`.sail`, only when `V.fx==='enter'`). Header: round wooden X (`r-x`), lifebuoys/coins as `img/home` icons. Answer options `.opt` are old parchment (`parch.webp` 9-slice; Shiran found wooden planks ugly), selected = gold glow, right = green glow, wrong = red glow (drop-shadow filters) (`.q:has(~.foot.wrong)`); speaker = `r-spk`, question bubble and flip card = parchment. CSS block "AI lessons" (prefix `ls-`). Rollback = same as the home (classic look keeps the old bar). The 60-second challenge and writing practice still use the old header.

**Pitfall: global CSS collisions.** `travel.js` and `quest.js` inject global CSS. Prefix every class they style (`tr…` in travel.js, `qs-…` in quest.js). A bare `.vf` once broke the vocabulary popup footer across the whole app, and a reused `.qs-card` (memory cards) once broke the letter-learning card. Before adding a class, grep that the name is not already used.

## Testing
Use Playwright with `/usr/bin/google-chrome` (`--no-sandbox`). Start the server **in the same shell command** as the test, because it dies between commands:
```bash
(python3 -m http.server 8765 >/dev/null 2>&1 &); sleep 1; python3 test.py
```
- **Reaching internal consts:** they aren't global. Make a temporary copy `_t.html` with `window.T=c=>eval(c);` injected at the top of the main script block, and don't commit it.
- **Speech:** stub `speechSynthesis` when you need it.
- **Toasts:** remove `.toast` elements before pointer actions, because they intercept clicks.
- **Waiting:** use `page.wait_for_timeout`, not `time.sleep`, inside route handlers.
- **Devices:** test a phone viewport (412×915, `is_mobile`, `color_scheme='dark'`) as well as the light theme.

## Release flow
```bash
# 1. commit on dev and push
git checkout dev && git add -A && git commit -m "..." && git -c push.negotiate=true push origin dev

# 2. refresh the /dev/ test copy on main (no app change reaches production this way)
git fetch origin main && git worktree add /tmp/wm origin/main
python3 tools/mkdev.py . /tmp/wm
cd /tmp/wm && git add dev && git commit -m "Update /dev/ test copy" && git -c push.negotiate=true push origin HEAD:main

# 3. ONLY after Shiran approves: bump sw.js CACHE (+ TRV if travel.js changed) on dev, then
cd /tmp/wm && git merge dev -m "Release: ..." && git -c push.negotiate=true push origin HEAD:main

# 4. confirm the Pages deploy
gh api repos/Shiran001/EchoEnglish/actions/runs --jq '.workflow_runs[0:2][]|[.head_sha[0:7],.status,.conclusion]|@tsv'
```
After a release, tell Shiran that phones may need the app closed and reopened once or twice to pick up the new version.
