-- Add covering indexes for foreign keys flagged by the Supabase database linter.
-- These indexes improve joins and parent-row update/delete checks as the tables grow.
create index if not exists idx_conversations_assigned_user_id
  on public.conversations (assigned_user_id);

create index if not exists idx_conversations_connection_id
  on public.conversations (connection_id);

create index if not exists idx_conversations_workspace_contact
  on public.conversations (workspace_id, contact_id);

create index if not exists idx_knowledge_sources_created_by
  on public.knowledge_sources (created_by);

create index if not exists idx_messages_workspace_conversation
  on public.messages (workspace_id, conversation_id);

create index if not exists idx_webhook_events_workspace_id
  on public.webhook_events (workspace_id);
