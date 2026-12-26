-- MowBot initial PostgreSQL schema for Supabase.
-- Apply only after creating a Supabase project and reviewing the security notes.
-- All business data is scoped to workspaces (tenants).

create extension if not exists pgcrypto;

create type public.workspace_role as enum ('owner', 'admin', 'agent', 'analyst');
create type public.connection_status as enum ('pending', 'connected', 'action_required', 'disconnected', 'error');
create type public.conversation_status as enum ('open', 'pending', 'resolved', 'archived');
create type public.message_direction as enum ('inbound', 'outbound');
create type public.message_status as enum ('queued', 'sent', 'delivered', 'read', 'failed', 'received');

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.workspace_role not null default 'agent',
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table public.business_profiles (
  workspace_id uuid primary key references public.workspaces(id) on delete cascade,
  legal_name text,
  description text,
  industry text,
  website_url text,
  phone text,
  email text,
  address text,
  timezone text not null default 'America/Lima',
  business_hours jsonb not null default '{}'::jsonb,
  shipping_policy text,
  return_policy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.knowledge_sources (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  source_type text not null default 'manual' check (source_type in ('manual', 'faq', 'product', 'url', 'file')),
  content text not null default '',
  status text not null default 'draft' check (status in ('draft', 'processing', 'ready', 'failed')),
  version integer not null default 1 check (version > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  description text,
  sku text,
  price numeric(12,2) check (price is null or price >= 0),
  currency char(3) not null default 'PEN',
  availability text not null default 'unknown' check (availability in ('available', 'unavailable', 'preorder', 'unknown')),
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.assistants (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null default 'Asistente principal',
  instructions text not null default '',
  tone text not null default 'friendly',
  language text not null default 'es',
  is_enabled boolean not null default false,
  fallback_message text not null default 'Voy a derivar tu consulta a una persona del equipo.',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id)
);

create table public.channel_connections (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  provider text not null,
  channel text not null check (channel in ('whatsapp')),
  status public.connection_status not null default 'pending',
  external_account_id text,
  external_phone_id text,
  display_phone_number text,
  capabilities jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  connected_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (provider, external_phone_id)
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  channel text not null,
  external_contact_id text not null,
  display_name text,
  phone_e164 text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, channel, external_contact_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  connection_id uuid references public.channel_connections(id) on delete set null,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  status public.conversation_status not null default 'open',
  assigned_to uuid references auth.users(id) on delete set null,
  assistant_paused boolean not null default false,
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  conversation_id uuid not null,
  direction public.message_direction not null,
  status public.message_status not null,
  provider_message_id text,
  content_type text not null default 'text',
  text_content text,
  media_metadata jsonb not null default '{}'::jsonb,
  sent_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  foreign key (workspace_id, conversation_id)
    references public.conversations(workspace_id, id) on delete cascade,
  unique (workspace_id, provider_message_id)
);

create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  workspace_id uuid references public.workspaces(id) on delete set null,
  event_type text not null,
  processing_status text not null default 'received'
    check (processing_status in ('received', 'processing', 'processed', 'failed', 'ignored')),
  payload jsonb not null default '{}'::jsonb,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  error_code text,
  unique (provider, provider_event_id)
);

create index workspace_members_user_idx on public.workspace_members(user_id);
create index knowledge_sources_workspace_idx on public.knowledge_sources(workspace_id, updated_at desc);
create index products_workspace_idx on public.products(workspace_id, is_active);
create index conversations_workspace_activity_idx on public.conversations(workspace_id, last_message_at desc);
create index messages_conversation_created_idx on public.messages(workspace_id, conversation_id, created_at);
create index webhook_events_status_idx on public.webhook_events(processing_status, received_at);

-- Security-definer helper avoids recursive RLS evaluation on workspace_members.
create or replace function public.is_workspace_member(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = (select auth.uid())
  );
$$;

create or replace function public.has_workspace_role(target_workspace uuid, allowed_roles public.workspace_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = (select auth.uid())
      and wm.role = any(allowed_roles)
  );
$$;

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.business_profiles enable row level security;
alter table public.knowledge_sources enable row level security;
alter table public.products enable row level security;
alter table public.assistants enable row level security;
alter table public.channel_connections enable row level security;
alter table public.contacts enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.webhook_events enable row level security;

create policy "members can read their workspaces" on public.workspaces
for select to authenticated using (public.is_workspace_member(id));
create policy "authenticated users can create workspaces" on public.workspaces
for insert to authenticated with check (created_by = (select auth.uid()));
create policy "workspace owners and admins can update" on public.workspaces
for update to authenticated using (public.has_workspace_role(id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(id, array['owner','admin']::public.workspace_role[]));

create policy "members can read memberships" on public.workspace_members
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "owners and admins manage memberships" on public.workspace_members
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read business profile" on public.business_profiles
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage business profile" on public.business_profiles
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read knowledge" on public.knowledge_sources
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage knowledge" on public.knowledge_sources
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read products" on public.products
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage products" on public.products
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read assistants" on public.assistants
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage assistants" on public.assistants
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read channel connections" on public.channel_connections
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "owners manage channel connections" on public.channel_connections
for all to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner','admin']::public.workspace_role[]));

create policy "members read contacts" on public.contacts
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "members read conversations" on public.conversations
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "agents update conversations" on public.conversations
for update to authenticated using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));
create policy "members read messages" on public.messages
for select to authenticated using (public.is_workspace_member(workspace_id));

-- Webhook events are server-managed only. Do not grant browser roles direct access.
revoke all on public.webhook_events from anon, authenticated;
revoke all on public.channel_connections from anon, authenticated;
grant select on public.channel_connections to authenticated;
grant select, insert, update, delete on public.workspaces to authenticated;
grant select, insert, update, delete on public.workspace_members to authenticated;
grant select, insert, update, delete on public.business_profiles to authenticated;
grant select, insert, update, delete on public.knowledge_sources to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.assistants to authenticated;
grant select on public.contacts to authenticated;
grant select, update on public.conversations to authenticated;
grant select on public.messages to authenticated;

-- Important: workspace creation and owner membership should be performed by a
-- trusted server action/transaction, not by a client-side sequence. Add a
-- server-side provisioning function before enabling public self-service signup.
