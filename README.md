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
- Il servizio "E-commerce" non è tra i valori ammessi dal CRM: si invia `service: ""` e la provenienza
  è scritta in testa al messaggio (`[Richiesta da ecommerce.core829.net · Servizio: E-commerce]`).
- `website` sul sito principale è il campo anti-bot: va sempre inviato vuoto (il sito del cliente va nel messaggio).
- Variabili d'ambiente: vedi `.env.example`. La preview statica non include la route: lì il modulo mostra l'errore con l'email di riserva.

## Da completare prima del lancio

- Fare un invio di prova reale dal dominio di produzione e verificare che arrivi nel CRM (vedi sotto).
- Validare i testi commerciali (es. "ti rispondiamo entro un giorno lavorativo").
- Immagine Open Graph per la condivisione social.
- Facoltativi dal sito principale: selettore lingua, widget Trustpilot, banner cookie (se si aggiungono strumenti di tracciamento).
