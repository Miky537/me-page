# Návod: GIF a nasazení

Příkazy spouštěj ve složce projektu (`Documents\portfolio`). Node.js byl nainstalovaný až teď, takže na první spuštění otevři **nový** terminál.

## 1. Doplnění GIFu s ukázkou chatbota

1. Ulož záznam do `public/demo/`, třeba jako `public/demo/utb-assistant.gif`. Složku `demo` vytvoř.
   - MP4 nebo WebM je mnohem menší než GIF a stránka ho umí přehrát. Převod: `ffmpeg -i utb-assistant.gif -movflags +faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" utb-assistant.mp4`
2. V `src/content.ts` uprav objekt `demo`:
   ```ts
   export const demo: DemoMedia = {
     src: '/demo/utb-assistant.gif', // nebo .mp4 / .webm
     kind: 'live',                   // 'mock', pokud jde o demo režim frontendu (MockChatApi)
     width: 1280,                    // skutečné rozměry souboru
     height: 800,
     alt: 'Screen recording of UTB Assistant answering a question in Czech, with links to its sources.',
   }
   ```
   - `kind: 'live'` zobrazí pod záznamem „Recorded on the deployed system (GCP VM, NVIDIA L4).“
   - `kind: 'mock'` zobrazí „UI demo with prepared answers. This is not the live system.“ Použij ho vždycky, když je záznam z demo režimu s připravenými odpověďmi.
   - `alt` přepiš tak, aby popisoval, co je na záznamu doopravdy vidět.
3. Zkontroluj výsledek: `npm run dev` a otevři http://localhost:5173. Záznam se ukáže na úvodní stránce (Work) i na stránce UTB Assistant.

## Kde upravit texty

Všechny texty, čísla i položky tickeru jsou v `src/content.ts`. Komponenty texty neobsahují, takže stačí upravit tenhle soubor a znovu spustit `npm run build`.

## 2. Nasazení na Vercel (doporučené)

Proč Vercel: zdarma (tarif Hobby je pro osobní nekomerční weby, kam portfolio patří), čistá adresa `nazev.vercel.app`, Vite rozpozná sám, nastavení je ve `vercel.json`. GitHub Pages by měl v adrese tvoje uživatelské jméno, které vede na profil s repem diplomky. Cloudflare u nových projektů tlačí Workers, kde bezplatná adresa obsahuje i subdoménu účtu.

### Varianta A: z příkazové řádky, bez GitHubu

```powershell
npm run deploy
```

Napoprvé se Vercel CLI zeptá na přihlášení (otevře prohlížeč) a na nastavení projektu:
- *Set up and deploy?* → **Y**
- *Link to existing project?* → **N**
- *Project name* → třeba `michal-kopcil` (adresa pak bude `michal-kopcil.vercel.app`, pokud je volná)
- ostatní potvrď Enterem; build příkaz a výstupní složku si vezme z `vercel.json`

Každé další `npm run deploy` nasadí novou verzi.

### Varianta B: přes GitHub (automatické nasazení po každém pushi)

1. Vytvoř nový repozitář (klidně soukromý) a pushni do něj projekt.
2. Na vercel.com → **Add New… → Project** → importuj repozitář → **Deploy**.
3. Každý push do `main` se nasadí sám, pull requesty dostanou náhledovou adresu.

### Po nasazení

- Adresu vlož do políčka „Website“ v přihláškách a do `README.md`.
- Vlastní doménu přidáš ve Vercelu: **Project → Settings → Domains**.
- Když zapneš Vercel Analytics nebo přidáš cizí skript, uprav `Content-Security-Policy` ve `vercel.json`, jinak ho prohlížeč zablokuje.
