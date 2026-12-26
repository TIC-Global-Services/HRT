# Website forms: Google Apps Script

Contact, demo, newsletter and careers forms → this script, straight from the browser (`lib/submitForm.ts`) → Google Sheets + emails.

## Set up

Use the Google account that should own the data and send the emails.

1. Create a Google Sheet, then open **Extensions > Apps Script**.
2. In **Project Settings**, tick **Show "appsscript.json" manifest file in editor**.
3. Replace the contents of `Code.gs` and `appsscript.json` in the editor with the two files from this folder.
4. At the top of `Code.gs`, set `ADMIN_EMAILS` and `SITE_URL`. Save.
5. Run `setup` and approve the permissions.
6. Run `sendTestEmails` to get all eight emails in your own inbox.
7. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Copy the URL ending in `/exec`.
8. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` to that URL, and restart the dev server or rebuild. The URL is baked in at build time, so it must be set wherever you run the build.

"Anyone" is required because visitors are not signed in to Google. The URL is public, so the script validates everything and limits submissions per hour (`MAX_PER_HOUR` in `CONFIG`).

## Changing the script later

Saving is not enough. Go to **Deploy > Manage deployments > Edit > Version: New version > Deploy**. This keeps the same URL.

## Good to know

- **Quota:** Google limits emails per day, counted per recipient: about 100 on a free Gmail account and 1,500 on Google Workspace. Submissions are still saved once the limit is reached.
- **Emails column:** shows whether each email was sent, skipped or failed. Details are under **Executions** in Apps Script.
- **Sheet columns:** you can reorder them or add your own. Don't rename the existing headers.
- **Resumes:** stored in a private Drive folder and attached to the admin email. Share the folder with anyone who needs the links.
- **Unsubscribes:** arrive as an email to the newsletter admin. Set that row's Status to `Unsubscribed`.
