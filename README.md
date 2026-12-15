# Dear Stranger: words we never said

An anonymous letter-writing website for the **Mental Health Wing of [Vitalis Foundation](https://www.instagram.com/vitalisfoundation)**, a youth-led public health initiative in Delhi NCR. Visitors write the thing they never got to say to someone (a person, a place, a past self) and send it off. Signing a name and leaving an email are optional.

**Live site:** http://letter-vitalisfoundation.netlify.app

![Dear Stranger home page](assets/screenshot-home.png)

## My role

The Mental Health Wing needed a website to collect letters. I built the site, deployed it on Netlify, and set up Web3Forms so that each submitted letter is emailed to the Vitalis Foundation team.

## Features

- **Letter form**: "Dear …" recipient, the letter itself (up to 5,000 characters, with a live counter), an optional sign-off name and an optional email.
- **"Stuck? Give me a first line"**: fills an empty letter box with a random prompt, such as "I've been meaning to tell you...".
- **Paper colours**: cream, pink, mint and sunshine. The chosen colour is sent with the letter.
- **Paper-plane hero**: tapping the sky on the home section launches an animated paper plane.
- **Consent checkbox**: the writer confirms the Vitalis team will read the letter and may use it, without their name, to motivate others.
- **Spam protection**: a hidden honeypot field.
- **Accessibility**: semantic sections, labelled controls, `aria-pressed` on the colour swatches, visible focus outlines, and animations switched off under `prefers-reduced-motion`.
- **Responsive layout**, with a mobile breakpoint at 600px.

## Stack

- Plain **HTML, CSS and JavaScript**: no framework, no build step, no dependencies.
- **Google Fonts**: Fraunces, Caveat and Nunito.
- **Netlify** for hosting, plus **Netlify Forms** (`data-netlify="true"` with a honeypot field).
- **[Web3Forms](https://web3forms.com)** to email each letter to the team.

```
index.html             page markup
css/style.css          all styles
js/main.js             paper planes, colour picker, first-line prompts, counter, form submit
js/config.example.js   template for js/config.js (Web3Forms key)
assets/                logo and screenshots
```

## How the form works

On submit, `js/main.js` stops the default page reload and sends the letter two ways at once:

1. **Web3Forms**: a JSON `POST` to `https://api.web3forms.com/submit` with the access key, a subject line, and the message formatted as `Dear <recipient>, <letter> Signed: <name> Paper colour: <colour>`. The email goes along only if the writer gave one. This send is skipped while the key still starts with `PASTE`.
2. **Netlify Forms**: a URL-encoded `POST` to `/` with the form fields, which Netlify records under the form name `letters`.

If either request succeeds, the paper animates away and a thank-you message appears. If both fail, an error shows and the letter stays in the box so nothing is lost.

The Web3Forms access key is read from `window.W3F_KEY`, which is set in `js/config.js`. That file is git-ignored, so **no key is committed to this repo**. (Web3Forms access keys are designed to be used in front-end code, but the key is still kept out of version control.)

## Run it locally

```bash
git clone https://github.com/ankush12-b/dear-stranger.git
cd dear-stranger
cp js/config.example.js js/config.js   # optional: add a Web3Forms key
python3 -m http.server 8000
# open http://localhost:8000
```

Notes:
- Without `js/config.js`, the browser logs a 404 for that file. The page still works, and only the Netlify Forms submission is attempted.
- Netlify Forms only works on Netlify, so a local submit without a Web3Forms key shows the "That didn't send" error. That is expected.
- **With a real key, submitting locally sends a real email.** Use your own Web3Forms key for testing, not the Foundation's.

## Deploying

It's a static site: publish the folder as is (for example, by dragging it into Netlify). To send letters by email, add `js/config.js` with a Web3Forms key to the deployed files. It isn't in this repo, so a deploy straight from Git sends letters to Netlify Forms only.

## Impact

<!-- LETTER COUNT PLACEHOLDER: add the real number of letters received, with a date, once confirmed with Vitalis Foundation. Do not estimate. -->

## Contact

Vitalis Foundation: foundationvitalis@gmail.com · Instagram [@vitalisfoundation](https://www.instagram.com/vitalisfoundation)
