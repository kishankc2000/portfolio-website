# Kishan Kunwar — Portfolio

A responsive personal portfolio website featuring project highlights, travel stories, photo galleries, and contact information.

## Built with

- HTML
- CSS
- Vanilla JavaScript

There is no build step or package installation required.

## Run locally

Open `index.html` in a browser, or serve the project directory locally:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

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
- `js/script.js` — Portfolio interactions and story cards
- `js/supabase-config.js` — Public Supabase project URL and publishable key
- `supabase/schema.sql` — Contact table and insert-only RLS policy
- `js/insights-data.js` — Travel story content and gallery data
- `js/blog.js` — Travel story page rendering
- `assets/images/` — Photos and image placeholders

To update travel stories, edit `js/insights-data.js`. Each story uses a unique `id`, and can include a `gallery` array of image paths.

## Requirements

No Python packages are required. Python's built-in HTTP server is optional and used only to preview the site locally.
