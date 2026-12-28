-- Run once in the Supabase SQL Editor (new and existing projects), after supabase.sql
update storage.buckets set file_size_limit=52428800,allowed_mime_types=array['image/jpeg','video/mp4','video/webm'] where id='media';
