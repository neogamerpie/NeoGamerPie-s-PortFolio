-- Run in Supabase SQL Editor. Never expose the service_role key.
create extension if not exists pgcrypto;
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade,created_at timestamptz default now());
create or replace function public.is_portfolio_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.admin_users where user_id=auth.uid()); $$;
revoke all on function public.is_portfolio_admin() from public; grant execute on function public.is_portfolio_admin() to anon,authenticated;
create table if not exists public.site_settings(id integer primary key default 1 check(id=1),brand_name text default 'NeoGamerPie',display_name text default 'NEO',title text default 'Video Editor & Content Creator',availability text default 'AVAILABLE FOR PROJECTS',hero_headline text default 'YOUR VISION. MY EDIT.',hero_description text default 'I turn raw footage into engaging stories with thoughtful pacing, sound design and edits that make every frame count.',about_heading text default 'I watch the whole story before I make the first cut.',about_copy text default 'My process starts with observation. I review the footage as a whole, understand its story, then shape the pacing, B-roll, captions, transitions and sound around what the video needs.',photo_url text default '',instagram text default 'NeoGamerPie',youtube text default 'https://www.youtube.com/@neogamerpie',public_email text default 'neogamerpie@gmail.com',page_title text default 'NeoGamerPie — Video Editor',meta_description text default 'NeoGamerPie — Video Editor & Content Creator.',starting_price text default 'Starting at ₹300 / reel',updated_at timestamptz default now());
create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,category text default '',description text default '',thumbnail_url text default '',project_url text default '',sort_order integer default 0,featured boolean default false,published boolean default true,created_at timestamptz default now());
create table if not exists public.services(id uuid primary key default gen_random_uuid(),title text not null,description text default '',price_label text default '',sort_order integer default 0,published boolean default true,created_at timestamptz default now());
create table if not exists public.inquiries(id uuid primary key default gen_random_uuid(),name text not null check(char_length(name) between 1 and 80),email text not null check(char_length(email) between 3 and 160),message text not null check(char_length(message) between 1 and 2000),created_at timestamptz default now());
alter table public.admin_users enable row level security; alter table public.site_settings enable row level security; alter table public.projects enable row level security; alter table public.services enable row level security; alter table public.inquiries enable row level security;
create policy "Admin reads own role" on public.admin_users for select to authenticated using(user_id=auth.uid());
create policy "Public reads site settings" on public.site_settings for select to anon,authenticated using(true);
create policy "Admin manages settings" on public.site_settings for all to authenticated using(public.is_portfolio_admin()) with check(public.is_portfolio_admin());
create policy "Public reads published projects" on public.projects for select to anon,authenticated using(published=true or public.is_portfolio_admin());
create policy "Admin manages projects" on public.projects for all to authenticated using(public.is_portfolio_admin()) with check(public.is_portfolio_admin());
create policy "Public reads published services" on public.services for select to anon,authenticated using(published=true or public.is_portfolio_admin());
create policy "Admin manages services" on public.services for all to authenticated using(public.is_portfolio_admin()) with check(public.is_portfolio_admin());
create policy "Anyone submits enquiry" on public.inquiries for insert to anon,authenticated with check(char_length(name) between 1 and 80 and char_length(email) between 3 and 160 and char_length(message) between 1 and 2000);
create policy "Admin reads enquiries" on public.inquiries for select to authenticated using(public.is_portfolio_admin());
create policy "Admin deletes enquiries" on public.inquiries for delete to authenticated using(public.is_portfolio_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portfolio-media','portfolio-media',true,5242880,array['image/jpeg','image/png','image/webp','image/gif']) on conflict(id) do nothing;
create policy "Public reads portfolio media" on storage.objects for select to public using(bucket_id='portfolio-media');
create policy "Admin uploads media" on storage.objects for insert to authenticated with check(bucket_id='portfolio-media' and public.is_portfolio_admin());
create policy "Admin updates media" on storage.objects for update to authenticated using(bucket_id='portfolio-media' and public.is_portfolio_admin()) with check(bucket_id='portfolio-media' and public.is_portfolio_admin());
create policy "Admin deletes media" on storage.objects for delete to authenticated using(bucket_id='portfolio-media' and public.is_portfolio_admin());
-- After creating the admin user in Supabase Auth, grant admin access:
-- insert into public.admin_users(user_id) values('YOUR-AUTH-USER-UUID');


-- NeoGamerPie portfolio: add editable copy for Work, Services and Contact sections.
-- Run once in Supabase SQL Editor.
alter table public.site_settings
  add column if not exists work_label text default 'SELECTED PROJECTS',
  add column if not exists work_heading text default 'Work that speaks.',
  add column if not exists work_description text default 'Real edits. Real stories. Your next project could be here.',
  add column if not exists services_label text default 'WHAT I DO',
  add column if not exists services_heading text default 'Your content deserves better editing.',
  add column if not exists services_description text default 'Editing built around the message, audience and platform — not effects for the sake of effects.',
  add column if not exists contact_label text default 'HAVE A PROJECT IN MIND?',
  add column if not exists contact_heading text default 'Let’s make something matter.',
  add column if not exists contact_description text default 'Tell me what you’re creating. I’ll get back to you about the next steps.',
  add column if not exists whatsapp_number text default '919166041623';


-- Appearance & customization controls for the portfolio admin panel.
alter table public.site_settings
  add column if not exists brand_case text default 'title',
  add column if not exists nav_case text default 'normal',
  add column if not exists theme_accent text default '#a855f7',
  add column if not exists theme_background text default '#090711',
  add column if not exists theme_surface text default '#171020',
  add column if not exists theme_text text default '#f8f5ff',
  add column if not exists glass_opacity integer default 18,
  add column if not exists glass_blur integer default 8,
  add column if not exists glass_radius integer default 18,
  add column if not exists nav_opacity integer default 72,
  add column if not exists nav_border integer default 18;


-- NeoGamerPie recommended Midnight Violet palette defaults.
alter table public.site_settings
  alter column theme_accent set default '#22D3EE',
  alter column theme_background set default '#0B1220',
  alter column theme_surface set default '#151F30',
  alter column theme_text set default '#F8FAFC',
  alter column glass_opacity set default 14,
  alter column glass_blur set default 8,
  alter column glass_radius set default 18,
  alter column nav_opacity set default 66,
  alter column nav_border set default 14;

update public.site_settings
set theme_accent='#22D3EE', theme_background='#0B1220', theme_surface='#151F30',
    theme_text='#F8FAFC', glass_opacity=14, glass_blur=8, glass_radius=18,
    nav_opacity=66, nav_border=14
where id=1;


-- Electric Midnight palette defaults for NeoGamerPie.
alter table public.site_settings
  alter column theme_accent set default '#22D3EE',
  alter column theme_background set default '#0B1220',
  alter column theme_surface set default '#151F30',
  alter column theme_text set default '#F8FAFC';

update public.site_settings
set theme_accent='#22D3EE', theme_background='#0B1220',
    theme_surface='#151F30', theme_text='#F8FAFC'
where id=1;


-- Admin editor for the Process, Pricing and FAQ public sections.
alter table public.site_settings
  add column if not exists process_label text default 'HOW WE WORK',
  add column if not exists process_heading text default 'A clear process. Better videos.',
  add column if not exists process_description text default 'From raw gameplay to a finished video, every step stays clear.',
  add column if not exists process_step1_title text default 'Share your footage',
  add column if not exists process_step1_description text default 'Send gameplay, reference links, video length and the style you want.',
  add column if not exists process_step2_title text default 'Editing & first draft',
  add column if not exists process_step2_description text default 'I shape the story with pacing, sound design, captions and effects where they help.',
  add column if not exists process_step3_title text default 'Review & feedback',
  add column if not exists process_step3_description text default 'You review the draft and send one clear, consolidated list of changes.',
  add column if not exists process_step4_title text default 'Final delivery',
  add column if not exists process_step4_description text default 'The approved video is exported in the agreed format and delivered.',
  add column if not exists pricing_label text default 'SIMPLE STARTING PRICES',
  add column if not exists pricing_heading text default 'Clear scope. No surprises.',
  add column if not exists pricing_description text default 'Final quotes depend on footage length, complexity and delivery requirements.',
  add column if not exists price_short_description text default 'For one edited gaming Short up to 60 seconds, based on supplied footage and an agreed reference.',
  add column if not exists price_bundle_description text default 'For creators who need multiple Shorts from regular gameplay or stream footage.',
  add column if not exists price_youtube_description text default 'Long-form gaming edits quoted after reviewing the footage and target runtime.',
  add column if not exists pricing_note text default 'The ₹300 starting rate applies to a defined Short project, not unlimited changes or unlimited raw footage. Extra work is quoted separately before it begins.',
  add column if not exists faq_label text default 'QUICK ANSWERS',
  add column if not exists faq_heading text default 'Questions? Answered.',
  add column if not exists faq_description text default 'A few details before we start working together.',
  add column if not exists faq_q1 text default 'What gaming content do you edit?',
  add column if not exists faq_a1 text default 'Minecraft videos, gaming Shorts, highlights, montages and YouTube gameplay videos.',
  add column if not exists faq_q2 text default 'What do I need to send?',
  add column if not exists faq_a2 text default 'Raw footage, your preferred video length, any reference links and notes about the moments you want included.',
  add column if not exists faq_q3 text default 'How long does an edit take?',
  add column if not exists faq_a3 text default 'It depends on footage length and editing complexity. I confirm a realistic delivery date after reviewing the material.',
  add column if not exists faq_q4 text default 'Are revisions included?',
  add column if not exists faq_a4 text default 'The Gaming Short starting package includes one revision round. Additional changes or changes to the original brief may cost extra.',
  add column if not exists faq_q5 text default 'How do I get a quote?',
  add column if not exists faq_a5 text default 'Use the enquiry form with your project type, footage details and target deadline. I''ll review the scope before confirming a price.';
