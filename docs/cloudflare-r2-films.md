# Work instruction: move the films to Cloudflare R2

Date: 14 December 2026. Why: Supabase storage is at 98% of the free 1 GB, and nearly all of it is films. R2 gives 10 GB free and charges nothing for viewing.

What you do: steps 1 to 5 (about 30 minutes, most of it waiting on the copy). What Claude does: step 6, the app change. Supabase is cleaned up only at step 7, after the app runs on R2.

You need: a Cloudflare account, Node.js on your computer (version 18 or later), and this repository on your computer (or just the files `scripts/r2-copy-films.mjs` and `src/content/courses/films/manifest.json` in the same folders).

## 1. Turn on R2

1. Log in at dash.cloudflare.com (or create a free account).
2. In the left menu: **R2 Object Storage**.
3. Cloudflare asks you to add a payment method before R2 is enabled, even on the free tier. Add a card or PayPal. Nothing is charged under 10 GB storage and 1 million uploads / 10 million views a month; we use under 1 GB.
4. Optional, for peace of mind: **Manage account → Billing → Notifications**, add a billing alert at 1 dollar.

## 2. Make the bucket

1. **R2 → Create bucket**.
2. Name: `vantage-films`.
3. Location: **Automatic**, with location hint **Western Europe (WEUR)**.
4. Storage class: **Standard**. Create.

## 3. Make it public and allow the app

1. Open the bucket → **Settings**.
2. **Public access → R2.dev subdomain → Allow**. Type `allow` to confirm. Copy the URL it shows, of the form `https://pub-<letters>.r2.dev`. Send this URL to Claude; it is not a secret.
3. **CORS policy → Add CORS policy**, paste this and save:

```json
[
  {
    "AllowedOrigins": ["https://www.vantagepoint-academy.nl", "https://vantagepoint-academy.nl", "https://merijnschut98-cell.github.io", "http://localhost:8080"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["Range"],
    "ExposeHeaders": ["Content-Length", "Content-Range", "Accept-Ranges", "ETag"],
    "MaxAgeSeconds": 86400
  }
]
```

About the address: an r2.dev address works today. A nicer address such as `films.vantagepoint-academy.nl` needs the domain's DNS moved from TransIP to Cloudflare. That is a separate step for later, and the app can switch to it with one line.

## 4. Copy the films

In a terminal, in the repository folder:

```
npx wrangler login
node scripts/r2-copy-films.mjs --bucket vantage-films --public https://pub-<letters>.r2.dev
```

- `wrangler login` opens your browser once; allow it. No key is typed anywhere.
- The script downloads each film the app uses from Supabase and uploads it to R2: 192 files, about 750 MB. It prints `n/192` per file. It takes 10 to 30 minutes, depending on your connection.
- The four films the app no longer uses are not copied.
- If it stops halfway (network), just run it again.

## 5. Check

```
node scripts/r2-copy-films.mjs --check https://pub-<letters>.r2.dev
```

It should end with `all 192 films are in R2 with the right size`. Open one in your browser as a spot check, for example `https://pub-<letters>.r2.dev/eng.joining.arc/nl.mp4`.

Then tell Claude: "R2 is ready" plus the public URL.

## 6. Claude switches the app (not you)

Claude changes the film address in the manifest, the service worker's film check and the tests, runs the checks, pushes, and checks a few films on the live site. Films that phones already keep offline keep working.

## 7. Clean up Supabase (after step 6 is live)

Only once the live app plays films from R2: delete the `films` bucket contents in Supabase (**Storage → films → select all → Delete**), or tell Claude explicitly to do it. Supabase storage then drops to almost nothing. The dashboard can take a day to catch up.

## Later: new films

New films go straight to R2: `npx wrangler r2 object put vantage-films/<film id>/<nl or en>.mp4 --file <file> --content-type video/mp4 --remote`. Claude will update the film notes so builders upload there.

### Upload a batch Claude sends as a zip

Claude renders films in its cloud container and sends them as `films-out.zip` (folders `<film id>/nl.mp4` and `<film id>/en.mp4`). Unzip it, open a terminal in the folder that holds `films-out`, run `npx wrangler login` once, then:

Windows (PowerShell):

```
if (Test-Path .\films-out) { Get-ChildItem -LiteralPath .\films-out -Recurse -Filter *.mp4 | ForEach-Object { npx wrangler r2 object put "vantage-films/$($_.Directory.Name)/$($_.Name)" --file $_.FullName --content-type video/mp4 --remote } } else { "films-out is not in this folder: nothing done" }
```

The check on `films-out` stays in: without it, PowerShell in the wrong folder searches every subfolder (24 Dec: it went through his whole user folder). The bucket is public.

Mac or Linux:

```
for f in films-out/*/*.mp4; do npx wrangler r2 object put "vantage-films/${f#films-out/}" --file "$f" --content-type video/mp4 --remote; done
```

Each file prints "Upload complete". Spot check one in the browser (`https://pub-<letters>.r2.dev/<film id>/nl.mp4`), then tell Claude "films uploaded". Uploading the same file again simply overwrites it, so a run that stops halfway can be repeated.
