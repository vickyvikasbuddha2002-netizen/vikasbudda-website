V18 • Studio lighting edition
Deploy the extracted folder with index.html at the root. Keep js/finish.js alongside the existing scripts. The live V18 site is the baseline, including Mind and X-ray. R17 is the mechanical revision shown in V18.

The VIX exterior gets the full lighting treatment. Assembly and inspection keep a clean background and no motion blur. The CAD and Puck viewers use the surface and grading passes. Reduced motion disables floating particles and camera blur. Devices without WebGL2 and floating-point render targets keep the original viewer path.

To rebuild just the new effects bundle, run these commands from studio-source with Node and npm installed.
npm ci
npx esbuild finish.js --bundle --minify --outfile=../js/finish.js

V18 • VIX Mind. Open "Read my mind" on the homepage, or Play with VIX and choose Mind. Direct link: index.html#mind

Read my mind    predicts left/right choices. Each guess is sealed with SHA-256 before the visitor chooses.
See my future   learns pointer movement, predicts 450 ms ahead, then continues drawing in the visitor's style.
Talk to me      understands typed or spoken commands and questions about Vikas. "When I say pizza, dance" teaches it.
Show me         learns objects or gestures from the camera. Needs https or localhost. Images are never saved.
Fall asleep     retrains on stored memories and keeps the result only if it scores better on held-back moves.

Learning runs in the browser. Choices, movement and taught phrases are kept in localStorage. "Forget me" erases them.
The microphone button uses the browser's speech service, which may process audio online.
Answers about Vikas are the SAY list in js/mind.js. To change what VIX understands, edit mind-source/phrases.js and run: node mind-source/train.js

V17 • Open index.html, scroll to the assembly and choose Wiring. The Internals view in vix.html shows the moving harness. See assets/Routing.txt for limits. Historical notes follow.

VIKAS BUDDA    /    PORTFOLIO V16

Extract the entire ZIP. Open index.html for the full portfolio. The homepage, VIX R16 film, inspector, Hydration Puck, six lessons, nine captioned films, calculators, model gallery, experience, contact information and resume are included.

For the best experience serve this directory on a static web host with index.html at the root. A local preview can use python -m http.server 8000 in the extracted folder and http://localhost:8000 in a browser. For iPhone use Safari on the hosted site. ZIP previews cannot run the interactive site. Use model/vnd.usdz+zip for USDZ files.

VIX R16 runs on the homepage and in vix.html. Play with VIX opens the updated R09 interactive desk experience. WebGL 2 is recommended for all 3D tools. R09 includes a software fallback. Some browsers restrict captions, audio and local files under file://.

Editing
The deployed HTML, custom CSS, JS and media are included. The optional studio-source folder is for rebuilding vix.html. In that folder run npm ci followed by bash bundle with Python 3 installed. Keep the other files together. Review contact details and rights to downloadable assets before public release.



V16   /   Assembly
Choose Assemble, then open the step selector. The first group jumps to individual mounts. Replay shows how parts come together. Focus hides obstructing parts and shows selected housing features in orange. Select Section and then Solid to restore the surrounding assembly. Angle changes the camera. Use half speed for small screws. The guide has 154 operations and 175 part entries. The USDZ previews are archived references only. The STEP download in the website contains the changes. The separate CAD package contains the full STEP. Read assets/Fit-review.txt before prototyping.
