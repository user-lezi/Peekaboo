# Peekaboo

Peekaboo is a browser-based webcam playground. Apply real-time visual filters,
adjust their settings, and save photos locally in the browser.

## FAQ (nobody asked)

### 1. Why does this exist?

I don't know either.

### 2. Does Face Detection send my face somewhere?

Face filters use face-api.js in the browser. The detector and optional age and
expression models are served locally from `public/models`; camera frames and
images are not sent to a third party. Age and expression are rough model guesses,
not facts; gender is not shown.

### 3. UI sucks

I know.

## Contributing

Feel free to open an issue or submit a pull request. (pls i need the help)
