## 2026-04-29 - Interactive Cursor for Canvas UI\n**Learning:** In Canvas-based Phaser games, standard HTML/DOM accessibility tricks (like setting CSS cursor or ARIA labels) don't apply directly to game objects. Elements that are clickable remain default arrows unless explicitly told otherwise.\n**Action:** Always add `{ useHandCursor: true }` to `setInteractive()` calls for UI buttons, tabs, and interactive grid items to provide immediate visual feedback that an element is clickable.

## 2026-05-30 - Visible Graphics for Canvas Interactive Zones
**Learning:** In Phaser 3 Canvas applications, an interactive hit area can exist without any associated visual graphic if the Graphics object is empty, leading to an invisible button ("mystery meat" navigation).
**Action:** Always ensure that drawing commands (e.g., an icon, button shape, or background) are actually executed on the associated Graphics object when creating interactive zones, so users have clear visual affordance.
