# Public Charters

**Live at [public-charters.coraliesage.com](https://public-charters.coraliesage.com)** · in English, German and French

Public Charters lets anyone help rewrite the rules an AI model follows. It starts with the [Apertus Charter](https://apertus-ai.org/pages/charter/), the set of principles behind Apertus, Switzerland's open AI model. Visitors rate suggested changes to the charter, suggest their own, and see which changes have broad support.

This is a student project from the course *AI and Human Values* at ETH Zurich (autumn 2026). It is not run by or affiliated with the Swiss AI Initiative, and it does not change the official Apertus model.

This branch (`main`) is the public website for the Apertus Charter. The [`charter-kit`](https://github.com/cosage-ethz/public-charters/tree/charter-kit) branch is the same platform packaged for other communities, such as a hospital, school or town, to run for their own AI and charter.

## The website

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | What an AI charter is, why it matters, how to take part |
| Take part | `participate.html` | Join (consent and three optional questions), rate suggested changes one at a time, suggest your own by editing a sentence like a document |
| Stats | `results.html` | Every suggested change and how it was rated: the most agreed first, changes that every group supports, and ideas popular with smaller groups |
| Read the charter | `charter.html` | The full charter (11 articles), with the phrases people want to change highlighted. A switch shows the charter with the accepted changes applied |
| About | `about.html` | Who we are, how votes are counted, what happens with your data, the research behind it |
| Organise | `organise.html` | For admins only (not in the menu): phases, participation, invitations |

**How votes are counted** (`bridge.js`): each answer counts as an approval (yes 1, partly ½, no 0). Every change starts with 3 pretend yes and 3 pretend no in each language group, so a handful of votes cannot swing it. The overall score is the average of the language groups, so each group counts the same however many of its members turn up. A change is accepted with at least 10 answers, a score of at least 60%, and no language group below 40%. Age and AI use only produce breakdowns. When rival wordings of the same phrase both pass, the better-supported one is chosen. All limits are in `RULES` at the top of `bridge.js`; the About page explains the rule in plain words.

## What is real and what is sample data

- **Real:** sign-in, consent, profile answers, ratings and suggested changes are saved in the database. `tools/score.js` counts the real ratings with the same rule as the website.
- **Sample:** until enough people take part, the pages show a sample round of 140 made-up participants and 23 example suggested changes, clearly labelled. Visitors' own answers are added on top, in their browser. Preview the site without it by adding `?sample=0` to any address; switch it off for real with `sampleData: false` in `config.js`.
- **Not yet:** the pages do not read real suggestions and ratings back from the database. That is the first item under [Future work](#future-work).

## Running it locally

```
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The local copy uses the real database (see `config.js`), so signing in and suggesting changes there is saved for real.

## Setting up the database

You need a free [Supabase](https://supabase.com) account.

1. Create a project in an EU region (Frankfurt).
2. In the SQL editor, run `supabase/schema.sql`, then `supabase/seed.sql`. This creates the open space `apertus` with the full charter. (An existing database that still has the 9-sentence excerpt only needs `supabase/charter-full.sql`.)
3. Under Authentication → URL Configuration, set the site URL to `https://public-charters.coraliesage.com` and add it, plus `http://localhost:8000/**`, as redirect URLs.
4. Copy the project URL and the public key from Project settings → API into `config.js`. The public key is meant to be public: the access rules in `schema.sql` decide what each visitor can read and write. **Never put the `service_role` key in the website.**
5. **Connect your own email sender.** Supabase's built-in sender only manages a few sign-in emails per hour for the whole site. A free [Brevo](https://brevo.com) account (300 emails a day) works: enter its SMTP details under Authentication → Emails → SMTP Settings, then raise the limit under Authentication → Rate Limits.
6. Sign in on the site once, then make yourself an admin in the SQL editor:

   ```sql
   insert into membership (space_id, user_id, role)
   select s.id, u.id, r from space s, auth.users u, (values ('admin'), ('member')) as v(r)
   where s.slug = 'apertus' and u.email = 'you@example.org';
   ```

To see how many people have taken part, run this in the SQL editor:

```sql
select
  (select count(*) from auth.users)                                          as signed_up,
  (select count(distinct user_id) from judgement where kind like 'rating:%') as people_who_rated,
  (select count(*) from judgement where kind like 'rating:%')                as ratings,
  (select count(*) from proposal)                                            as suggested_changes;
```

## Editing the text

Every word on the site is in three files with the same structure: `lang/en.js`, `lang/de.js` (Swiss spelling, formal *Sie*) and `lang/fr.js` (*vous*). Each is grouped by page: `home`, `take`/`join`/`rate`/`propose`/`done` (Take part), `results` (Stats), `viewer` (the charter page), `about`, plus shared parts (`nav`, `status`, `answer`, `form`, `acct`, `demo`, `common`).

- Change only the text between the quotes, and keep the key names identical in all three files.
- `<b>…</b>` is bold, `<em>…</em>` makes the second half of a big headline red, `<a href="…">…</a>` is a link.
- Keep placeholders like `{n}` and `{email}`; they are filled in automatically.
- Write apostrophes inside a text as `’`, never `'`, or the file breaks.
- **After editing `lang/en.js`, run `node tools/fill-fallback.js`.** It copies the English text into the HTML, so pages are readable without JavaScript and for search engines.
- After changing any file, raise the version number in the `?v=…` links of the pages (or ask whoever deploys), so visitors don't get old cached files.

The charter itself is in `charter-text.js`: the English original plus our German and French translations, which are unofficial and should be checked by native speakers. The example suggested changes are in `sample-data.js`, with their translations under `sample` at the end of `lang/de.js` and `lang/fr.js`.

## Repository

```
.
├── index.html, participate.html, results.html, charter.html, about.html, organise.html
├── lang/en.js, de.js, fr.js   # all text, one file per language
├── i18n.js                    # picks the language (?lang=, saved choice, browser) and fills in the text
├── charter-text.js            # the full Apertus Charter: English original, German and French translations
├── sample-data.js             # example suggested changes for the sample round
├── bridge.js                  # the vote-counting rule (browser and Node)
├── community.js               # the sample round, this browser's own answers, shared display pieces
├── journey.js                 # the Take part steps
├── app.js / app.css           # sign-in and the suggest-a-change popup, shared by all pages
├── site.css, motion.js        # shared styles and scroll animations
├── config.js                  # database connection, sample data on/off, space name
├── kit.config.json            # model and pipeline settings for fine-tuning (not used yet)
├── supabase/
│   ├── schema.sql             # tables, access rules and functions
│   ├── seed.sql               # the open 'apertus' space with the full charter
│   └── charter-full.sql       # one-off upgrade for a database that still has the excerpt
├── tools/
│   ├── fill-fallback.js       # copies the English text into the HTML pages
│   └── score.js               # counts the real ratings and saves the result
├── DATA_MODEL.md              # the data model
├── LICENSE                    # MIT License
├── CNAME                      # the website's domain (GitHub Pages)
└── *.pdf                      # the initial brainstorming document and the project 1-pager
```

## Future work

**Next fixes**

- **Show real data on the website.** Read real suggested changes and rating totals back from the database, so the Stats page, the charter page and the changes to rate reflect real participants. Then switch off the sample data.
- **Safeguards against charter bloat and misuse.** Stop the charter from growing endlessly with additions, and protect the vote from bots and bad actors (for example several accounts per person, or coordinated voting).
- **Organise suggested changes by theme.** Group proposals by topic, which becomes important once many have been submitted, so people can find and compare related ones.
- **Compare our two voting views.** Test how well the quiz-style view, which shows one suggested change at a time, works against the in-place view, where people read, edit and vote directly within the charter text.
- **A space for discussion.** A separate page where people can debate and share texts and concerns about AI and alignment.

**Also planned**

- Let people choose which articles of the charter they work on.
- A head-to-head vote when two rival wordings are close ("close call").
- Native-speaker review of the German and French translations, including the charter itself.
- Fine-tune a small copy of Apertus on the accepted changes and publish a before-and-after scorecard (settings in `kit.config.json`).
- Export the anonymised results as a public dataset (for example on Hugging Face) for social scientists and computer scientists.

## Project history

The project grew in steps:

1. Build a platform prototype (visualisation and backend), collect first charter edits from family and friends, and research opinion aggregation and voting methods. Backend: Supabase (Postgres, accounts, access rules, EU hosting for GDPR and Swiss data law, free plan).
2. Build the opinion-aggregation mechanism, live views and personal views.
3. Make the pipeline modular so other communities can run their own public charters (the `charter-kit` branch), offer fine-tuned small Apertus versions, and publish the data.

### Documents and deadlines

- 6 November: [1-pager](https://docs.google.com/document/d/1uiNv3wiHFuFnpSBEH5XlCaNscwk9bIWvY1uUpk8HSD8/edit?usp=sharing)
- 23 November: [Half-page progress note](https://docs.google.com/document/d/1eZqBLXRaK0G6BPYF9t8VtyKy-xgoJ3hmOeAgIPPXdVg/edit?tab=t.0)
- 26 November: Draft version
- 30 November: Final version
- 3 December: 10–12 minute in-class presentation

## Licence

The code is released under the [MIT License](LICENSE). The Apertus Charter text in `charter-text.js` is by the Swiss AI Initiative; the German and French translations are ours.
