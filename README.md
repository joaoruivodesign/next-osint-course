# next-osint-course

**Version 0.1.0** | Work in progress; see the roadmap.

Course notes for tracing where a photo came from, using public tools and clear ethics.

### In this version

- Next.js page with the ai and deepfake detector widget
- Referral code kept in one place
- Notes on responsible use

### Planned

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

### Run

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

### Snippet

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

Hosted face search from FaceOnLive: https://faceonlive.com/face-search-online/. This repo is the roll-your-own approach.

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

MIT. History in CHANGELOG.md.
