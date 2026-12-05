# Charter Kit

**Run a public charter for your own AI and community.**

The Charter Kit lets a community decide together how an AI system should behave. Members read the rules the AI follows (its *charter*), rate suggested changes, suggest their own, and see which changes have broad support. A hospital, a school, a town or an association can run it for the AI it uses, on its own website, with a free database.

It is the open version of [Public Charters](https://public-charters.coraliesage.com), a student project at ETH Zurich that runs the same process for the Apertus Charter of Switzerland's open AI model. That site is the best way to see what you get. Its code is on the [`main`](https://github.com/cosage-ethz/public-charters/tree/main) branch; this `charter-kit` branch is the reusable version.

> **For technical teams.** Setting it up takes about an hour if you are comfortable editing text files, using GitHub and pasting SQL into a web console. No server or programming is needed: the site is plain HTML and JavaScript, and the database is a free [Supabase](https://supabase.com) project.

## What your community gets

- **A home page** that explains what your charter is and invites people to take part.
- **Take part:** people join with their email (no password), answer three optional questions, then rate suggested changes one at a time (*yes, better · partly · no*, or skip). Each change shows the sentence with the change marked, the reason, and an example. Choosing *partly* lets them rewrite the sentence their way.
- **Suggest a change:** pick any sentence of your charter and edit it like a document. The change is marked as they type.
- **Stats:** every suggested change and how it was rated, changes every group supports, and ideas popular with smaller groups, so minority views stay visible.
- **Read the charter:** the full charter with the phrases people want to change highlighted, and a view with the accepted changes applied.
- **Organise (admins):** phases, participation numbers, invitation links.
- **Several languages:** English, German and French included; add or remove languages in one setting.
- **A transparent vote-counting rule:** explained in plain words on the site, with thresholds you can set (see [The vote-counting rule](#the-vote-counting-rule)).
- **Accessibility:** keyboard navigation, screen-reader support, sufficient colour contrast, reduced motion, readable without JavaScript.

## Try it first (5 minutes)

```
git clone -b charter-kit https://github.com/cosage-ethz/public-charters.git my-charter
cd my-charter
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). With no database connected, the kit runs in **demo mode**: it shows a sample round on the Apertus Charter (140 made-up participants), and your own answers stay in your browser.

## Setting up

### 1. Copy the kit

Fork this repository on GitHub (or create a new repository from the `charter-kit` branch). Everything below happens in your copy.

### 2. Settings: `config.js`

The one file for your community's choices. Each option is explained in the file:

| Setting | What it does |
|---|---|
| `supabaseUrl`, `supabaseAnonKey` | Your database (step 6). Empty = demo mode. |
| `space`, `spaceName` | A short id (e.g. `cantonal-hospital`) and the name people see. |
| `access` | `'open'` (anyone who signs in can take part) or `'invite'` (invitation link only). |
| `languages` | Languages offered, first = default, e.g. `['de', 'fr']` or `['en']`. |
| `sampleData` | The made-up sample round. Switch it **off** (`false`) once your own charter is in. |
| `rules` | The vote-counting thresholds (see below). |

### 3. Your charter: `charter-text.js`

Replace the Apertus Charter with yours, in each language you offer. The format is a list of articles, each with numbered parts:

```js
window.CHARTER_TEXT = {
  en: [
    [1, 'Patient safety', [
      ['1.1', 'The AI never gives medicine doses without referring to a pharmacist or doctor.'],
      ['1.2', 'In an emergency it immediately gives the emergency number.']
    ]],
    [2, 'Privacy', [
      ['2.1', 'The AI does not store health data without explicit consent.']
    ]]
  ],
  de: [ /* the same articles and numbers, in German */ ]
};
```

Keep the numbers the same in every language. A part may continue the previous one (start with *and…*); the charter page shows each article as running text.

### 4. Your texts: `lang/*.js`

All words on the site are in `lang/en.js`, `lang/de.js` and `lang/fr.js`, one file per language with the same keys. The kit's texts describe the Apertus Charter and the ETH project, so rewrite at least:

- `home`: the homepage (headline, explainer, the "Who uses one?" examples)
- `about`: who you are, what you do with people's data
- `viewer.notice`, `common.footer`, `common.sampleNote`: notes about the charter's source and your organisation
- `brand.kicker` (the small line above the logo), and the logo text `public charters` in the header of each HTML page

Rules for editing: change only the text between the quotes, keep placeholders like `{n}`, and write apostrophes as `’` (never `'`). Then run:

```
node tools/fill-fallback.js
```

It copies your English text into the HTML, so pages read well without JavaScript and in search engines.

### 5. Example changes (optional)

`sample-data.js` holds example suggested changes for the Apertus Charter, used by the sample round. With your own charter, either switch `sampleData` off (recommended), or write your own examples there. The sample round lets you show the site to colleagues before anyone has taken part.

### 6. The database (Supabase, free)

1. Create a project at [supabase.com](https://supabase.com), in an EU region if your members are in Switzerland or the EU.
2. Generate the setup for your community: `node tools/make-seed.js`. It writes `supabase/seed.sql` from `config.js` and `charter-text.js`.
3. In the Supabase **SQL editor**, run `supabase/schema.sql`, then `supabase/seed.sql`.
4. Under **Authentication → URL Configuration**, set the site URL to your website's address and add `https://your-address/**` (and `http://localhost:8000/**` for testing) as redirect URLs.
5. Copy the project URL and the public key from **Project settings → API** into `config.js`. The public key is meant to be public: the access rules in `schema.sql` decide what each visitor can read and write. **Never put the `service_role` key in the website.**
6. **Connect an email sender.** Supabase's built-in sender only allows a few sign-in emails per hour *for the whole site*. A free [Brevo](https://brevo.com) account (300 emails a day) works: verify a sender address, create an SMTP key, enter the details under **Authentication → Emails → SMTP Settings**, then raise **Authentication → Rate Limits**. Without this, sign-in breaks as soon as a handful of people join at once.

### 7. Publish the website

Any static web host works. With **GitHub Pages**: Settings → Pages → deploy from your branch. For your own domain, add it there (GitHub creates a `CNAME` file) and point your domain's DNS to GitHub.

After any change to a file, raise the version number in the `?v=…` links of the pages, so visitors don't get old cached files.

### 8. Make yourself admin

Sign in on your site once, then run in the SQL editor (with your space id and email):

```sql
insert into membership (space_id, user_id, role)
select s.id, u.id, r from space s, auth.users u, (values ('admin'), ('member')) as v(r)
where s.slug = 'my-community' and u.email = 'you@example.org';
```

An **Organise** link now appears in the account bar.

## Running a round

1. **Invite people.** For an open space, share the address (a QR code works well on posters). For an invite-only space, create invitation links on the Organise page and send them through your usual channels.
2. **Collect.** Give people one to three weeks. About 10 minutes each is a good share.
3. **Count.** Ratings are private, so the official count runs on your own computer with the service-role key:

   ```
   SUPABASE_URL=https://xxxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node tools/score.js
   ```

   It applies the same rule as the website, prints a table, and saves the result in the database (`aggregation_run`, `cohort`, `score`). Add `--dry` to count without saving.
4. **Publish** the accepted changes as a new version of your charter, and tell participants what changed.

To see participation at any time, run in the SQL editor:

```sql
select
  (select count(*) from auth.users)                                          as signed_up,
  (select count(distinct user_id) from judgement where kind like 'rating:%') as people_who_rated,
  (select count(*) from judgement where kind like 'rating:%')                as ratings,
  (select count(*) from proposal)                                            as suggested_changes;
```

## The vote-counting rule

Each answer counts as an approval: *yes* 1, *partly* ½, *no* 0. Groups come from one profile question (language by default); people who skip it form their own group.

- **Caution with few answers:** each group starts with `prior` pretend yes and pretend no (default 3), so a handful of votes cannot swing a result.
- **Each group counts the same:** the overall score is the average of the groups, however many members each has.
- **Accepted** with at least `minRatings` answers (10), an overall score of at least `pass` (60%), and no group below `floor` (40%).
- **Divided** when it passes overall but a group is below the floor, or when at least 30% say yes and 30% say no.
- **Rival wordings:** when two versions of the same sentence both pass, the better-supported one is chosen; close calls are flagged.
- The other profile questions only produce breakdowns, never decisions.

Change the thresholds in `config.js` (`rules`). For example, a community that prefers a simple majority without a group floor can set `floor: 0`. The About page explains the rule to participants; update its text in `lang/*.js` if you change it. The full logic is in `bridge.js`.

## Changing more

- **Languages:** to add one, copy `lang/en.js` to `lang/xx.js`, translate it, load it in every page's `<head>` next to the others, add `'xx'` to `languages` in `config.js`, and add your charter in that language to `charter-text.js`.
- **Profile questions** (age, language, AI use): the questions are in `community.js` (`DEMOGRAPHICS`), their labels in `lang/*.js` under `demo`, and the database list in `tools/make-seed.js`. Ask only what you need.
- **Colours and look:** the colours are defined at the top of `site.css`; keep the verdict colours dark enough for accessible contrast.
- **Fine-tuning a model** on your accepted changes is not built yet; `kit.config.json` holds the planned settings.

## Data and privacy

- People sign in with an email address; Supabase stores it in its own authentication table, never shown on the site.
- Ratings, profile answers and consent are private to each person (row-level security in `schema.sql`). Only totals are shown, and groups smaller than 5 are never shown separately.
- Suggested changes and their reasons are shown without names.
- Choose an EU region for the database, tell people what you collect and why (the Take part page has a consent step, its text is in `lang/*.js` under `join`), and delete data you no longer need. This is not legal advice: check your organisation's data-protection rules.

## Known limits

- The pages do not yet read real suggestions and ratings back from the database; until then they show the sample round (if switched on) plus each visitor's own answers, and the official count comes from `tools/score.js`.
- One person with several email addresses could vote more than once.
- See the [future work list](https://github.com/cosage-ethz/public-charters/tree/main#future-work) on `main` for what is planned.

## Files

```
.
├── config.js                  # your community's settings
├── charter-text.js            # your charter, in each language
├── lang/en.js, de.js, fr.js   # all text on the site
├── index.html, participate.html, results.html, charter.html, about.html, organise.html
├── i18n.js                    # languages
├── sample-data.js             # example changes for the sample round
├── bridge.js                  # the vote-counting rule (browser and Node)
├── community.js               # sample round, visitor's own answers, profile questions
├── journey.js                 # the Take part steps
├── app.js / app.css           # sign-in, invitations and the suggest-a-change popup
├── site.css, motion.js        # styles and animations
├── kit.config.json            # planned fine-tuning settings
├── supabase/schema.sql        # tables, access rules, functions
├── supabase/seed.sql          # your space and charter (generated by tools/make-seed.js)
├── tools/make-seed.js         # writes seed.sql from config.js and charter-text.js
├── tools/fill-fallback.js     # copies the English text into the HTML
├── tools/score.js             # the official count of real ratings
├── DATA_MODEL.md              # the data model
└── LICENSE                    # MIT License
```

## Credits

Built by students of *AI and Human Values* at ETH Zurich (autumn 2026) as Public Charters. Not affiliated with the Swiss AI Initiative. The Apertus Charter included as the example is by the Swiss AI Initiative ([apertus-ai.org](https://apertus-ai.org/pages/charter/)).

## Licence

The Charter Kit is released under the [MIT License](LICENSE): you may use, change and share it, also commercially, as long as the licence notice stays with it. The Apertus Charter included as the example (`charter-text.js`) is by the Swiss AI Initiative; replace it with your own charter.
