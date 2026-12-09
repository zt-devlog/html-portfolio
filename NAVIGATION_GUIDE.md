# Portfolio navigation audit & deployment

## The actual problem
The prior homepage buried project links below an oversized hero, while every case-study page had a different nav. It took scrolling and memorizing the structure to change projects.

## The navigation model
- Every page has the **same persistent project dock** at the bottom. From any page, visit All Work, SmileHome, Digital Gardens or Podium in **one click**.
- The homepage also has direct project links above the fold.
- Every case study has a short **On this page** navigation to main evidence sections, in addition to the original anchor links.
- Every case study ends in a consistent **Next project** / **All selected work** choice.
- Current page uses `aria-current=page`, link text is always visible, keyboard focus is visible, links are genuine HTML anchors.
- On narrow phones the dock scrolls horizontally instead of making touch targets too small.

## What was preserved
All case-study body content and illustrations from the versions available in this conversation, Figma embeds, responsive behavior, existing JS interactions and imagery.

## Known limitations
This combines the most recent site files available in this conversation, not your live GitHub branch. The original Podium frames use Figma embeds and require sharing access. The SmileHome screenshots include company code captures and **this ZIP is for private review**, not public deployment until permission is confirmed. Browser/device testing is still recommended.

## Publish
Copy the whole site folder, including `portfolio-navigation.css`, into your existing website root; do not upload ZIP directly to the repository root. If you only want navigation changes, copy `portfolio-navigation.css` and the four updated HTML files but keep the referenced CSS/JS and image files from your current project.
