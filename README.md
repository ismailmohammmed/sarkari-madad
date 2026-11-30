# Sarkari Madad

Sarkari Madad is a voice-first assistant that helps people explore government schemes that may fit their situation. It asks about details such as age, occupation, gender, and land, then matches them against the scheme data included with the app. Results include eligibility guidance, where to apply, and documents to bring. This is guidance only; applicants should confirm details with the relevant office.

## Run the app

From the project folder, run:

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

To stop the app, press `Ctrl+C` in the terminal. If it was started in the background, run `docker compose down`.

## Features

- Find possible scheme matches using the local scheme dataset in `public/schemes.json`.
- Use the app in English, Telugu, or Hindi, or choose automatic language detection for typed input.
- Speak answers using browser speech recognition where supported, or type them instead.
- Hear questions and scheme summaries spoken using browser text-to-speech where available.
- Try the built-in demo profiles without a microphone.
- Review likely or possible matches, application locations, and suggested documents.

The core scheme matching, typed input, language selection, and demo profiles work without API keys. Voice features depend on browser support and microphone permission; typing remains available as a fallback.

## Optional `LLM_API_KEY`

Docker Compose accepts an optional `LLM_API_KEY` environment variable. In the current version, the server only checks whether this variable is present and displays a status message. It does not call an LLM, and adding a key does not currently change scheme matching or responses. The app works without this variable.

## Browser

The app works best in Chrome, especially for voice input. Other browsers may not support the same speech recognition features. You can still use typed input if voice recognition is unavailable.
