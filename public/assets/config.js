/* ============================================================
   ALL LINKS AND SETTINGS FOR THE WHOLE SITE. Edit only this file.
   Leave a value as "" while you do not have it yet: the site then
   shows "coming soon" instead of a dead link.
   ============================================================ */
window.WTL = {
  // Turn to true on the day testers can really install the game.
  betaOpen: false,

  // Turn to true to accept beta sign-ups. Needs the D1 database and supportEmail first.
  signupOpen: false,

  // "dark" = midnight and gold, "light" = the sunny island look.
  look: "light",

  discord: "",         // https://discord.gg/...
  googleGroup: "",     // https://groups.google.com/g/...
  playOptIn: "",       // https://play.google.com/apps/testing/<package name>
  playStore: "",       // https://play.google.com/store/apps/details?id=<package name>
  trailer: "",         // YouTube video id only, for example "dQw4w9WgXcQ"
  studioUrl: "",       // The studio home page, once there is one

  // Fill in only after the mailbox exists and is yours: deletion requests go there.
  // Must be set before the beta opens. Google Play needs a working contact.
  supportEmail: ""
};

document.documentElement.dataset.look = WTL.look;
