# Make it yours in 6 prompts

Open the downloaded project in Cursor, Claude Code, Copilot or Windsurf (or paste AI-GUIDE.md and template.json into ChatGPT) and send these prompts one by one. Replace the parts in [square brackets] with your own details.

## 1. Rewrite the texts for your business

```text
This project is the Restaurant website template (Konoba Lanterna). Read AI-GUIDE.md first. Turn it into the website for my business: [business name], a [type of business] in [city]. Rewrite every text in src/content/template.json in a friendly, professional tone. Keep the JSON structure and all keys exactly the same.
```

## 2. Add your services, prices and contact details

```text
Update src/content/template.json with my real details. Services and prices: [paste your list]. Opening hours: [hours]. Address: [address]. Phone: [phone]. E-mail: [e-mail]. Remove anything I don't offer, keep the layout and don't change any keys.
```

## 3. Use your brand colours

```text
Change the website colours to match my brand: main colour [#hex] and second colour [#hex]. Add a new palette for this template in src/template-kit/palettes.ts (RGB channels, like the others), set ACTIVE_PALETTE in src/template-kit/ColorSwitcher.tsx to use it and make sure all text stays easy to read.
```

## 4. Put in your own photos

```text
I copied my photos into public/images/restaurant/: [list the file names and what each photo shows]. Update every image path in src/content/template.json to the best matching photo and write a short, descriptive alt text for each one.
```

## 5. Change the sections

```text
The page has these sections: Hero, About, Signature dishes, Menu, Events, Gallery, Testimonials, Reservation & map, Footer. Remove the [section name] section and add a new [section idea, e.g. gallery, team or opening hours] section in the same style as the rest of the page, with its texts in template.json. Add it to the menu too and check it looks good on phones.
```

## 6. Get ready for Google and AI search

```text
Write a meta title (max 60 characters) and description (max 155 characters) in template.json for local search: [business name] in [city]. Then check that the structured data in src/lib/structured-data.ts shows my business name, address and phone, and set NEXT_PUBLIC_SITE_URL in .env.example to [my domain].
```

## Bonus: translate the website

```text
Translate all texts in src/content/template.json into [language]. Keep names, prices and the JSON structure. Set the page language in src/app/layout.tsx and the locale in the metadata in src/app/page.tsx.
```

More tips: https://www.rickyswebtemplates.com/blog/customize-website-template-with-ai
