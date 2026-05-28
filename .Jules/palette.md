## 2026-04-29 - Interactive Cursor for Canvas UI\n**Learning:** In Canvas-based Phaser games, standard HTML/DOM accessibility tricks (like setting CSS cursor or ARIA labels) don't apply directly to game objects. Elements that are clickable remain default arrows unless explicitly told otherwise.\n**Action:** Always add `{ useHandCursor: true }` to `setInteractive()` calls for UI buttons, tabs, and interactive grid items to provide immediate visual feedback that an element is clickable.

## 2026-05-18 - Visual Interactive States in Canvas
**Learning:** Phaser's Canvas model requires manual drawing of interactive visual states (like hover effects). Re-using a base Graphics object and calling `.clear()` on hover will unintentionally wipe the original graphics.
**Action:** Always create a separate, explicit graphic object (e.g., `hoverGraphics`) to represent the hover state and toggle its visibility on `pointerover` and `pointerout` events.
