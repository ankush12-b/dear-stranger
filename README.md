# Dear Stranger: words we never said

[![Live site](https://img.shields.io/badge/live-letter--vitalisfoundation.netlify.app-5b8def)](http://letter-vitalisfoundation.netlify.app)
![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

An anonymous letter-writing website made for the **Mental Health Wing of [Vitalis Foundation](https://www.instagram.com/vitalisfoundation)**, a youth-led public health initiative in Delhi NCR.

Visitors write the thing they never got to say to someone (a person, a place, a past self) and send it off. Signing a name and leaving an email are both optional, and the Foundation's team reads every letter.

**Live site:** http://letter-vitalisfoundation.netlify.app

| Home | Write a letter |
|---|---|
| ![Dear Stranger home page](assets/screenshot-home.png) | ![The letter-writing form](assets/screenshot-write.png) |

## My role

The Mental Health Wing needed a website to collect letters. I built the site, deployed it on Netlify, and set up Web3Forms so that each submitted letter is emailed to the Vitalis Foundation team.

<!-- IMPACT PLACEHOLDER: add the real number of letters received, with a date, once confirmed with Vitalis Foundation. Do not estimate. -->

## Features

- **Letter form**: a "Dear …" recipient, the letter itself (up to 5,000 characters, with a live counter), an optional sign-off name and an optional email.
- **"Stuck? Give me a first line"**: fills an empty letter box with a random prompt, such as "I've been meaning to tell you...".
- **Paper colours**: cream, pink, mint and sunshine. The chosen colour is sent with the letter.
- **Paper planes**: tapping the sky in the home section launches an animated paper plane.
- **Send animation**: the letter folds away and a thank-you note appears, with a "Write another" button.
- **Accessibility**: semantic sections, labelled controls, `aria-pressed` on the colour swatches, visible focus outlines, and no animations for users who set `prefers-reduced-motion`.
- **Responsive layout**, with a mobile breakpoint at 600px.

## Privacy by design

- **No account and no sign-in.** The only required fields are the letter and the consent checkbox.
- **The consent checkbox** states that the team will read the letter and may use it, without the writer's name, to motivate others.
- **A hidden honeypot field** filters out spam bots.
- **No letters are stored in this repo.** They go straight to the Foundation's email (Web3Forms) and to Netlify Forms.
- **The Web3Forms access key is not committed.** It lives in a git-ignored `js/config.js`.

## Stack

- Plain **HTML, CSS and JavaScript**: no framework, no build step, no dependencies.
- **Google Fonts**: Fraunces, Caveat and Nunito.
- **Netlify** for hosting, plus **Netlify Forms** (`data-netlify="true"` with a honeypot).
- **[Web3Forms](https://web3forms.com)** to email each letter to the team.

```
index.html             page markup
css/style.css          styles
js/main.js             paper planes, colour picker, first-line prompts, counter, form submit
js/config.example.js   template for js/config.js (Web3Forms key)
assets/                logo and screenshots
```

## How the form works

On submit, `js/main.js` stops the page from reloading and sends the letter two ways at once:

1. **Web3Forms**: a JSON `POST` to `https://api.web3forms.com/submit` with a subject line and the message formatted as `Dear <recipient>, <letter> Signed: <name> Paper colour: <colour>`. The email goes along only if the writer gave one. This send is skipped while the key still starts with `PASTE`.
2. **Netlify Forms**: a URL-encoded `POST` to `/`, which Netlify records under the form name `letters`.

If either request succeeds, the letter is treated as sent. If both fail, an error appears and the letter stays in the box, so nothing is lost.

## Run it locally

```bash
git clone https://github.com/ankush12-b/dear-stranger.git
cd dear-stranger
cp js/config.example.js js/config.js   # optional: add your own Web3Forms key
python3 -m http.server 8000
# open http://localhost:8000
```

- Without `js/config.js`, the browser logs a 404 for that file. The page still works, and only the Netlify Forms submission is attempted.
- Netlify Forms only works on Netlify, so a local submit without a Web3Forms key shows the "That didn't send" error. That is expected.
- **A real key sends real email.** Test with your own Web3Forms key, never the Foundation's.

## Deploying

This is a static site, so publish the folder as is (for example, by dragging it into Netlify). To send letters by email, add `js/config.js` with a Web3Forms key to the deployed files. It isn't in this repo, so a deploy straight from Git sends letters to Netlify Forms only.

## Contact

Vitalis Foundation: foundationvitalis@gmail.com · Instagram [@vitalisfoundation](https://www.instagram.com/vitalisfoundation)
