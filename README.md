# NeoGamerPie Portfolio + Admin

## Stack
Static HTML/CSS/JS frontend + Supabase Auth, Postgres, Storage and Row Level Security.

## Setup
1. Create a Supabase project.
2. Run `supabase_schema.sql` in SQL Editor.
3. In Supabase Authentication → Users, create your admin user with email/password.
4. Copy the user's UUID and run:
   `insert into public.admin_users(user_id) values('YOUR-AUTH-USER-UUID');`
5. In Supabase Project Settings → API, copy Project URL and anon/public key.
6. Paste them into `config.js`. Never use the `service_role` key in browser code.
7. Preview locally from this folder with `python -m http.server 8000`, then open `http://localhost:8000`.
8. Deploy the folder to a static host (Netlify, Cloudflare Pages, GitHub Pages, etc.).
9. Open `/#admin` on your deployed site and log in.

## Admin features
- Profile & branding: rename brand/display name, title, hero headline, description, About copy, photo URL, upload profile image, social links and email.
- Portfolio projects: add/edit/delete title, category, description, thumbnail, video link and order.
- Services & pricing: add/edit/delete services and price labels.
- Client enquiries: view and delete contact form submissions.
- Site settings: browser title, SEO description and starting price.

## Notes
- The public site deliberately does not expose a personal phone number. Use a business contact method you are comfortable publishing.
- Placeholder project tiles are not client work; replace them with real samples.
- RLS protects admin changes and enquiry reads. Do not add a public admin sign-up page.
- The public enquiry form needs CAPTCHA/rate limiting (e.g. an Edge Function) before high-traffic launch to reduce spam.
- Use a strong unique admin password and MFA if available.
