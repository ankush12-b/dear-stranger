# Dear Stranger: words we never said

A small website where people can write an anonymous letter to someone they never got to say something to. I made it for the Mental Health Wing of Vitalis Foundation, a youth-led public health initiative in Delhi NCR.

Live site: http://letter-vitalisfoundation.netlify.app

| Home | Write a letter |
|---|---|
| ![Home page](assets/screenshot-home.png) | ![Letter form](assets/screenshot-write.png) |

## What I did

The Mental Health Wing needed a website to collect letters. I built the site, deployed it on Netlify, and set up Web3Forms so each letter gets emailed to the Vitalis Foundation team.

<!-- IMPACT PLACEHOLDER: add the real number of letters received, with a date, once confirmed with Vitalis Foundation. Do not estimate. -->

## How it works

You write to whoever you want ("Dear ..."), type the letter, and optionally sign it or leave an email. The letter can be up to 5,000 characters, and a counter under the box shows how many you've used. If you don't know how to start, the "Stuck? Give me a first line" button puts a prompt in the box, like "I've been meaning to tell you...". You can pick one of four paper colours, and the colour is sent along with the letter.

Before sending, you have to tick a box saying you understand the team will read the letter and might use it, without your name, to encourage others. There's no sign-up.

When you hit send, `js/main.js` posts the letter to two places:

1. Web3Forms, which emails it to the team. This step is skipped if no access key is set.
2. Netlify Forms, which keeps a copy under the form name `letters`.

If either one works, the paper flies off the screen and a thank-you note appears. If both fail, you see an error and your letter stays in the box.

A hidden honeypot field is there to filter out spam bots. On the home section you can click the sky to launch paper planes. Animations are turned off for anyone who has reduced motion enabled on their device.

## Built with

Plain HTML, CSS and JavaScript, with no framework or build step. Fonts are from Google Fonts. The site is hosted on Netlify, and emails go through [Web3Forms](https://web3forms.com).

```
index.html             page markup
css/style.css          styles
js/main.js             form logic, prompts, colours, paper planes
js/config.example.js   template for the Web3Forms key
assets/                logo and screenshots
```

## Running it locally

```bash
git clone https://github.com/ankush12-b/dear-stranger.git
cd dear-stranger
cp js/config.example.js js/config.js   # only if you want email to work
python3 -m http.server 8000
```

Then open http://localhost:8000.

The Web3Forms key goes in `js/config.js`, which is in `.gitignore`, so it never gets committed. Without that file the page still loads, but sending will show an error locally because Netlify Forms only works on Netlify. If you add a key, use your own, since a real key sends real emails.

## Deploying

It's a static site, so you can drag the folder into Netlify. Add `js/config.js` with a key to the uploaded files if you want letters emailed. If you deploy straight from this repo, the file won't be there and letters will only go to Netlify Forms.
