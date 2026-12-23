# Mundo Gate website

`index.html` is the whole website in one file: Arabic and English text, styles, scripts and logo. Upload it with `og-image.png` to any static host.

## Launch steps

1. **Google Sheets**: open [script.new](https://script.new) with the Google account that owns the CRM sheet, replace what is there with `apps-script/Code.gs` (it finds the sheet by `SHEET_ID`, tab `Travel Leads`), and run `setup` once to give permission and check the column names. Answers with no column of their own are saved in the notes; add a column named `Email`, `Visa Type`, `Previous Schengen`, `Valid Passport`, `Travelers`, `Governorate` or `File Status` and it is used instead. Then choose **Deploy > New deployment > Web app** (*Execute as*: Me, *Who has access*: Anyone). The `/exec` URL is already in `index.html` (`sheetsWebhook` in SETTINGS). After changing the script, use **Deploy > Manage deployments > Edit > Version: New version**, which keeps the same URL.
2. **Newton ExtraBold**: put `Newton-ExtraBold.woff2` (or `.otf`) in the `fonts` folder next to `index.html`. Until then, headings use Cairo ExtraBold and Saira SemiExpanded ExtraBold, and the browser console shows a harmless 404. Check that your license covers web use.
3. **Aymoon's photo**: already inside `index.html`. To change it, replace `source/src/assets/aymoon.webp` and rebuild.
4. **Contacts**: search for `201043148481`, `314 8481` and `mundogate@gmail.com` to confirm or change them everywhere. Tap each WhatsApp button once on a phone.
5. **Domain**: the site is live on GitHub Pages at https://muhamedaymaaan16.github.io/mundo-gate-website/. If you connect your own domain, replace that address in `index.html` (canonical, `og:url`, `og:image`).
6. Have the Terms and Privacy text reviewed by a lawyer.

## Changing content later

| To change | Search `index.html` for |
|---|---|
| Arabic text | the sentence itself |
| English text | `3. ENGLISH COPY` (same `data-i18n` key as the Arabic) |
| Countries, featured country, checklist | `2. DATA` |
| Lead rules (35 and 90 days), catalogs | `1. SETTINGS` |
| Spain residency section | `RESIDENCY` |

**Lead rules, in order:** `Urgent` under 35 days. `Needs Preparation` with no valid passport, or no previous Schengen and 35 to 90 days left. `Ready` otherwise.

**Review every year:** Spain's income requirement follows its minimum wage. Search for `2,442` (Arabic and English) when the new figure is published.

**Service:** the form asks which service is needed (full file, full file + appointment, appointment only, file review, consultation). It is saved at the start of the notes as `Service: ...`, and the sheet column `Service Needed` reads it with a formula.

**Form values:** `visa_type` is `tourist`, `business` or `digital_nomad_spain`. WhatsApp numbers can be Egyptian, or international with a country code. 

**Watercolor catalogs:** add a link to `catalogs` in SETTINGS, such as `{ "Spain": "catalogs/spain.pdf" }`, and that country's card shows a catalog button.

**Links:** `?lang=en` opens English. `#terms` and `#privacy` open the policies.

## Editing the source (optional, for developers)

`source/` holds the same site split into HTML, CSS and JS. Run `npm install` and `npm run build` there to regenerate `dist/index.html`. You need this only to use new Tailwind classes. If you edit `index.html` by hand, a later build will not include those edits.
