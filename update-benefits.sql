-- One-time update for existing RaminSTUDY projects.
-- Adds editable homepage benefit-strip fields without changing existing content.

alter table public.site_settings
  add column if not exists benefit1_title text not null default 'Always free',
  add column if not exists benefit1_text text not null default 'No subscription or sign-up',
  add column if not exists benefit2_title text not null default 'Classes 6–12',
  add column if not exists benefit2_text text not null default 'Organised and easy to find',
  add column if not exists benefit3_title text not null default 'Learn anywhere',
  add column if not exists benefit3_text text not null default 'Phone, tablet or computer',
  add column if not exists show_benefits boolean not null default true;

