# رفيق الموظف | Employee Companion

A training website in Arabic and English, built with Next.js.

| Page | Path |
| --- | --- |
| Home | `/ar`, `/en` |
| Probation reviews and desktop alerts | `/ar/probation` |
| Civil service law advisor | `/ar/advisor` |
| New employee assistant | `/ar/onboarding` |

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Accounts and database

People sign in with an email and password (Supabase Auth). Employees, probation reviews and short leaves are saved in the Supabase tables `employees`, `evaluations` and `short_leaves`. The table `profiles` holds each account's name, department, date of birth and phone number. Access rules in the database let each account see only its own data. Accounts listed in the table `managers` can also read, but not change, every account's employees, reviews and short leaves. Managers are added in Supabase only. An employee whose email is saved on their record can sign in and request short leave at `/ar/my-leaves`. The manager, or the account that added the employee, approves or rejects it. Profile photos are in the private storage bucket `profile-photos`, one file for each account. Only the person and managers can open them. Keep email confirmation on in Supabase, because the link relies on the email. Only the probation and profile pages need sign-in. The database function `delete_my_account()` deletes the signed-in account and everything it owns.

The site uses only the project URL and the publishable key, in `src/lib/supabase.ts`. Both are public by design. Never add a secret key to this project.

## Where the legal data comes from

- `src/data/articles.json`: the Civil Service Law and Regulation, with amendments up to March 2023. Extracted from the Legal and Judicial Encyclopedia of Supervisory Posts (scpd.gov.kw). Each article has its PDF page number.
- `src/data/decisions.json`: numbers, years and titles of Council decisions and Commission circulars. Copied from the legislation search on portal.csc.gov.kw on 27 December 2026. The newest entry there was from 2024.
- `src/data/guide.ts`: short, unofficial summaries. Each one names the articles it is based on.
- `src/data/updates.ts`: changes after March 2023, from the state news agency (kuna.net.kw). "approved" means no published decree was found.
- `src/data/documents.json`: links to documents on government sites, and entries from the public index of the official gazette (kuwaitalyawm.media.gov.kw). Gazette issues are for subscribers, so only the number, issue, page and date are stored.
- `src/data/shortLeave.ts`: how often and how long employees may ask to leave work. From article 26 of Civil Service Council decision 41 of 2006 (scan on kpa.gov.kw).
- `src/data/sourceList.ts`: what the Sources page shows. Update the `checked` date after each review.

Do not add legal text without an official source. Employee data is made up.
