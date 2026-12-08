# beam.do

Public site for Beam Hyperbarics. Static files only, served free by GitHub Pages at beamhyperbarics.com (CNAME file). beam.do can point here later once its DNS is editable.

- `index.html` Home
- `join/` Membership (QR code destination: beam.do/join)
- `assets/` shared CSS, JS and images

Forms post to FormSubmit (formsubmit.co) for hello@beam.do. The first submission sends an activation email to hello@beam.do; confirm it once, then swap the endpoint for the hashed alias FormSubmit provides.

The opening offer hides itself automatically after Saturday, December 5, 2026 (Austin time) via `data-expires`.

Private pages (noindex, not linked anywhere): /founding/, /founding-brittney/, /mihaly/ (private HBOT and autoimmunity research brief for Justin Mihaly), /join-v1/ (archived Membership page), /wellness-intake/ (Beam @ Kollective wellness session intake and waiver) and /intake/ (full medical intake, waiver and consent under Beam Hyperbarics PLLC, with physician order and prescription upload). Both submit to the "Beam @ Kollective Intake" Apps Script in sam@beam.do, which keeps a separate Sheet and Drive folder per form, saves a signed PDF, and emails sam@beam.do and hello@beam.do (old /founding-vision/ links forward to /founding/).
/founding-brittney/ is generated from the same template as /founding/ with only Brittney's contact details swapped in, so edits always apply to both.
