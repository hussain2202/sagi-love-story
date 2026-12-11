# Sagi Love Story — interactive locked love book

A private, cinematic site: a locked 3D book → a confession letter → one question →
a secret word → the book opens to poems, memories, music, videos and notes.
Arabic + English with full RTL support.

## Structure

```
index.html          all screens
css/site.css        design system + layout (midnight / burgundy / champagne gold)
css/fonts.css       self-hosted fonts (Playfair Display, Great Vibes, Inter, Amiri, Cairo)
js/content.js       ALL the content: letter, question, poem, memories, music, videos, notes
js/firebase.js      Firestore content sync + admin auth (project sagi-love-story)
admin.html          admin dashboard (login, edit content, save)
js/app.js           state machine, i18n, page turning, password check
js/telegram.js      notification hook (needs a proxy, see below)
img/                photos (replace with the real ones)
admin.html + js/admin.js  admin dashboard at /admin.html
```

## Editing content

Everything lives in `js/content.js`. Each block has `en` and `ar` versions.
Nothing in the site needs to be touched to change a letter, a poem, a caption or a page.

## The secret word

`CONTENT.passwordHash` holds a SHA-256 of the word (checked in the browser, never shown).
Default word: **ourstory**. To change it, run:

```
printf '%s' 'your-new-word' | shasum -a 256
```

and paste the hash into `passwordHash` (lowercase input only).

Client-side hashing hides the word from the page source, but a determined visitor can still
brute-force a short word offline. Before this goes live, the check should move to a server
call (Firestore rule or a small function) — see "Next steps".

## Notifications (Telegram)

The bot token must never be in this repo: the site is public. Put it in a proxy and set
`TELEGRAM.proxyUrl` in `js/telegram.js`.

Proxy contract: `POST {proxyUrl}` with `{event, details, at}` →
the proxy calls `https://api.telegram.org/bot<TOKEN>/sendMessage` with `chat_id` + text.

Events fired: `answer` (yes / later, with timestamp + timezone), `unlocked`.

## Local preview

```
python3 -m http.server 8000     # then open http://localhost:8000
```

QA shortcuts: `?screen=letter|question|password|book&page=0..4&lang=ar`

## Next steps

- [ ] Wire Firestore (`happy-12-12`, separate collections) for the answer + unlock log
- [ ] Move password validation server-side
- [ ] Telegram proxy + token + chat id
- [ ] Admin dashboard (mockup 11)
- [ ] Replace placeholder photos with the real ones
