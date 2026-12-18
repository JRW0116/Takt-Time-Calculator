# Takt Time Calculator — Quality In Practice

Responsive, dependency-free calculator hosted with GitHub Pages from main / (root). Launch: https://jrw0116.github.io/Takt-Time-Calculator/

Inputs: planning period, scheduled production minutes (all shifts), planned non-production minutes for the period, customer demand for the same period, and optional actual cycle seconds per unit. Outputs: net time, takt in seconds and minutes per unit, required hourly rate, and optional theoretical capacity / cycle comparison. Includes example, clear, print/PDF, accessible labels and live validation. No server submission or local persistence.

Methodology: [Lean Enterprise Institute](https://www.lean.org/lexicon-terms/takt-time/) defines takt as available production time divided by customer demand. [Staufen Lean Glossary](https://en.staufen.ag/wp-content/uploads/2023_Lean-Glossar_EN_screen.pdf) describes net working time and distinguishes cycle time from takt. The UI is original and independent. Do not multiply available time by operator headcount. Cycle comparison assumes one stream and one unit per cycle; unplanned downtime, quality, parallel resources and product mix need separate capacity analysis.

Squarespace Tools page button launches the GitHub Pages URL in a new tab. Styling follows the existing black, dark green and mint Quality In Practice tools. No Netlify services are used.

Validation: formula checks include the LEI example (480 minutes / 240 units = 120 seconds per unit), planned stops (480 − 60 minutes / 420 = 60 seconds), faster/equal/slower cycles, and invalid inputs including zero demand, excessive stops, negatives and nonfinite values.
