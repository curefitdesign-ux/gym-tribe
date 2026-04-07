

## Plan: Unified Glassmorphic Design System

### Problem
The current design has inconsistencies: progress bar uses orange/green/blue section colors that don't match the reference palette (#6C5CE7 purple, #B2FF59 green, #FF80AB pink). Background is `240 10% 4%` which is close but not exactly #0D0B14. The `accent` token is teal (170 70% 45%) rather than pink. Several components use inline colors and ad-hoc styles instead of design tokens. The section themes and ambient glows don't align with the new 3-color system.

### Design Token Realignment

**`src/index.css`** — Update CSS custom properties:
- `--background`: set to match #0D0B14 exactly → `260 30% 6%`
- `--primary`: keep at `265 80% 60%` (#6C5CE7 ✓ already close)
- `--accent`: change from teal to pink → `340 100% 75%` (#FF80AB)
- Add `--secondary-brand: 82 100% 67%` for #B2FF59 (green) — distinct from `--secondary` which is a surface color
- `--glass-border`: slightly adjusted for better frosted edges
- Add `--section-fitness`, `--section-lifestyle`, `--section-commonality` tokens mapped to primary/green/pink

**`src/index.css`** — Enhance glass utilities:
- Update `.glass-panel` to use 8-12% opacity layers with stronger inner highlight
- Add `.glass-input` utility for input fields (subtle border, focus glow)
- Add `.glass-tag` and `.glass-tag-active` for multi-select pills
- Standardize `.selection-card-active` to use section-aware color via CSS variable

### Color Mapping per Section

| Section | Token | Hex | Usage |
|---------|-------|-----|-------|
| Fitness | `--primary` | #6C5CE7 | Progress bar, active states, glows |
| Lifestyle | `--secondary-brand` | #B2FF59 | Progress bar, ambient glows |
| Commonality | `--accent` (updated) | #FF80AB | Progress bar, ambient glows |

### Files Changed

---

**1. `src/index.css`** — Token + utility overhaul
- Update `--background` to #0D0B14
- Change `--accent` from teal to pink (#FF80AB)
- Add `--secondary-brand` for green (#B2FF59)
- Add section color tokens: `--section-fitness`, `--section-lifestyle`, `--section-commonality`
- Enhance `.glass-panel` with stronger frosted blur (40px), inner highlight, and 8-12% opacity gradient
- Add `.glass-tag` / `.glass-tag-active` pill utilities
- Add `.glass-input` utility
- Update `.selection-card-active` to reference `var(--section-color, var(--primary))` so it adapts per section
- Update `.bg-gradient-surface` to use purple + pink ambient orbs instead of teal

**2. `tailwind.config.ts`** — Add new color tokens
- Add `secondary-brand` color referencing the new CSS var
- Keep `accent` pointing to the updated pink value
- No structural changes

**3. `src/components/onboarding/ProgressBar.tsx`** — Use design tokens
- Replace hardcoded HSL colors (`hsl(38, 92%, 50%)` etc.) with the new section tokens: primary (purple), secondary-brand (green), accent (pink)
- Update bar background to use `hsl(var(--muted))`

**4. `src/components/onboarding/SingleSelectStep.tsx`** — Section-aware theming
- Replace `themeGlow` hardcoded HSL with CSS custom property injection: set `--section-color` on the container based on `sectionTheme`
- Fitness → `var(--primary)`, Lifestyle → `var(--secondary-brand)`, Commonality → `var(--accent)`
- Ambient glow uses this variable

**5. `src/components/onboarding/MultiSelectStep.tsx`** — Same section theming + glass tags
- Apply same `--section-color` pattern
- Use `.glass-tag` / `.glass-tag-active` classes on `MultiSelectCard` instead of ad-hoc styles
- Button glow adapts to section color

**6. `src/components/onboarding/MultiSelectCard.tsx`** — Use glass-tag utilities
- Replace inline conditional classes with `.glass-tag` (inactive) and `.glass-tag-active` (selected) from the design system

**7. `src/components/onboarding/SelectionCard.tsx`** — Use `--section-color`
- Active state icon/border color inherits `var(--section-color)` instead of always using primary
- Glow shadow uses the section color variable

**8. `src/components/onboarding/SectionTransition.tsx`** — Use section tokens
- Replace `glowColor` prop (raw HSL string) with `section` prop (`"fitness" | "lifestyle" | "commonality"`)
- Map to the corresponding CSS token for glow and decorative line

**9. `src/components/onboarding/SummaryStep.tsx`** — Glass consistency
- Ensure edit cards use `.glass-panel` properly (already does ✓)
- Update Pencil icon hover color from `text-accent` to `text-primary` for consistency

**10. `src/components/onboarding/CuriosityHookStep.tsx`** — Token alignment
- Update ambient glow references — change `bg-accent/8` from old teal to new pink (automatic via token change)
- Button already uses glass-panel + gradient ✓

**11. `src/components/onboarding/IdentityRevealStep.tsx`** — Token alignment
- Update `silhouetteColors` array to use purple, green, pink, and a muted variant instead of orange/purple/teal/rose
- Match % badge: change from `text-accent` to use the pink token (automatic via accent change)
- Vibe pills: ensure they use `.glass-panel` or the tag utility

**12. `src/components/onboarding/TribeProfileModal.tsx`** — Glass consistency
- Modal body already uses `bg-card` + border — add `backdrop-filter: blur(40px)` for frosted effect
- Interest pills: already use `bg-accent/10` → will automatically pick up pink
- Ensure consistent rounded corners (20px)

**13. `src/components/onboarding/StepShell.tsx`** — No changes needed (already clean)

**14. `src/pages/Index.tsx`** — Update transition props
- Change `SectionTransition` props from `glowColor="145, 65%, 42%"` to `section="lifestyle"` / `section="commonality"`
- Background `bg-gradient-surface` will automatically update via CSS token change

**15. `src/components/squad/SquadFeed.tsx`** — Post-onboarding consistency
- Ambient glows: update `bg-accent/5` references (automatic via token)
- Ensure cards use `.glass-panel`
- Nav bar items and challenge banner use same glass surface

### What Does NOT Change
- Screen layouts, hierarchy, content structure
- WelcomeStep (Screen 0) — untouched
- Typography system (Inter font, existing size hierarchy)
- Interaction behaviors (auto-advance, FIFO, transitions)
- Component structure and props interfaces (except SectionTransition gaining `section` prop)

### Spacing Standardization
All question screens already follow a consistent rhythm: section label → headline → subtitle → options → CTA. The 8pt grid is mostly respected. No layout changes needed — the system-level change is purely visual tokens, colors, and glass surface consistency.

