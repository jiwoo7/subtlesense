# Three-Layer Reading Reveal

## What will change
- Add a cinematic, interactive Spoken → Felt → Unsaid card reveal to completed analyses.
- Build each card from the real analysis result: its strongest signal, score, and the available interpretation text—without inventing a transcript or claiming certainty.
- Let users open the existing detailed analysis and next steps after the three reveals.

## Design and interaction
- Keep Subtle Sense’s Quiet Luxury palette and editorial typography; use a card flip, restrained gold typewriter reveal, a fine orbital ring for Felt, and sparse stardust for Unsaid.
- Make each step keyboard-accessible, usable on mobile, and respectful of reduced-motion preferences.

## Technical scope
- Add a focused reveal component and connect it to the existing Dashboard analysis-complete state.
- Leave analysis, storage, and backend behavior unchanged.
- Verify the interactive sequence in preview, inspect diagnostics, and run relevant checks.
