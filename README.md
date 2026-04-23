Professional portfolio - Next.js

How to run locally

1. Install dependencies:

```bash
npm install
```

2. Run dev server:

```bash
npm run dev
```

Open http://localhost:3000

Notes
- The site uses the `Profile.pdf` found in the repository root. It's copied into `public/` so you can download it from the site.
- Content is populated from the PDF extract. Update `components/*` or `pages/index.js` to change copy.
 
 Final notes
 - A placeholder professional photo is at `public/photo.svg`. Replace it with your photo named `public/photo.svg` (same name) and the site will pick it up.
 - To change projects and experience, edit `components/Portfolio.js` and `components/Experience.js` respectively.
 - Contact form posts to `/api/contact` and logs submissions to the server console. To enable actual email delivery, integrate an email provider and update `pages/api/contact.js`.
