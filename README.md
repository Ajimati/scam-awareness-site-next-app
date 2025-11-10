# scam-awareness-site-next-app (Next.js page)

**Next.js page** for people who have been approached by a stranger online.

## What is it?

Scammers borrow photos of real people. A quick reverse face search is one of the cheapest checks you can make. It embeds the face search widget.

## How do I use it?

1. `npm install`
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
3. `npm run dev`

```bash
npm run dev
```

## Where does my referral code go?

Wherever `YOURCODE` appears. The snippet is:

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## How does it work in this stack?

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Anything that can go wrong?

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

## Is it okay to run searches on anyone?

No. Report scams to the platform and your local fraud service; do not confront the scammer. Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

## Is there more?

If you do not want to run the models yourself, FaceOnLive's online search is at https://faceonlive.com/face-search-online/.

## License

MIT
