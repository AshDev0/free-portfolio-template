# 🚀 Free Portfolio Website Template

**10 minute mein apni portfolio website — bilkul FREE.**
Na designer ka kharcha, na hosting ka. Sirf ek file edit karo aur Vercel pe live.

Made with ❤️ by **[Dev Jugaad](https://www.youtube.com/@devjugaad)** — AI tools aur dev jugaad, Hindi mein.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAshDev0%2Ffree-portfolio-template&project-name=my-portfolio&repository-name=my-portfolio)
👀 **Live demo:** [devjugaad-portfolio.vercel.app](https://devjugaad-portfolio.vercel.app)

---

## ✨ Kya milega

- ⚡ **Next.js 16 + React 19 + TypeScript** — fast aur modern
- ✏️ **Sirf 1 file edit karni hai:** `data/profile.ts`
- 🔍 **SEO ready:** meta tags, Open Graph, sitemap, robots.txt, Person schema (Google ke liye)
- ♿ **Accessible:** keyboard navigation, skip link, high contrast (WCAG AA)
- 📱 **Mobile-first** responsive design, koi heavy library nahi
- 🔒 **Security headers** pehle se set
- 💸 **₹0 hosting** — Vercel free plan

---

## 🛠️ Sirf 3 Steps

### Step 1 — Template clone karo (1 click)

Upar wala **"Deploy with Vercel"** button dabao.
GitHub se login karo → Vercel tumhare GitHub pe is template ki copy bana dega aur turant ek live link de dega (jaise `my-portfolio.vercel.app`).

> Pehle se GitHub/Vercel account nahi hai? Dono free hain — [github.com/signup](https://github.com/signup), phir Vercel pe "Continue with GitHub".

### Step 2 — Claude ko apni details do

[`CLAUDE_PROMPT.md`](./CLAUDE_PROMPT.md) kholo, prompt copy karo, apna resume attach karo.
Claude tumhari `data/profile.ts` file poori bhar dega. Wahi code GitHub pe apni repo me `data/profile.ts` me paste karke **Commit** karo.

> Bina Claude ke bhi kar sakte ho — `data/profile.ts` khud edit karo, har field ke upar comment likha hai.

### Step 3 — Vercel pe deploy (automatic)

Commit karte hi Vercel **apne aap** naya version build karke live kar deta hai (~1 min).
Ab apna link LinkedIn, resume aur Instagram bio me lagao. 🎉

---

## 💻 Local pe chalana hai? (optional)

Node.js **20.9+** chahiye.

```bash
git clone https://github.com/<your-username>/my-portfolio.git
cd my-portfolio
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## 🎨 Customize

| Kya badalna hai | Kahan |
|---|---|
| Naam, projects, skills, links | `data/profile.ts` |
| Colors | `app/globals.css` → `:root` variables |
| Favicon | `app/icon.svg` |
| Resume PDF | `public/resume.pdf` daalo, phir `profile.ts` me `resumeUrl: "/resume.pdf"` |
| Apna domain | Vercel → Project → Settings → Domains, phir `siteUrl` update karo |

## ❓ Problem aa rahi hai?

- **Build fail:** Vercel → Deployments → failed deployment → logs dekho. 99% case me `profile.ts` me koi comma ya quote chhoot gaya hota hai.
- **Purani website dikh rahi hai:** browser me hard refresh (`Ctrl+Shift+R`).

---

📄 License: MIT — free for personal and commercial use.
⭐ Kaam aaya? Repo ko star karo aur **[@devjugaad](https://www.youtube.com/@devjugaad)** subscribe karo!
