#OURBLOOMS

## Authentication email setup

The app uses Supabase Auth to send signup confirmation and password reset emails. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` (or use `VITE_SUPABASE_ANON_KEY` for the key) and enable email confirmation under **Authentication → Providers → Email** in the Supabase dashboard.

Add the app's local and deployed URLs to **Authentication → URL Configuration → Redirect URLs**, including `/confirmed` and `/newpass` for each host. For example, during local development allow `http://localhost:5173/confirmed` and `http://localhost:5173/newpass`. Configure custom SMTP in Supabase for reliable email delivery to users outside the project's default testing limits.

## Local Supabase

Install Docker, then run `npm run db:start` from the project folder. Use `npx supabase status` to see the local service URLs and keys; Supabase Studio is available on port `54323`. Stop the local services with `npm run db:stop`. Local Supabase is separate from the hosted project and starts with its own empty database.

