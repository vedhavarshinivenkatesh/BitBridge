# BitBridge | Binary you can touch

Open index.html in a browser. No installation, account, API key or network connection is needed for the downloaded version. Tab between buttons and press Space to flip a bit. Aa enlarges the instructions. A refresh resets the session.

## Problem and approach
Students learning binary fractions may know the steps for whole numbers but get lost after the point. A calculator gives the answer without explaining which places count. BitBridge lets students see the effect of each choice and switch between English and Tanglish without losing the example. A downloaded copy works on a shared device with limited data.

## How the code works
The number is stored as an integer in sixteenths. For 25.75 the stored value is 412. The first eight bits represent whole numbers. The last four represent halves, quarters, eighths and sixteenths. Tapping a tile flips one bit using XOR. The hint compares the current bits with the target and suggests changing the largest differing place. Groups of three bits give octal digits and groups of four give hexadecimal digits. Extra zeros at the outside preserve value.

## Checks to try
- 25.75 gives 00011001.1100 in binary, 031.60 in octal and 19.C in hex.
- 189 gives 10111101.0000. Turning off 128 leaves 61.
- 255.9375 turns every tile on. Clear turns every tile off.
- 0.1 needs more fractional bits. The app rejects it instead of rounding.
- Practice starts at 13. Select 8, 4 and 1 and check. A hint or a wrong attempt removes the first-try point for that question.
- Returning to Explore ends the practice round. Scores are temporary.

## Development disclosure
OpenAI ChatGPT (Codex) proposed the concept, generated the HTML, CSS and JavaScript, wrote the draft materials and exercised the interface. The running app uses deterministic arithmetic and no AI service. No student outcome study has been conducted.

## Guided lesson
Choose Guided lesson, then Next three times. The strip fills in sixteenths so you can see 25 become 25.5 and then 25.75. In the final step, turn on 0.5 and 0.125 to build 25.625. Finish returns to free exploration.

## Automated checks
Run node check.cjs alongside index.html. A minimal stand-in for browser controls checks all 4096 binary values and fraction counts, the guided exercise and a 5/5 practice run. This does not test browser layout.
