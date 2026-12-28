# samenrijden-site

Openbare webpagina's van de app Samenrijden, online via GitHub Pages:

- Webversie van de app: https://www.samenrijden.eu/app/ (gebouwd uit Spelvoud/carpool met `npm run web:export`; zie docs/website.md daar)

- Handleiding: https://www.samenrijden.eu/handleiding/
- Privacyverklaring: https://www.samenrijden.eu/privacy/
- Account verwijderen: https://www.samenrijden.eu/account-verwijderen/
- Uitnodiging voor een club: https://www.samenrijden.eu/uitnodiging/?code=... (de link die de app deelt)

Elke wijziging op `main` wordt automatisch gepubliceerd (workflow `Website`).

## Google Play-knop aanzetten

De officiële badge "Ontdek het op Google Play" staat al klaar op de homepage en in de handleiding, maar is verborgen.
Zet in `winkels.js` `googlePlay: false` op `true` (kan op GitHub met het potloodje) en commit op `main`.
Voor iOS later: vul in `winkels.js` bij `appStore` de App Store-link in.
