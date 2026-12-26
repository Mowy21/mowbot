-- MowBot initial multi-tenant schema for Supabase/PostgreSQL.
-- Apply only after creating a Supabase project and reviewing this migration.
create extension if not exists pgcrypto;

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'agent', 'analyst')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table if not exists public.business_profiles (
  workspace_id uuid primary key references public.workspaces(id) on delete cascade,
  business_name text not null default '',
  category text not null default '',
  description text not null default '',
  location text not null default '',
  business_hours text not null default '',
  timezone text not null default 'America/Lima',
  updated_at timestamptz not null default now()
);

create table if not exists public.knowledge_sources (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 180),
  category text not null default 'information',
  content text not null,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived', 'failed')),
  version integer not null default 1 check (version > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assistants (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null unique references public.workspaces(id) on delete cascade,
  name text not null default 'Asistente',
  tone text not null default 'friendly_professional',
  instructions text not null default '',
  is_enabled boolean not null default false,
  human_handoff_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.channel_connections (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  provider text not null,
  channel text not null default 'whatsapp',
  status text not null default 'pending' check (status in ('pending', 'connected', 'action_required', 'disconnected', 'error')),
  coexistence_confirmed boolean not null default false,
  external_account_id text,
  external_phone_number_id text,
  display_phone_number text,
  capabilities jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (provider, external_account_id)
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  channel text not null,
  external_contact_id text not null,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, channel, external_contact_id)
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  connection_id uuid references public.channel_connections(id) on delete set null,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  status text not null default 'open' check (status in ('open', 'pending', 'closed')),
  assigned_user_id uuid references auth.users(id) on delete set null,
  assigned_to_human boolean not null default false,
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  provider_message_id text,
  direction text not null check (direction in ('inbound', 'outbound')),
  sender_type text not null check (sender_type in ('customer', 'assistant', 'human', 'system')),
  message_type text not null default 'text',
  content text,
  delivery_status text not null default 'accepted' check (delivery_status in ('queued', 'accepted', 'sent', 'delivered', 'read', 'failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  workspace_id uuid references public.workspaces(id) on delete cascade,
  event_type text not null,
  processing_status text not null default 'received' check (processing_status in ('received', 'processing', 'processed', 'failed')),
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  unique (provider, provider_event_id)
);

create index if not exists idx_workspace_members_user on public.workspace_members(user_id);
create index if not exists idx_knowledge_workspace on public.knowledge_sources(workspace_id, status);
create index if not exists idx_connections_workspace on public.channel_connections(workspace_id, channel);
create index if not exists idx_conversations_workspace_activity on public.conversations(workspace_id, last_message_at desc);
create index if not exists idx_messages_conversation_created on public.messages(conversation_id, created_at);
create index if not exists idx_webhook_events_status on public.webhook_events(processing_status, received_at);

-- Security-definer helpers avoid recursive RLS evaluation on workspace_members.
create or replace function public.is_workspace_member(target_workspace uuid)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = target_workspace and wm.user_id = auth.uid()
  );
$$;

create or replace function public.has_workspace_role(target_workspace uuid, allowed_roles text[])
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = auth.uid()
      and wm.role = any(allowed_roles)
  );
$$;

revoke all on function public.is_workspace_member(uuid) from public;
revoke all on function public.has_workspace_role(uuid, text[]) from public;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, text[]) to authenticated;

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.business_profiles enable row level security;
alter table public.knowledge_sources enable row level security;
alter table public.assistants enable row level security;
alter table public.channel_connections enable row level security;
alter table public.contacts enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.webhook_events enable row level security;

create policy "members can read their workspaces" on public.workspaces
for select to authenticated using (public.is_workspace_member(id));
create policy "owners can update workspaces" on public.workspaces
for update to authenticated using (public.has_workspace_role(id, array['owner','admin'])) with check (public.has_workspace_role(id, array['owner','admin']));

create policy "members can read memberships" on public.workspace_members
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "owners and admins manage memberships" on public.workspace_members
for all to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin'])) with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "members read business profile" on public.business_profiles
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage business profile" on public.business_profiles
for all to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin'])) with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "members read knowledge" on public.knowledge_sources
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage knowledge" on public.knowledge_sources
for all to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin'])) with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "members read assistant" on public.assistants
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage assistant" on public.assistants
for all to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin'])) with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "members read channel connections" on public.channel_connections
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "admins manage channel connections" on public.channel_connections
for all to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin'])) with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "members read contacts" on public.contacts
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "members read conversations" on public.conversations
for select to authenticated using (public.is_workspace_member(workspace_id));
create policy "members update conversations" on public.conversations
for update to authenticated using (public.has_workspace_role(workspace_id, array['owner','admin','agent'])) with check (public.has_workspace_role(workspace_id, array['owner','admin','agent']));
create policy "members read messages" on public.messages
for select to authenticated using (public.is_workspace_member(workspace_id));


-- Explicit API privileges are required when Supabase's automatic table grants
-- are disabled. RLS policies above remain the row-level authorization layer.
grant usage on schema public to authenticated;

grant select, update on public.workspaces to authenticated;
grant select, insert, update, delete on public.workspace_members to authenticated;
grant select, insert, update, delete on public.business_profiles to authenticated;
grant select, insert, update, delete on public.knowledge_sources to authenticated;
grant select, insert, update, delete on public.assistants to authenticated;
grant select, insert, update, delete on public.channel_connections to authenticated;
grant select on public.contacts to authenticated;
grant select, update on public.conversations to authenticated;
grant select on public.messages to authenticated;

-- Webhook events are server-managed; do not grant direct client access.
