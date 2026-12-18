# DADA Art Gallery — Supabase + Render Free

Ky version përdor **Supabase PostgreSQL** për të dhënat dhe **Supabase Storage** për fotografitë/videot. Render hoston vetëm aplikacionin Node.js. Nuk kërkohet Render Disk dhe nuk përdoret GitHub për ruajtje.

## Çfarë ruhet në databazë
- Veprat artistike dhe kategoritë
- Produktet dhe ekspozitat
- Porositë dhe mesazhet e kontaktit
- Vizitat/statistikat dhe cilësimet e galerisë
- Banner-at

Fotografitë dhe videot ngarkohen në bucket-in `dada-gallery` në Supabase Storage. API i faqes vazhdon t'i shërbejë përmes adresave `/uploads/...`, kështu që frontend-i dhe paneli administrativ nuk kanë nevojë për ndryshime.

## 1. Krijo projektin në Supabase
1. Hape https://supabase.com dhe krijo një projekt të ri.
2. Prit derisa databaza të përfundojë inicializimin.
3. Hape **Project Settings → API** (ose **Data API**) dhe kopjo:
   - Project URL
   - `service_role` secret key (jo `anon` key).
4. Mbaje `service_role` vetëm në Render Environment. Mos e vendos në HTML, JavaScript të frontend-it ose GitHub.

## 2. Krijo tabelën
1. Në Supabase hape **SQL Editor → New query**.
2. Hape skedarin `supabase-schema.sql` nga ky projekt.
3. Kopjo SQL-in, ekzekutoje dhe sigurohu që tabela `dada_gallery_state` u krijua.

## 3. Ngarko projektin në GitHub
Ngarko përmbajtjen e këtij folderi në repository të projektit DADA. Skedari `.env` nuk përfshihet që të mos publikohen kredencialet.

## 4. Konfiguro Render
Në Render → Web Service → **Environment**, shto:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `ADMIN_EMAIL` | Email-i yt i administratorit |
| `ADMIN_PASSWORD` | Fjalëkalim i fortë, personal |
| `SESSION_SECRET` | Një string i gjatë dhe unik |
| `SUPABASE_URL` | Project URL nga Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role secret nga Supabase |
| `SUPABASE_BUCKET` | `dada-gallery` |

Pastaj bëj **Manual Deploy → Deploy latest commit**. Nuk nevojiten `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_TOKEN`, `DATA_DIR` ose `UPLOAD_DIR`.

## 5. Importimi fillestar
Në nisjen e parë, nëse tabela nuk ka ende rresht me `id=1`, aplikacioni:
- importon automatikisht përmbajtjen nga `data/db.json`;
- ngarkon fotografitë/videot fillestare nga folderi `uploads/` në Supabase Storage;
- krijon gjendjen fillestare në databazë.

Mos e fshi `data/db.json` ose folderin `uploads/` para deploy-it të parë. Nëse tabela ka tashmë të dhëna, aplikacioni i përdor ato dhe nuk i mbishkruan me seed lokal.

## 6. Kontrolli
- Faqja: URL-ja e Render
- Admin: URL-ja e Render + `/admin`
- Health check: URL-ja e Render + `/api/health`

Bëj një provë duke shtuar një vepër nga Admin, rifresko faqen dhe kontrollo që vepra mbetet. Pastaj provo një restart/redeploy dhe kontrollo përsëri.

## Shënime
- Supabase Storage bucket krijohet automatikisht nga backend-i në nisje.
- Supabase `service_role` key është sekret me privilegje të larta; ruaje vetëm në Render Environment.
- Plani falas i Supabase ka limite përdorimi dhe mund të ketë kufizime/pezullim pas periudhave të pasivitetit. Kontrollo limitet aktuale në panelin Supabase.
- Ruajtja e të dhënave bëhet si një dokument JSONB i vetëm në PostgreSQL. Kjo ruan përputhshmërinë me API-n ekzistuese të Admin Panel pa e rishkruar gjithë aplikacionin.
- Ky projekt nuk e ruan databazën në diskun e përkohshëm të Render në production.
