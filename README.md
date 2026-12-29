# 📺 Xgo Stream — v1000.0

A streaming platform **demo** like the big live sites: Following / Live /
Clips tabs, category chips, fictional channels, a simulated animated
player, simulated chat, clips, browse/search, a Go Live practise studio
and a 2026 Recap of your demo activity.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline · Preview only until approved

## What's inside

- **Following** — follow/unfollow fictional channels, saved on-device.
- **Live** — realistic generated category scene (FPS, Racing, RPG,
  Just Chatting, Music, Creative, Retro, Sports) with animated overlays
  per category, play/pause, **🔊/🔇 mute button + volume slider**
  (music **synthesized live in the browser** with WebAudio, a
  different demo loop per category; starts muted until tapped,
  pauses with the player, stops off the Live page, choice/volume
  saved on-device), quality selector, demo clock
  and make-a-clip. Clearly labelled SIMULATED.
- **Clips** — realistic generated simulated thumbnails on demo clip
  cards, plus your own clips saved on this device. Channel cards also
  use the generated category thumbnails.
- **Browse** — categories (FPS, Racing, RPG, Just Chatting, Music,
  Creative, Retro, Sports), search and sort.
- **Chat** — simulated practice chat with emotes; secret-pattern blocking
  for passwords/stream keys. Messages never leave the device.
- **Go Live studio** — title/category/tags, readiness checklist, a real
  **local camera preview** (`getUserMedia`, front/rear switch, optional
  mic, stop button) and the real steps (own account, OBS, stream key
  only into OBS, test first). Camera needs your permission on an
  **https://** page (or localhost); a sandboxed file preview can block
  it — open the live https link in a browser. The preview is never
  broadcast, recorded or uploaded; without a camera the simulated
  preview still works. Section icons live in a fixed **bottom horizontal
  scroll wheel** (no left rail, content full width, bottom padding so
  nothing hides behind the bar): mouse wheel converts to horizontal
  scroll, plus swipe and ◀/▶ arrows; the active icon is highlighted and
  scrolls into view, and every icon opens its own separate page. Tabs,
  category chips and player controls also scroll horizontally.
- **Official Twitch links** — twitch.tv, directory, creator dashboard,
  help, and the moelzy101 channel link to check, with copy-link fallback.

## Honest limits

All channels, people, chat and clips are fictional/simulated. **No real
streams and no fake live viewer counts** — demo follower numbers are
labelled fictional. No accounts, subs, gifts or payments. A real platform
needs servers, accounts, moderation, copyright systems and legal terms.
Not affiliated with Twitch. Artwork and stream scenes are AI-generated illustrations,
not photographs or real broadcasts. `icon.webp` (256×256) is embedded in `index.html`.

## Test

`node test.js`

Ask-first / PR-only / moelzy merges. © 2026 Joel Garland / Xgo — All
Rights Reserved.
- **Categorized bottom icon scroll wheel** — bottom-bar icons are grouped inline under Watch, Discover, Chat & Create, Your Space and Support labels; scroll with mouse wheel (converted to horizontal), swipe or ◀/▶, active icon highlighted and scrolled into view, every icon opens its own separate page.


## PC, phone and PlayStation browser

Xgo Stream is responsive for phone, PC and TV/PlayStation browsers. Use touch/mouse, keyboard arrows + Enter, or a controller where the browser exposes the Gamepad API: D-pad/left stick moves the gold focus, Cross/A selects, Circle/B goes back/closes, L1/R1 changes section, L2/R2 scrolls. Some PlayStation browsers send D-pad input as arrow keys instead of Gamepad API events; arrow-key navigation covers that. Camera still needs HTTPS and browser permission, and may not be available in a PlayStation browser.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

