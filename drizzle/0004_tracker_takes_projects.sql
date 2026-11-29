CREATE TABLE applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employer TEXT NOT NULL,
  role TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  assessment_format TEXT NOT NULL DEFAULT '',
  job_url TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  approved_by TEXT,
  approved_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE video_takes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL REFERENCES questions(id),
  blob_key TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT 'video/webm',
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE project_links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  language TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'resumejob/free-project-course',
  sort_order INTEGER NOT NULL DEFAULT 0
);
