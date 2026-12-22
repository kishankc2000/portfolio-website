# Kishan Kunwar — Portfolio

A responsive personal portfolio website featuring project highlights, travel stories, photo galleries, and contact information.

## Built with

- HTML
- Tailwind CSS
- CSS
- Vanilla JavaScript

The generated Tailwind stylesheet is committed, so the site can be hosted as static files without a build step.

## Update Tailwind styles

Install the development dependency and regenerate the stylesheet whenever Tailwind utility classes change:

```bash
npm install
npm run build:css
```

Commit the updated `css/tailwind.css` with your changes.

## Run locally

Open `index.html` in a browser, or serve the project directory locally:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Welcome intro media

The welcome intro streams Mixkit's [Aerial flight through Himalayas](https://mixkit.co/free-stock-video/aerial-flight-through-himalayas-16130/) clip with a poster fallback. Mixkit's free version is restricted to personal use; confirm the license suits your use before publishing.

## Hero background media

The hero background uses Mixkit's [Animation of futuristic devices](https://mixkit.co/free-stock-video/animation-of-futuristic-devices-99786/) clip under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree), which allows personal or commercial use. The 720p video and poster are stored in `assets/videos/tech-background.mp4` and `assets/images/tech-background-poster.jpg`.

## Fixed workspace background

The portfolio uses a fixed, locally stored workspace photo behind the page content. The image is from [Unsplash](https://images.unsplash.com/photo-1498050108023-c5249f4df085) under the [Unsplash License](https://unsplash.com/license), with a navy overlay to keep text and project cards readable. The image is stored at `assets/images/workspace-background.jpg`.

## Supabase contact form

The contact form sends submissions to Supabase's REST API. Only the public `anon` role can insert messages; row-level security is enabled, and public reads are not granted.

1. Create a Supabase project.
2. In the Supabase dashboard, open **SQL Editor**, create a query, paste in [`supabase/schema.sql`](./supabase/schema.sql), and run it.
3. In **Project Settings → API Keys**, copy the **Project URL** and **publishable key** (a legacy `anon` key also works). Put them in [`js/supabase-config.js`](./js/supabase-config.js):

   ```js
   window.SUPABASE_CONFIG = {
     url: 'https://your-project-id.supabase.co',
     publishableKey: 'sb_publishable_...'
   };
   ```

   These are public browser values. Never use a `service_role` or secret key in this file.
4. Serve the site over HTTP, submit a test message, then open **Table Editor → contact_messages** in Supabase to view it. The Supabase dashboard remains the owner-only way to view submissions.

The SQL script enables row-level security and grants anonymous visitors insert permission only. No public `SELECT` policy is created. For extra spam protection, add a CAPTCHA or a server-side rate-limiting function before publishing the form broadly.

## Project structure

- `index.html` — Portfolio landing page
- `blog.html` — Travel story page
- `css/styles.css` — Site styles
- `css/tailwind.input.css` — Tailwind CSS input
- `css/tailwind.css` — Generated Tailwind utilities used by the site
- `js/script.js` — Portfolio interactions and story cards
- `js/supabase-config.js` — Public Supabase project URL and publishable key
- `supabase/schema.sql` — Contact table and insert-only RLS policy
- `js/insights-data.js` — Travel story content and gallery data
- `js/blog.js` — Travel story page rendering
- `assets/images/` — Photos and image placeholders

To update travel stories, edit `js/insights-data.js`. Each story uses a unique `id`, and can include a `gallery` array of image paths.

## Requirements

No Python packages are required. Python's built-in HTTP server is optional and used only to preview the site locally.
