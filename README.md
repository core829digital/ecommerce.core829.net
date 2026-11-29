# CORE829 E-commerce: landing page

Landing page del servizio e-commerce di CORE829 SRL, destinata a `ecommerce.core829.net`.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP + ScrollTrigger · Framer Motion · Lenis

## Comandi

```bash
npm install
npm run dev        # sviluppo su http://localhost:3000
npm run build      # build di produzione
npm start          # avvia la build
PREVIEW_EXPORT=1 npm run build   # export statico in out/ (percorsi relativi)
```

## Deploy su Vercel

Configurazione già nel repository:

- `vercel.json`: framework Next.js, installazione con `npm ci`, funzioni nella regione `iad1`
  (la stessa di core829.net, così l'inoltro al CRM fa il percorso più breve), timeout 15 s per
  `/api/contact`, cache di un anno per i file del logo in `/brand`.
- `next.config.ts`: intestazioni di sicurezza (CSP, HSTS, X-Frame-Options, Referrer-Policy,
  Permissions-Policy) allineate a core829.net.
- `package.json`: Node.js 22.x (`engines`).

Passi:

1. Vercel → **Add New… → Project** → importare `core829digital/ecommerce.core829.net`.
   Lasciare le impostazioni proposte (vengono lette da `vercel.json`) e premere **Deploy**.
2. Variabili d'ambiente: **nessuna obbligatoria**. Il modulo usa già `https://core829.net/api/contact`.
   `CRM_CONTACT_URL` e `CRM_API_KEY` servono solo per cambiare destinazione (vedi `.env.example`).
3. Progetto → **Settings → Domains** → aggiungere `ecommerce.core829.net`.
4. Nel DNS di core829.net creare il record indicato da Vercel, di norma:
   `CNAME  ecommerce  →  cname.vercel-dns.com`
   (se il dominio core829.net è già gestito dai nameserver Vercel, il record viene creato da solo).
5. A dominio attivo: un invio di prova dal modulo e controllo dell'arrivo nel CRM.

Ogni push su `main` pubblica in produzione; ogni altro ramo o pull request riceve un link di anteprima.

## Struttura

- `lib/content.ts`: **tutti i testi** della pagina (modifica qui il copy).
- `lib/scene.ts`: stato condiviso tra scroll e scena 3D.
- `components/three/ParticleCore.tsx`: scena a particelle che si trasforma lungo il viaggio:
  sfera (Conoscere) → vetrina (Organizzare) → borsa (Realizzare) → nodo (Espandere).
- `components/Experience.tsx`: smooth scroll, puntatore e regia della scena per sezione (`data-scene`).
- `components/sections/*`: le sezioni in ordine di pagina.

## Brand

Allineato a core829.net: palette (Ink #141416, Paper #F8F8F8, Racing Red #FF2743), font Inter + JetBrains Mono,
logo ufficiale (`components/ui/Logo.tsx`, file in `public/brand/`), header e footer con la stessa struttura del sito principale.

## Modulo contatti → CRM

Il modulo invia a `POST /api/contact` (`app/api/contact/route.ts`). La route valida i dati, scarta i bot
(campo trappola), limita gli invii ripetuti e inoltra **da server a server** a `CRM_CONTACT_URL`
(default `https://core829.net/api/contact`, la stessa pipeline del modulo /contatti del sito principale),
nello stesso formato JSON: `name, email, company, service, budget, message, consent, website`.

- L'inoltro avviene lato server perché `core829.net/api/contact` non invia intestazioni CORS:
  una chiamata diretta dal browser verrebbe bloccata.
- Il servizio viene inviato come `service: "E-commerce"` (il portale accetta testo libero): è lo stesso
  valore dell'opzione "E-commerce" del modulo di core829.net, così nel CRM le richieste si filtrano insieme.
  La provenienza resta anche in testa al messaggio (`[Richiesta da ecommerce.core829.net · …]`).
- `website` sul sito principale è il campo anti-bot: va sempre inviato vuoto (il sito del cliente va nel messaggio).
- Variabili d'ambiente: vedi `.env.example`. La preview statica non include la route: lì il modulo mostra l'errore con l'email di riserva.

## Da completare prima del lancio

- Fare un invio di prova reale dal dominio di produzione e verificare che arrivi nel CRM (vedi sotto).
- Validare i testi commerciali (es. "ti rispondiamo entro un giorno lavorativo").
- Garanzia "Soddisfatti o continuiamo gratis": scrivere nel preventivo che le correzioni gratuite
  riguardano quanto concordato (non le richieste nuove) e prevedere l'approvazione a ogni passaggio
  (bozza → design → negozio finito). Definire anche cosa include la bozza gratuita.
- WhatsApp: numero in `lib/content.ts` (`site.whatsapp`), oggi +39 348 512 9616.
- Immagine Open Graph per la condivisione social.
- Facoltativi dal sito principale: selettore lingua, widget Trustpilot, banner cookie (se si aggiungono strumenti di tracciamento).
