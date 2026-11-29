-- Endurecimiento de seguridad (defensa en profundidad). No cambia el comportamiento de la app.

-- 1) Funciones internas (triggers y tarea programada): nadie las llama por la API REST.
--    Los triggers siguen funcionando: PostgreSQL no exige EXECUTE al usuario que dispara el trigger.
revoke execute on function
  public.expire_listings(),
  public.handle_auth_user(),
  public.sync_auth_user(),
  public.listings_guard(),
  public.profiles_guard(),
  public.photos_guard(),
  public.on_report_created(),
  public.touch_updated_at()
from public, anon, authenticated;

-- 2) El límite de frecuencia solo tiene sentido con sesión (sin sesión ya devolvía false).
revoke execute on function public.rate_limit_hit(text, int, interval) from public, anon;

-- 3) search_path fijo en todas las funciones (evita secuestro de funciones por esquema).
alter function public.immutable_unaccent(text) set search_path = public, extensions;
alter function public.slugify(text) set search_path = public, extensions;
alter function public.touch_updated_at() set search_path = public;
alter function public.photos_guard() set search_path = public;

-- 4) Privilegios mínimos en tablas. RLS ya filtra filas; esto quita además permisos que la app nunca usa
--    (TRUNCATE ignora RLS; anon jamás escribe).
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
revoke insert, update, delete on all tables in schema public from anon;
revoke insert, update, delete on public.public_profiles from authenticated;

-- 5) rate_events solo la toca la función rate_limit_hit (security definer): política explícita de «nadie».
drop policy if exists rate_events_none on public.rate_events;
create policy rate_events_none on public.rate_events for all using (false) with check (false);

-- 6) Privilegios futuros: que lo que se cree después no herede permisos amplios para anon.
alter default privileges in schema public revoke insert, update, delete, truncate, references, trigger on tables from anon;
alter default privileges in schema public revoke execute on functions from anon;
