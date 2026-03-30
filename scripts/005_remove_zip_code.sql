-- Remove zip code field for India-only CRM
ALTER TABLE public.clients DROP COLUMN IF EXISTS zip;
