CREATE TABLE card_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  hash TEXT NOT NULL,
  previous_hash TEXT NOT NULL,
  acting_hash TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  card_markdown TEXT NOT NULL,
  card_json TEXT NOT NULL,
  changelog TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE signature_profile (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  typed_name TEXT NOT NULL DEFAULT '',
  image_data TEXT,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE signed_documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  document_type TEXT NOT NULL DEFAULT 'other',
  application_id INTEGER,
  content_text TEXT NOT NULL,
  prepared_by TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'awaiting_signature',
  approval_mode TEXT,
  signed_by_agent TEXT,
  content_hash TEXT,
  card_version INTEGER,
  card_acting_hash TEXT,
  sealed_pdf_blob_key TEXT,
  signed_at INTEGER,
  created_at INTEGER NOT NULL
);
