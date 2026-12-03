# RaminSTUDY with secure admin management

This version keeps the student website on **GitHub Pages** and uses **Supabase** for:

- Secure admin email/password login
- An approved-admin allowlist
- Online website text, colour and section settings
- Subject add/edit/delete/reordering controls
- Study-material add/edit/delete controls
- Draft and published states
- PDF upload, replacement, removal and public download links
- Row Level Security (RLS), so ordinary visitors cannot change content

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Public student website |
| `admin.html` | Secure admin login and dashboard |
| `starter-data.js` | The 19 original starter study materials |
| `supabase.min.js` | Local Supabase browser library; no CDN required at runtime |
| `supabase-config.js` | Your Supabase Project URL and public anon/publishable key |
| `setup.sql` | Database, storage bucket, default content and security policies |

Until Supabase is configured, `index.html` continues showing the starter library. The admin dashboard will ask you to complete setup.

---

# Part 1 — Create the Supabase backend

## 1. Create a project

1. Visit [supabase.com](https://supabase.com) and create/sign in to your account.
2. Create a new project.
3. Choose a project name, a strong database password and a nearby region.
4. Save the database password somewhere safe. The website does not need it.
5. Wait for the project to finish preparing.

Supabase's free tier is sufficient for starting a small study library. Review Supabase's current usage limits before storing a large number of files.

## 2. Create the database and security rules

1. In Supabase, open **SQL Editor**.
2. Click **New query**.
3. Open the supplied `setup.sql` file in a text editor.
4. Copy its **entire contents**, paste it into the SQL editor and click **Run**.
5. Confirm that it finishes without an error.

This creates:

- `site_settings`
- `subjects`
- `materials`
- `admin_users`
- A public `materials` storage bucket for PDFs
- Security policies allowing public reading but admin-only changes

## 3. Create your admin login

1. Open **Authentication → Users** in Supabase.
2. Choose **Add user → Create new user**.
3. Enter your admin email and a strong password.
4. Enable **Auto Confirm User** if the option is shown.
5. Create the user.

Do **not** send this password to anyone or put it in `supabase-config.js`.

## 4. Approve that user as an admin

Creating a login does not automatically grant admin powers. You must add it to the allowlist:

1. Open **SQL Editor → New query**.
2. Paste the following, replacing the email with the **exact email used in Step 3**:

```sql
insert into public.admin_users (user_id, email)
select id, email
from auth.users
where email = 'your-email@example.com'
on conflict (user_id) do nothing;
```

3. Click **Run**.
4. To verify it worked, run:

```sql
select * from public.admin_users;
```

You should see one row containing your admin user's ID and email.

## 5. Copy the public browser configuration

Open **Project Settings → API** (or the project's API Keys settings) and copy:

- **Project URL**
- The **anon public key** — or the **publishable key** if your project uses Supabase's newer key names

Open `supabase-config.js` and replace only the two placeholder values:

```js
window.SUPABASE_CONFIG = {
  url: "https://YOUR-PROJECT-ID.supabase.co",
  anonKey: "YOUR-PUBLIC-ANON-OR-PUBLISHABLE-KEY"
};
```

### Critical security rule

Never place a **service_role key**, **secret key**, database password or admin password in any website file. The anon/publishable key is designed for browser use **only when the supplied RLS policies are enabled**.

---

# Part 2 — Publish the new website files

1. Open your GitHub repository: `raminSTUDY`.
2. Click **Add file → Upload files**.
3. Upload these files at the repository's top level:

```text
index.html
admin.html
starter-data.js
supabase.min.js
supabase-config.js
```

4. `index.html` should replace the existing file with the same name.
5. Click **Commit changes**.
6. Wait for the GitHub Pages deployment to show a green tick.

`setup.sql` and this `README.md` can also be uploaded for reference, but they are not required by the running website.

Your addresses will be:

```text
Student website:
https://jvhoovhjkhjo-svg.github.io/raminSTUDY/

Admin dashboard:
https://jvhoovhjkhjo-svg.github.io/raminSTUDY/admin.html
```

There is also an **Admin login** link in the public website footer.

# Part 3 — Start managing the website

1. Open `admin.html` using the address above.
2. Sign in with the admin email and password created in Supabase.
3. Open **Study materials**.
4. Click **Import starter materials** if you want to import the original 19 resources into Supabase.

**Important:** Once Supabase is configured, the public website loads materials from the online database. Until you import the starter resources or add your own, its online library may be empty.

## Daily admin tasks

### Change the website name, text or colours

Go to **Text & appearance**, make the changes and click **Save & publish changes**. Students see them after reloading the public website.

### Add a subject

Go to **Subjects → Add subject**. Enter its name, choose an icon and colour, and set its display order. Lower order numbers appear first.

A subject containing materials cannot be deleted. Move or delete those materials first; this prevents accidental loss.

### Add a study material

Go to **Study materials → Add material** and complete the form.

For **Key ideas**, enter one idea per line:

```text
Numerator and denominator | The top number counts selected parts; the bottom number shows all equal parts.
Simplest form | Divide both numbers by their highest common factor.
```

If you omit the `|`, the whole line is treated as the explanation.

### Upload a PDF

While adding or editing a material:

1. Find **PDF material (optional)**.
2. Choose a PDF file up to **10 MB**.
3. Save the material.

Students can open the resource and use its **Open PDF** button. Uploading a replacement removes the previous stored PDF after the update succeeds.

### Save a draft

Turn off **Publish to students** before saving. The material remains visible only in the admin dashboard until you publish it.

---

# Troubleshooting

## “This login is valid, but it is not on the approved admin list”

Complete **Part 1, Step 4**. Check for spelling differences between the Authentication user's email and the email in the SQL query.

## “Could not verify admin access” or a row-level-security error

Make sure the entire `setup.sql` completed successfully. Do not disable RLS; rerun the missing table/policy setup instead.

## “Bucket not found” when uploading a PDF

Run `setup.sql` to create the `materials` storage bucket and its policies.

## PDF is rejected

Use a real PDF file no larger than 10 MB. Very large PDFs should be compressed before upload.

## The public library is empty after connecting Supabase

Sign in to the admin dashboard and choose **Import starter materials**, or add new materials. Also confirm each material is marked **Published**.

## Changes are not visible on the student website

Reload the public page or press **Ctrl + F5**. Confirm you saved the change in Supabase and deployed the latest website files to GitHub.

## Local preview

Run this command in the project folder:

```bash
python3 -m http.server 8001 --bind 0.0.0.0
```

Then open `http://localhost:8001/` for the student website or `http://localhost:8001/admin.html` for admin setup.

## Security notes

- Use a unique, strong admin password.
- Keep the admin allowlist limited to people you trust.
- PDFs in the `materials` bucket are intentionally public so students can download them.
- The dashboard controls text, colours, subject sections and materials; it is not a drag-and-drop page-layout editor.
- Do not disable Row Level Security to fix an error. Fix the missing policy or admin allowlist entry instead.
