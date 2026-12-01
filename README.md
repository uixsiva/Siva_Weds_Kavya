# Wedding Invitation - Promenade Placards Web Application

An interactive, animated digital wedding invitation featuring animated placards, couple expressions cross-fade, rickshaw send-off animation, celebratory route stops, photo story postcards, moments gallery, venue details, and RSVP integration.

---

## 📁 Directory Structure (கோப்பு கட்டமைப்பு)

```
wedding-invitation/
│
├── index.html                   # முதன்மை HTML பக்கம் (Main entry point)
├── package.json                 # Project configuration & scripts
├── server.js                    # Local development web server (Node.js)
├── README.md                    # Project documentation
│
└── assets/
    ├── audio/                   # பின்னணி இசை (Background audio)
    │   └── uyirey-violin-bgm.mp3
    │
    ├── css/                     # ஸ்டைல் கோப்புகள் (Stylesheets)
    │   ├── blocks.css           # UI components stylesheet
    │   └── style.css            # Promenade theme & animations stylesheet
    │
    ├── data/                    # தரவுக் கோப்பு (Invitation JSON data)
    │   └── invite-data.json     # மணமக்கள் பெயர், நிகழ்வுகள், படங்கள், RSVP தரவுகள்
    │
    ├── fonts/                   # இணைய எழுத்துருக்கள் (Web fonts - WOFF2)
    │   ├── caveat-latin-600-normal.woff2
    │   ├── caveat-latin-700-normal.woff2
    │   ├── fredoka-latin-400-normal.woff2
    │   ├── fredoka-latin-600-normal.woff2
    │   └── sacramento-latin-400-normal.woff2
    │
    ├── images/                  # அனிமேஷன் மற்றும் புகைப்படங்கள் (Images & illustrations)
    │   ├── auto.webp            # Auto-rickshaw illustration
    │   ├── body-b.webp          # Groom body
    │   ├── body-g.webp          # Bride body
    │   ├── face-b0.webp..b3     # Groom animated facial expressions
    │   ├── face-g0.webp..g3     # Bride animated facial expressions
    │   ├── g_kulfi.webp         # Story postcard 1
    │   ├── g_rain.webp          # Story postcard 2
    │   ├── g_ring.webp          # Story postcard 3
    │   └── promenade.webp       # Seaside street background
    │
    └── js/                      # ஜாவாஸ்கிரிப்ட் கோப்புகள் (Scripts)
        ├── photo-url.js         # Image path resolver
        ├── kit.js               # Invitation runtime engine & helpers
        ├── blocks.js            # UI components (RSVP, Countdown, Route, Cards)
        └── app.js               # Main placard interaction & page controller
```

---

## 🚀 How to Run (இயக்குவது எப்படி)

### வழிமுறை 1:
Terminal அல்லது PowerShell-ல் இந்த கட்டளையை இயக்கவும்:
```bash
node server.js
```
அல்லது
```bash
npm start
```

### Browser-ல் பார்க்க:
பிரவுசரில் பின்வரும் முகவரியைத் திறக்கவும்:
👉 **[http://127.0.0.1:3000/](http://127.0.0.1:3000/)**

---

## ✏️ How to Customize (மணமக்கள் விவரங்களை மாற்றுவது எப்படி)
`assets/data/invite-data.json` கோப்பில் நீங்கள் எளிதாக:
- மணமக்கள் பெயர்கள் (`couple.partner1`, `couple.partner2`)
- திருமண நிகழ்வுகள் & நேரம் (`events`: Haldi, Sangeet, Wedding, Reception)
- கதை மற்றும் புகைப்படங்கள் (`story`, `photos.gallery`)
- RSVP தொலைபேசி எண்கள் (`rsvp.whatsapp`, `rsvp.phone`)
ஆகியவற்றை மாற்றிக்கொள்ளலாம்.
