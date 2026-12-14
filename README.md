# Villa Elisa Events

Web Communication exam project (MA COM, Università degli Studi di Milano, prof. Alessandro Provetti, A.Y. 2026/27) by Camilla Giorgiano.

## The idea

Villa Elisa is a historic 19th-century villa in Tremezzo, on Lake Como, that has belonged to my family for generations. After many years as our family home, we want to see it come alive again: from spring 2027 it will open its doors to private events.

The website is the first "front door" of the villa before it opens. It is written for people who are planning an important day, such as a wedding, a christening, a birthday or a graduation, and who want something more personal than a hotel or a big event hall. Visitors can discover the rooms and the garden, read about the family who will welcome them, get ideas for their stay on the lake and, when they are ready, send a request for their own event.

The project started from a hand-drawn sketch of the landing page; every section of the sketch became a commit, so the history of the repository tells how the site was built.

## View the site

- **Live site:** https://camillagiorgiano.github.io/villaelisaevents/
- **Presentation:** https://camillagiorgiano.github.io/villaelisaevents/presentation/presentation.html
- **Clone the repository:**

  ```
  git clone https://github.com/camillagiorgiano/villaelisaevents.git
  ```

  Then open `index.html` in a browser (for example with the Live Server extension of VS Code).

## Pages and sections

**`index.html` – landing page**
- **Hero:** photo of the villa and blue block with title, subtitle, "Opening spring 2027" and a welcome message
- **The Villa:** a short introduction to the villa and the family
- **The Spaces:** a photo carousel of the spaces with arrows
- **Our Events:** six cards (weddings, baptisms, 18th and 50th birthdays, graduations, wine tastings) with icon, text and number of guests
- **A Family Business:** photo and text about the family that runs the villa
- **Contact Us:** request form and Google Maps
- **Footer:** logo, contacts and links to the sections

**`lake-como.html` – Lake Como Guide:** six places to visit near the villa and the Greenway del Lago di Como walking trail

**`first-events.html` – Our First Events:** the first small events held at the villa

**`faq.html` – FAQ:** frequently asked questions and How to reach us (by car, train and bus, boat, from the airports)

## Design

| Color | Code | Where it is used |
|---|---|---|
| Ivory (`--primary`) | `#FAF7F2` | background of the pages, text on blue |
| Blue (`--secondary`) | `#1D3F66` | text, hero block, Our Events, footer |
| Gold (`--tertiary`) | `#B88C5A` | buttons, borders, decorative lines, small titles |

The three colors are taken from Lake Como and the villa, and are saved as CSS variables in `:root`. 
Fonts: Georgia for titles and italic texts, Verdana for the body text and the menu.

## What I used

- **HTML5** with semantic tags (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- **One external CSS file** (`mystyle.css`) with a three-color scheme in CSS variables
- Web-safe fonts: Georgia for titles, Verdana for text
- **Flexbox** (navbar, carousel, about, contact, footer, zig-zag rows) and **CSS Grid** (event cards, guide cards, FAQ boxes)
- **Responsive design** with a media query for screens up to 800px
- **JavaScript** (`script.js`): photo carousel, contact form with a confirmation message, cookie that welcomes returning visitors
- Google Maps embedded with an `iframe`, external links with `target="_blank"` and `rel="noopener"`
- **Git and GitHub** for version control, **GitHub Pages** for publishing
- **Quarto / Reveal.js** for the presentation (`presentation/presentation.qmd` and `presentation.html`)
- **VS Code** as editor
- Validated with the **W3C Markup Validation Service** and the **W3C CSS Validator**

## Repository structure

- `index.html`, `lake-como.html`, `first-events.html`, `faq.html` – the four pages of the site
- `mystyle.css` – one stylesheet for all the pages (colors, layout, responsive design)
- `script.js` – JavaScript for the carousel, the contact form and the welcome cookie
- `imgs/` – photos of the villa, logo and event icons
- `presentation/` – the exam presentation: `presentation.qmd` (source), `presentation.html` (slides), `slides.css` and the screenshots in `imgs/`
- `README.md` – this file
- `LICENSE` – MIT license

## Credits

- **Boilerplate:** Webcomm boilerplate from the course materials of prof. Alessandro Provetti ([ale66/learn-web](https://github.com/ale66/learn-web))
- **Drop-down menu:** based on the "CSS Dropdowns" example by [w3schools](https://www.w3schools.com/css/css_dropdowns.asp)
- **Cookie functions** (`setCookie`, `getCookie`, `checkCookie`): from the cookie example of the course (folder 80), based on [w3schools](https://www.w3schools.com/js/js_cookies.asp)
- **Photos of the villa, the family and the first events:** my family's own photos
- **Photos of the Lake Como Guide and the Greenway map:** found online, from the public pages of each place. 
  Official websites:
  [Villa Carlotta](https://www.villacarlotta.it/en/),
  [Villa del Balbianello – FAI](https://fondoambiente.it/villa-del-balbianello-eng),
  [Grand Hotel Tremezzo](https://www.grandhoteltremezzo.com/en/),
  [Varenna – Lecco Tourism](https://leccotourism.it/en/varenna/),
  [Greenway del Lago di Como – in-lombardia](https://www.in-lombardia.it/en/tours/greenway-lago-di-como)
- **Map:** [Google Maps](https://www.google.com/maps) embed and "Get directions" links
- **Lake Como Guide texts:** information from the official websites of each place

## Use of AI

I used Claude (Anthropic) as a helper during the project. 
Every page was committed step by step by me; the parts I learned with the help of AI are below.

- **Logo and icons:** three logo proposals (I chose the one with the roof of the villa) and the six gold icons of Our Events
- **Error correction:** help to find bugs and understand the error messages and the W3C validator
- **Carousel:** the JavaScript of the Spaces carousel on the landing page
- **Contact form:** part of the JavaScript (`preventDefault`, `reset`)
- **Cookie:** help to adapt the course example and to add `setTimeout`
- **Texts:** help to rewrite in English the text of A Family Business 
- **First draft:** a draft of the landing page based on my sketch, used as a guide to rebuild it section by section
- **Presentation:** help with the Quarto setup, the slide CSS and the two-column layout; the steps and screenshots are mine

## License

MIT, see `LICENSE`.
