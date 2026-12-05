// Charter Kit settings: the one file to edit for your community (see README.md, "Setting up").

window.PC_CONFIG = {
  // Your Supabase project (Supabase → Project settings → API). Leave both empty to try the kit
  // in demo mode: answers then stay in each visitor's browser and nothing is saved.
  // The public ("anon" or "publishable") key is meant to be public. NEVER put the service_role key here.
  supabaseUrl: '',
  supabaseAnonKey: '',

  // Your space: a short id (lowercase letters, numbers, dashes) and a display name.
  // tools/make-seed.js writes both into supabase/seed.sql.
  space: 'my-community',
  spaceName: 'Our community charter',

  // Who can join: 'open' (anyone who signs in with their email) or 'invite' (invitation link only;
  // admins create links on the Organise page).
  access: 'open',

  // Languages offered on the site, first one = default. Each needs its lang/<code>.js file loaded in
  // the pages (lang/en.js must always stay loaded: it is the fallback for missing text).
  // The charter text in charter-text.js should exist in each language; missing ones fall back to English.
  languages: ['en', 'de', 'fr'],

  // Sample round: 140 made-up participants and example suggested changes on the Apertus Charter.
  // Useful to see how the site works. Switch it off once your own charter is in charter-text.js.
  // Preview either way by adding ?sample=0 or ?sample=1 to an address.
  sampleData: true,

  // Show a field for the 6-digit code from the sign-in email. Only switch this on after adding
  // {{ .Token }} to the "Magic Link" and "Confirm signup" email templates in Supabase.
  emailCode: false,

  // The vote-counting rule (bridge.js). Leave a value out to keep its default. See README.md.
  rules: {
    // minRatings: 10,   // answers needed before a change gets a result
    // pass: 0.6,        // overall score needed to be accepted (0 to 1)
    // floor: 0.4,       // no group may score below this
    // prior: 3,         // pretend yes and pretend no added to every group (caution with few answers)
    // minGroup: 5,      // answers before a group counts or is shown
    // grouping: 'lang', // profile question that sets the groups for the floor: 'lang', 'age' or 'ai'
  }
};
