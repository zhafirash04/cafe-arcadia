## 2024-05-20 - Adding ARIA labels to cart controls and newsletter input
**Learning:** Icon-only buttons (like remove from cart or quantity adjusters) in this app often lack `aria-label`s. Forms, like the newsletter input, can also be missing `aria-label` and `required` attributes.
**Action:** When working on similar components in this design system, actively check for and add dynamic `aria-label`s (e.g., using item names) to make them screen-reader accessible.

## 2024-05-20 - Adding focus states for keyboard accessibility
**Learning:** Many interactive elements (like icon buttons or custom styled text inputs) lack clear focus indicators for users navigating via keyboard. This often happens because `focus:outline-none` is used without a `focus-visible` fallback.
**Action:** Always ensure that interactive elements have a visible focus state, ideally using `focus-visible:ring-2` to only show the ring for keyboard users, preventing unwanted rings for mouse users.
