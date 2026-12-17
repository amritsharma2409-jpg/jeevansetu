# JeevanSetu: Emergency Medical Network

Road accident emergency site: SOS dialer, live ambulance tracking, hospital pre-alert, helmet QR medical ID, first-aid chatbot, blood donors, Good Samaritan law, login/sign up aur admin portal.

## Files
| File | Kaam |
|---|---|
| `index.html` | Poori user site (home, hospitals + live map, first aid, QR, legal, login/sign up, driver page `#driver`) |
| `admin.html` | Admin portal (users, QR details, donors, pre-alerts, ambulances manage) |
| `firebase-config.js` | Firebase keys + admin email |
| `firestore.rules` | Database security rules |
| `assets/` | Logo, icon, handbook PDF |

## 1. Kaunsi API key chahiye?
- **QR generation:** koi key nahi. Browser mein `qrcode-generator` library QR banati hai.
- **Map / ambulance tracking:** koi key nahi. Leaflet + OpenStreetMap use hota hai. (Bahut zyada traffic par OSM tile policy dekho ya Mapbox/MapTiler lagao.)
- **Chatbot:** koi key nahi. Built-in first-aid chatbot hai (bleeding, behosh, fracture, burns, CPR, spine, kya na karein, legal). Yeh rule-based hai, asli AI nahi.
- **Firebase config (login + database):** yeh "key" Firebase Console se milti hai (neeche Step 3). Yeh public hoti hai, secret nahi.
- **Sirf agar asli AI chatbot chahiye:** Claude API key https://console.anthropic.com se banti hai (paid usage). Key **kabhi** `index.html` ya GitHub mein mat daalo. Ek chhota server/Cloud Function banao jo key chhupa ke Anthropic ko call kare, phir uska URL `AIDX_CHAT_URL` mein daalo. Optional hai.

## 2. Local par chalao
1. Zip ko naye folder mein extract karo. `index.html` seedha dikhna chahiye.
2. VS Code mein **Open Folder** se woh folder kholo, `index.html` par **Open with Live Server**.
   (`file://` par login aur GPS nahi chalte, localhost chahiye.)

## 3. Firebase setup
1. https://console.firebase.google.com par **Add project** (free plan).
2. **Authentication > Get started > Sign-in method:** **Google** aur **Email/Password** dono **Enable** karo.
3. **Firestore Database > Create database** (production mode, `asia-south1`).
4. **Project settings > Your apps > Web `</>`** register karo. Jo config mile, `firebase-config.js` mein paste karo.
5. **Firestore > Rules:** `firestore.rules` ka content paste karke **Publish**.
6. **Authentication > Settings > Authorized domains:** yahan woh domain add karo jahan site chalegi (GitHub Pages ho toh `<username>.github.io`). `localhost` aur `*.web.app` pehle se hote hain.

## 4. Admin login setup (amritsharma2409@gmail.com)
1. Firebase Console > **Authentication > Users > Add user**: email `amritsharma2409@gmail.com`, password apna.
   **Password code ya GitHub mein kabhi mat likho.** Woh sirf Firebase ke paas rehta hai.
2. `firebase-config.js` ke `ADMIN_EMAILS` aur `firestore.rules` ke `isAdmin()` mein yahi email pehle se hai. Badalna ho toh dono jagah badlo.
3. Site kholo ke baad `admin.html` par jao (ya footer mein **Admin portal**). Email + password se login karo (ya Google se, usi Gmail se).
4. Admin portal mein dikhta hai: kisne login kiya (naam, email, visits), unhone QR form mein kaun si details di, donors, pre-alerts, aur **Ambulances** manage karna.

**Security:** `222222` jaisa password bahut kamzor hai. Site public hogi aur admin email repo mein dikhega, isliye koi bhi guess kar sakta hai, aur is password se kisi ki bhi medical details dikh jaayengi. Kam se kam 12 characters ka alag password rakho, ya admin ke liye sirf Google login use karo (2-step verification on karke).
Admin account **pehle** Console mein banao, taaki koi aur us email se sign up na kar sake. Normal sign up form mein admin email block hai.

## 5. Ambulance tracking kaise chalegi
1. Admin portal > **Ambulances > Add ambulance** (vehicle no., driver name, driver ka login email, phone, hospital).
2. Driver apne phone par `https://<your-site>/#driver` kholta hai, usi email se **Sign up / Login** karta hai (Google bhi chalega).
3. **Start sharing live location** dabata hai (phone mein location permission allow). Driver ka page khula aur screen on rehna chahiye.
4. Users **Hospitals** page par live map dekhte hain: ambulance markers, nearest ambulance, ETA (andaaza, ~30 km/h maan kar), aur Call driver.
5. 2 minute se purani location wali ambulance map se hat jaati hai.

## 6. GitHub par daalna
```
cd jeevansetu            # project folder
git init
git add .
git commit -m "JeevanSetu first version"
git branch -M main
git remote add origin https://github.com/<username>/jeevansetu.git
git push -u origin main
```
(Pehle github.com par khaali repo `jeevansetu` banao, README/gitignore add mat karna.)
- `firebase-config.js` ki values aur admin email public hoti hain, GitHub par theek hain. **Kabhi mat daalo:** admin password, Claude/Anthropic API key, `.env` files.
- **GitHub Pages par hosting:** repo > Settings > Pages > Deploy from branch `main` / root. Link `https://<username>.github.io/jeevansetu/` banega. Is domain ko Firebase **Authorized domains** mein add karna mat bhoolna.

## 7. Firebase Hosting par deploy (alternative)
```
npm i -g firebase-tools
firebase login
firebase init hosting   # existing project, public dir: .  , SPA: No, overwrite index.html: No
firebase deploy
```
Link: `https://<project-id>.web.app`

## Login ke peeche kya hai
- **Login/Sign up (email+password ya Google):** Helmet QR banana, My QR profiles, blood donor register/search, driver page.
- **Bina login:** emergency dialer, first aid + chatbot, legal info, hospitals + live map, QR scan page, pre-alert.

## Demo data
Hospitals, beds aur donors ke sample entries demo hain. Ambulances tab real dikhti hain jab admin add kare aur driver location share kare.
