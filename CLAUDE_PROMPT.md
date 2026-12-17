# Claude prompt — apni details auto-fill karo

1. [claude.ai](https://claude.ai) kholo (free account chalega).
2. `data/profile.ts` file ka poora content copy karo.
3. Neeche wala prompt paste karo, `[ ]` wali jagah apni cheezein daalo, aur apna resume (PDF ya text) attach karo.

---

```
You are helping me fill my portfolio website.

Below is a TypeScript file called data/profile.ts. Rewrite ONLY the `profile` object
using the details from my attached resume. Rules:

- Keep the exact same TypeScript structure, types and field names. Do not add or remove fields.
- Write in clear, simple English. Keep the tagline under 15 words.
- `about`: 2 short paragraphs, first person, no buzzwords.
- `projects`: pick my best 3–6 projects. Each description max 2 lines, mention one concrete result if the resume has one.
- `experience`: newest first, max 3 points per role, start each point with an action verb.
- `initials`: first letters of my first and last name.
- `siteUrl`: use https://[my-name].vercel.app unless I give a different domain.
- Do NOT invent facts, numbers, links or companies. If something is missing, leave the sample value and tell me at the end which fields I must fill myself.
- Return the complete file in one code block so I can paste it directly.

My extra details:
- GitHub: [your GitHub URL]
- LinkedIn: [your LinkedIn URL]
- Email to show on the site: [your email]
- City / country: [your location]

Here is the current file:
[PASTE data/profile.ts HERE]
```

---

4. Claude ka diya hua code `data/profile.ts` me replace karke save karo.
5. GitHub pe commit karo. Vercel apne aap 1 minute me naya version live kar dega.

> ⚠️ Claude ke diye hue facts ek baar khud padh lena. Galat company ya fake number portfolio me nahi hona chahiye.
