# Mobile compatibility notes (`fix/mobile`)

Branch: `fix/mobile`  
Worktree: `/Users/wonderfeng/claude/blanket-mobile`  
Based on: `main` @ `1294283` (current live visual style)  
Commit: `5001a0c9f1f0f2a50b8a7be52716dc2b33fb1d63` (`5001a0c`)  
Not published: this branch was not pushed to GitHub or Gitee, and was not deployed.

## What changed

The visual design of the current live site is unchanged (dark header/footer, gold accents, existing hero and page layouts). This branch only makes the existing site usable on phones and in Arabic RTL.

1. **Mobile navigation.** A hamburger button is shown below the `xl` breakpoint. Home, Products, About, and Contact are available in the slide-down menu. Desktop nav remains `hidden xl:flex`.
2. **WhatsApp always visible.** The header WhatsApp button (to `https://wa.me/8615312518637`, +86 153 1251 8637) is no longer `hidden sm:flex`. On very small screens it can show as an icon-only control; a sticky WhatsApp button is also shown below the `md` breakpoint (`components/WhatsAppFab.tsx`).
3. **Tap targets.** Header controls, the menu links, hero/contact/product buttons, and collection filters use a minimum height of 44px (`min-h-11` / `min-h-12`).
4. **Arabic RTL.** Changing the language to Arabic sets `document.documentElement.dir = "rtl"` and `lang = "ar"`. Header dropdowns, the WhatsApp FAB, Gemini, breadcrumbs, and the hero gradient use logical start/end positions or an RTL-aware overlay so text stays readable.
5. **Hero on phones.** The hero is no longer a fixed `min-h-[600px]` on small screens (`min-h-[420px] sm:min-h-[520px] lg:min-h-[600px]`). The title no longer uses `whitespace-nowrap` at a large size, and the two CTAs stack on narrow screens.
6. **GeminiAssistant.** Hidden below the `md` breakpoint so it cannot cover the sticky WhatsApp button. It remains available on desktop, positioned with `end-6`.
7. **Search box.** The search field still does not search. It is hidden below `xl` (desktop only) so it does not get in the way of the menu, WhatsApp, or language controls on phones or tablets.

## Files touched

- `App.tsx`
- `components/Header.tsx`
- `components/Footer.tsx`
- `components/GeminiAssistant.tsx`
- `components/WhatsAppFab.tsx` (new)
- `views/Home.tsx`
- `views/Collections.tsx`
- `views/ProductDetail.tsx`
- `views/About.tsx`
- `views/Contact.tsx`
- `MOBILE-FIX-NOTES.md`

## Out of scope on this branch

BrowserRouter, local Tailwind build, sitemap/robots, analytics, inquiry-product prefill, catalog PDF, and the new visual redesign stay on `redesign/v2` in `/Users/wonderfeng/claude/blanket`.

## Pre-publish fixes

1. **Arabic typography.** Load Cairo from Google Fonts. When `document.documentElement.lang` is `ar`, body text and `.serif-title` / `.font-display` / `.font-serif` use Cairo instead of Playfair Display or Manrope, which lack Arabic glyphs. English and Chinese keep the original fonts. Existing RTL behavior is unchanged.
2. **WhatsApp FAB clearance.** On small screens, the app main area and footer get extra bottom padding plus `safe-area-inset-bottom`, and `scroll-padding-bottom` is set so text, form fields, and key buttons can sit above the always-visible WhatsApp button. The FAB itself is also offset by the iOS safe area. The button is not removed.
