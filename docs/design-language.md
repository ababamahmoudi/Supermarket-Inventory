# Klead design language v1

## PR 29 Price updates and Offers — approved changes (Ali, 2026-11-20)

- **Price updates list:** each update is its own box (selected boxes use the soft surface). Wide card (≥ 900 px): checkbox · Product (name, then "location · reason · decider") · Price (end-aligned) · Seen · Done · Action (Print label tinted + one chevron); fixed column tracks so every row lines up under its heading. Seen/Done show a 6 px dot, the name, and YYYY-MM-DD or 24-hour time for today. Narrower: Seen and Done become one compact caption line under the product; phone puts the price and actions below.
- **Bulk bar:** sticky at the card bottom, card radius and menu shadow: "N selected · Select all N · Clear", then Print labels (neutral), Mark as seen (tinted), Mark as done (primary). Text actions keep their natural width (no stretching on phone).
- **Print label dialog:** tag icon, title "Print label", subtitle "60 × 40 mm label · location", the real label preview on a soft surface, two choice boxes (Print now with Starting slot / Add to print queue with the waiting count), Cancel + one primary in the footer.
- **Done tab:** caption "Done updates are kept forever. Change the dates to see older ones."; the date range button reads "Last 30 days" while that range is chosen; Export CSV (neutral, download icon).
- **Offer suggestions:** title, count badge and caption on one line; each suggestion a field-fill box with three parts in one row (≥ 720 px card): what it is · options · Dismiss (plain) then Confirm offer (primary). Empty state is a field-fill line inside the card.
- **Mix-and-match pools:** one card, "Mix-and-match pools · location", one caption line, each pool an outlined box with its offer and "N products", product chips (round, field fill, blue link text). Empty pool: one short row with "No products yet…" and Add product.

## PR 29 receiving review — approved changes (Ali, 2026-11-20)

These supersede the conflicting older wording below for the same parts.

- **Invoices and Suppliers lists:** one 24 px gap between columns (12 px cell padding each side; 40 px when a text column follows a number column) and a 16 px inline inset at both row ends, so the hover fill never touches text. Headings sit within 2 px of their values (numbers end, text start). The row menu (Open invoice, red Discard invoice) opens beside the Review column and never covers the next row's Review. Progress reads "N of M confirmed · K to check" (amber count) over a 4 px green bar on `--neutral-fill`. Phone rows are boxed cards with ⋯ and Review at the end.
- **AI hints (replaces rule 6's "tooltip only" and the "One Looks right acknowledges the card" wording):** the amber ! is a button. Hover/focus still shows the dark tooltip with `pointer-events: none`; a tap/click opens a dark popover in the same place (above the label, never covering the input) with secondary **Change** (focuses the field) and primary **Looks right** (clears that one field, who/when recorded). The card's button reads "✓ Looks right · N" while N fields are highlighted and still clears them all. Clearing moves no control top by more than 2 px; opening the popover never scrolls the page.
- **More details:** one three-column grid (Order reference · Currency · Supplier tax number, then Bill to spanning two · Ship to); the reading information is one quiet caption line with a file icon above a hairline.
- **Lines card:** title and filters share the heading row (wrapping only on narrow cards); one quiet bulk bar (`--neutral-fill`, control radius) holds "Do these for every line at once:" and its secondary actions on one line that scrolls sideways if needed. A sixth Selling price column shows price and "N% margin"; on a card narrower than 760 px it folds under Line total as one caption line. Short/refused rows use `--danger-bg`, the paper total struck through and the payable amount in `--danger`.
- **Line editor:** bottom row 0.8 / 0.8 / 1.8. Selling price is a 160 px field with "Cost $X/unit · margin N%" beside it, the Use lower note as one accent-tint line inside the block, then Approved. The paper total and its math check are one box: neutral when they agree, `--pending-bg` with secondary buttons when they don't.
- **Other charges:** a discount/credit adds "Applies to [Invoice total | Chosen items]" (amber ring until answered), item chips on `--accent-soft` with × and a "+ Add item" select, and a neutral note listing each item's "unit cost $old → $new". Fees show a quiet caption instead.
- **Totals:** Payable keeps its accent-tint bar with `--font-size-title` (20 px) at `--font-weight-headline` (700).

## R3c F6 — receiving heading keeps all controls inside the existing budget

Keep the approved 1.7:1 desktop work/original pane allocation and the original viewer minimum. A heading with the actual counted new-product category action uses intrinsic title/filter columns and a shrinkable middle action. Only this new composition uses the existing 4 px gap and inline-inset tokens. Its full 13 px category label may wrap into two lines inside a fixed 48 px action, compact to its text and matching the adjacent filters. Keep the original 640 px container breakpoint and enough text room at its narrow edge, including classic-scrollbar layouts. Preserve the natural narrow-card/phone flow. Do not clip text, scroll or stretch filters, widen panes, reserve an empty action slot or change the existing 48 px heading/card/composed density limits.

The control audit recognizes this new 48 px action only through its real current-company/current-invoice NEW count, exact translated label, unique review/header, actual three filters and native associated category dialog. Generic 32/40/44 px action, width, radius, variant, type and glyph rules remain intact. A copied class, wrong count, broken dialog link, misplaced clone, 44 px genuine action or unrelated generic 48 px action must fail.

## R3c P1 K9 — pickup evidence and compact shared screens

The shared 18 px rounded checkbox uses `--field-fill`/`--field-border` unchecked and `--accent-fill`/white tick checked in both themes. Keep actual business acknowledgements as checkboxes and quick boolean filters as their existing chips; radios and switches retain their controls. Actual-pickup rows use a scoped compact grid without reserved empty shortfall tracks. Supplier representative/reference share one row, with usable phone wrapping. The pickup-only stepper composes existing primitives; ordinary NumberField remains a directly editable text field. Dashboard main and aside are separate vertical flex stacks above 950 px; actual consecutive card edges are 20 px apart, independent of the neighbour's height. Preserve content-height unrelated cards, the equal-height purchase pair above 1100 px, stacked purchases below it, the 760–950 px aside grid and existing phone order. No font, clipping, glyph or spacing oracle is weakened.

## R3c P1 F10 — compact actual reader settings

Settings → Receiving → AI reading has a compact real mode Select and LTR address, adjacent Reset/Test connection controls, one section-owned Cancel/Save changes row when dirty, and the genuine health status. The helper explains that localhost means the current device and a phone needs the reader computer's reachable same-Wi-Fi address. The address/custom base path, reset/null, audit/current-authority save, pending disables, five-second timeout and honest network/CORS semantics are preserved. No key field or planned connection is added. A health result from an earlier person/navigation cannot appear under a replacement identity.

A scoped Receiving layout rule resolves an existing overlap at exactly 760 px where one stylesheet made the group menu horizontal while another gave it a max-content grid column. The actual Persian menu no longer pushes the card outside the page. Other settings-card contents, width and height remain unchanged.

## R3c P1 F9 — phone New invoice chooser

The actual New invoice chooser keeps four equal methods in a compact 2×2 grid on phones. Its entry warning explicitly says Photo/PDF use fictional values and do not read the uploaded invoice when Simulated mode is selected. The full retained review warning remains unchanged. Short method helpers, full translated labels, genuine role warnings, native picker inputs and the single Cancel footer remain available. Phone spacing is scoped to this chooser; the shared sheet and unrelated invoice details are unchanged.

## R2g Tier 1 — Approved compositions and shared corrections (2026-10-29)

The [R2g reference](design-reference/r2g/README.md) wins over earlier presentation wording for the Tier 1 scenes. Re-create its measurements through actual shared primitives and scoped compositions; do not paste design-only overrides or introduce `!important`. Every phone breakpoint covers 360–760 px, including 509 px, with the existing strict alignment and 2 px interaction limits. Earlier historical contracts below remain applicable where R2g does not replace them.

Auth uses a centred 400 px card and full-width 48 px primary action with the genuine full maker logo beneath. Receiving uses 12 px row insets/4 px gaps, checks in product metadata, phone wrapping names, inline charges in the same card and grouped label-adjacent totals provenance. Change price uses the approved compact type cards, price/percentage composition, one warning/reason group and five Ends segments. Lookup uses a single end-aligned result grid, complete two-line names, unbroken sizes, quiet tags and phone tag/fact/action order. Weight editor labels, captions, empty states and package New tags use logical start alignment and existing tokens.

R2g receiving density follows those exact parts. Closed metadata keeps Category and the real check count together; supplier code and printed pack remain available in the expanded line, and quantity retains its pack/unit evidence. Keep every canonical line, full name, amount and count. The older 2700 px limit was calibrated to 3 px cell padding: changing to the approved 12 px adds 450 px across 25 rows before the grouped totals/inline charge composition. It is superseded by strict per-row and per-card density limits derived from the approved layout, including exact 12 px padding/4 px gaps, normal typography, complete contained glyphs and bounded headers/charges/totals. Deliberate padding, wrapping and empty-section defects must fail those checks; do not merely raise an opaque page-height ceiling.

Shared boolean filter chips are centred colour-only toggles: surface plus field border when clear; solid accent and white when selected; no check mark or reserved icon gap. This supersedes R2e B2's reserved check. Preserve `aria-pressed`, keyboard activation and click-again-to-clear.

Dialogs hide native scrollbars while retaining actual keyboard/touch scrolling and soft overflow-edge fades. Size to content up to the viewport; no empty footer/status band. Footer feedback is scoped to its own dialog; unrelated page Undo never appears there. Helpers stay in the body. Phone dialogs become full-width bottom sheets; the approved equal-row pairs remain paired. Page-primary actions occupy their phone row's full width. The universal A1 field restyle, other A3 filter bars and A4 phone lists belong to conditional Tier 2, not Tier 1.

## R2c Groups 2–6 — Controls, review rows and inbox (current)

- Searchable product/supplier choices use public EN/FA/code/barcode metadata, highlighted keyboard options and a stable search field. Generic Select searches above eight non-placeholder options; product/supplier choices opt in for shorter lists. Placeholder text stays in the closed field; genuine All/None options remain. Use viewport/keyboard-aware placement and bounded internal scrolling for Select/menu/date/Received/shelf popovers.
- Suppliers/Payables/Offers/Returns overview rows opt into one full-record details control at the row end; omit a second responsive disclosure. A blue Product link is a distinct destination. One secondary action is plain/direct; More groups several actions. Other tables retain their existing omitted-column details behavior.
- Finished Supplier/Payables surfaces/editor have scoped 44px controls/fields/chips/tabs. Approval row/editor actions, offer suggestion/Create offer controls and structured batch footers are 44px; unchanged table/disclosure/label-action contracts keep their own sizes. The rendered proof checks exact page/form composition and all inherited width/radius/contrast/clipping rules; an arbitrary opt-in class grants no exception.
- Supplier detail has one name/status/Edit/More header, a padded two-column contact card with muted Not added and one Complete profile link, and surface/dot KPIs that are clickable only for genuine destinations. Payables statements are dedicated top-level supplier routes with All suppliers and restored list scroll.
- Approval rows use the dashboard's blue-name/value hierarchy: 16px bold product, size/category/supplier, Unit cost, large Price and Margin; amber Below minimum, first price and one muted source line. Actions are secondary Edit and approve, plain red Reject, primary Approve, end-aligned with 8px gaps. The full shared editor stages all supported fields; it retains source cost and Sold by. Batch review has icon/20px title/source description/Cancel-counted-primary and compact select-all/Product/Category/cost/price/margin columns. Amber row paint is continuous, with transparent cells; phone values remain directly visible.
- Offer suggestions lead with 16px product name and large terms, then muted regular/saving/scope, then status/dates/pool. Create offer is level two-column/phone-one-column, with configured bundle terms visibly read-only and a stable picker/form frame. Use surface-filled fields through the real form opt-in.
- Personal inbox is 380px or the bounded viewport width, max70% visible height. Keep header and 44px Mark all/Clear all controls outside padded stable-gutter scrolling. Intrinsic boxed items grow for long public names/location text, retain unread-dot space and a nonwrapping company-zone 24-hour timestamp. Count groups, retain read styling, and keep empty/read states in the same header frame. Strict real-bell/popup composition proof rejects counterfeit class, missing header or wrong control size.

## R2 receiving reference and stability (2026-10-22)

The approved [receiving reference](design-reference/r2-receiving/README.md) defines this composition and its token map. The repository retains its README and eight HTML screens; the PNG filenames refer to the original approved reference pack. Reference shell branding, people and amounts are illustrative: keep the current app shell and actual records. Preserve the [R2 behavior decisions](decisions.md#r2-receiving-decisions--2026-10-21).

S1's shared fields, tabs, links, list-box, detail-grid, back-link, NotAdded and LtrValue remain the foundation. The receiving line table is the specific exception to the shared DataTable requirement: use a small dedicated component with tokens. Receiving styles own its composition, not overrides of shared tables, fields, tabs or links. All other tables retain S1.

1. **Review/correction lines table:** status icon + number, Product, Quantity, Unit cost and Line total. Posted invoices omit the status/number column and use plain hairline rows. It fits its card without horizontal scrolling at 1440px with the original shown and at 1000px. Status stays visible; omit separate Delivered, Category and Status columns.
2. **Compact line facts:** one ellipsized product-name line, then 12px supplier code, category/amber Choose a category and New product. The status icon is a plain ! with an accessible description; the check count belongs in the product metadata text, keeping long rows within the existing height budget. Quantity shows the case formula over muted units; a short delivery adds one red line beneath it. Weight/short summaries retain the invoice's source kg/lb, and four-decimal source costs show their per-unit label on desktop and phone.
3. **Row states:** confirmed uses `--approved-bg` and a filled green check; questions use pale amber (8% amber on the dark surface) and an amber !; other unconfirmed rows use `--surface` and a grey ring. Status is first at inline-start. Show confirmer names/times only when recorded; never infer them from the current person.
4. **Counted filters:** All · Needs attention · Confirmed sit above the lines and preserve their counts and line-review state.
5. **Attached editor:** a white `--surface` panel directly beneath the accent-tinted row header, outside any horizontal scroll box, with a light accent border/shadow. It never inherits row hover/active fill. Desktop Product and Quantity and cost sections use 15px/800 headings with hairlines; labels are 13px/600 muted. Shared fields stay 44px high and level. The bottom row contains Taxable, Track dates No/Yes and quiet Selling price; Track dates defaults to No unless the product tracks dates. More details starts closed for a question already shown in English name/description; only **nonempty** highlighted hidden barcode, lot, printed expiry or note evidence opens it automatically; explicit Next/Show may reveal an empty flagged optional field. Opening it still exposes the retained printed description and all other evidence. Footer order is red-tint Remove line, Report short or refused, then Close and a real primary Confirm line button with a check icon. Phone editors are full-screen sheets with a sticky 44px full-width Confirm action above two equal-width secondary actions; these footer widths are an explicit receiving exception to intrinsic button widths.
6. **AI hints:** throughout receiving, use 2px amber field borders and a 16px amber ! immediately after each nowrap label. The dark tooltip appears above the marker and receiving content, has an arrow, normal text wrapping and `pointer-events: none`; it never covers an input or shifts its top edge. A shared 32px label action, Not on the invoice, acknowledges an explicitly flagged empty optional field with who/when; ordinary blank optionals stay quiet. Keep label/action rows fitted and control tops level. One amber note explains the highlighted-field count. Receiving has no old ? badges or Please check chips.
7. **Invoice details:** three `minmax(0, 1fr)` columns with `min-width: 0` on every item; boxes never overlap at 1000px. Received is one read-only date/time/receiver summary with Change opening a small popover. One Looks right acknowledges the card. Phones start with a compact disclosure; its expand control, a missing-field Show action or Next to check opens it when header fields need review.
8. **Original:** sticky on the right at **1180px and wider**; below 1180px, above the work column at 320px with Expand. Phones use View original to open a full-screen viewer. Page arrows, zoom, fit, rotate and More stay on one toolbar row. When the toolbar container is narrower than 340px, Rotate moves into More instead of wrapping; this responsive variant fits the retained app shell. Loading uses a skeleton, never a broken image.
9. **Progress:** the strip sticks exactly beneath the actual top bar, with no transparent gap. Phones use a sticky bottom bar with progress and equal-width Next to check/Post invoice columns containing shared 44px actions; reserve content space for it. Full-width actions in this phone bar are an explicit exception; other buttons remain intrinsic.
10. **Totals:** read-only label/amount rows by default, with end-aligned tabular amounts and the amber Calculated · not on the paper label on derived amounts. Edit opens real shared 44px inputs; actual non-calculated questions or invalid amounts after a posting attempt open them automatically. One Looks right still acknowledges the whole card. Preserve Decimal calculations, deductions and posting checks.
11. **Persian and dark:** translate visible labels, use logical layout, and isolate amounts/codes with LtrValue or `bdi dir="ltr"`. Amount columns retain the same width and edge with tabular digits. Both themes use the reference token aliases; filled primaries use `--accent-fill`.
12. **Shared dialogs:** empty store, import complete and import preview use an icon tile, 20px/800 title, short description and close control, then body and end-aligned footer with secondary before primary/destructive. The `.ui-dialog-structured` footer specifically uses 44px intrinsic buttons: secondary has a 1px `--field-border` and `--surface` fill (white in light theme); destructive uses filled `--danger` with contrasting theme text. This footer is the scoped exception to the general 40px/borderless button rules; those rules remain unchanged elsewhere. Empty store has Keeps/Removes lists and an initially empty DELETE/حذف field; its red destructive button stays disabled until the phrase matches. Import complete has four stat tiles, plain skipped reasons, other-location notice/Show all locations and Close/Open Needs review. Import preview's Status column remains fully visible.
13. **Collapsed sidebar tooltip:** hover/focus after 300ms opens a label above all content through a portal/top layer; it is hit-testable at its center and never appears for the expanded sidebar. Unlike the AI tooltip, it must not use `pointer-events: none`. Keep the rest of the sidebar/top bar unchanged apart from the Invoices count.

Receiving and correction groups opt in to shared `ui-form-surface`: editable fields use white/surface fill with the normal foundation border; generic field-fill styling remains elsewhere. Bill to/Ship to use shared buffered textareas which auto-grow from two through four lines inside a reserved address track. Terms and Other days share one 44px row. Keep keepTyping opt-in and source precision.

Posted invoices reuse the receiving original/details/lines/totals composition, with conditional tracked-date display and safe human reading-note copy. Correction reuses closed rows and a staged editor, requires a reason and canonical old→new/impact preview, and retains the original. Empty-store confirmation has clear footer/input spacing, emphasized DELETE/حذف and a disabled red action; its desktop dialog is wide enough for the lists and still fits phones. Import preview has one truthful status, normal location fields, consistent thumbnails and a stable frame.

Post hints use a short translated count for multiple blockers, with the complete named fixes available by clicking Post. A single reason stays exact. Show hints for deliberate mouse movement or keyboard focus; touch does not leave a hover hint behind. A review-blocked Post has aria-disabled=true, neutral fill, muted text and a not-allowed cursor; hover, deliberate focus and click still explain the exact blockers without writing. Actual permission/reading denial remains natively disabled.

Dialog descriptions stay concise and may wrap naturally on narrow screens; never clip text to force a single line.

Long receiving lists retain at least 44px targets, normal fonts, card tokens and 44px fields. The historical three-viewport/2700px fixture budget used 3px cell padding; the current R2g 12px/4px composition and its per-part density contract above replace that aggregate assumption. Compact density never shrinks controls or changes recorded quantities.

**Stability is an acceptance requirement:** clicks, typing, confirmation, Looks right, category changes, Yes/No and collapse keep the control's top edge within 2px. Confirm line and Close keep the line row within 2px instead. Only Next to check or an explicit link to evidence may deliberately scroll. Anchor scroll when content closes above the viewport; use stable persisted line identities and update one line without remounting the list. Test category/date/name/acknowledgment/confirmation in Chromium desktop and phone in both languages, plus the dedicated Firefox receiving project. Approval cards collapse in place, preserve scroll and use the bottom Undo toast; respect reduced-motion preferences. Exact-line navigation uses the existing accent tint in light/dark with a two-second fade.

The fixed phone sheet temporarily reserves its body height during edits so Track dates Yes → No does not clamp the internal scroll position and move the control. Release that reservation on user wheel/touch scrolling, close or navigation. This preserves the existing stability guard without changing any business value.

Owner specification: C6/C7, 2026-10-11. This document replaces the previous design language completely, including C2/C3/C5 borders, resting glows, typography, striped rows and control sizes. C6 uses it for new and changed components; C7 applies it to every existing screen. Match the five owner retouches (components/tokens, Lookup, Date tracking, Edit product, dark phone Lookup). Take visual style only; retain company logo, people, products and actual demo data.

## Hard rules

1. No visible native browser controls. Use shared styled Select/Combobox, file dropzone, checkbox, radio, switch, date picker and number controls; hidden native inputs can support accessible interaction, but browser file-input copy never appears.
2. All screen colours, radii and shadows come from **one standalone Klead tokens CSS file**, with light/dark custom properties. No literals in component/feature CSS or inline styles. Printed documents are the exception. Keep reusable tokens separate from company settings; company branding can override the accent.
3. Cards are borderless with the soft shadow below. Remove C5 resting borders/glows from buttons and fields. Only specified hairlines remain. Focus gets the ring.
4. One page title/secondary line and one Primary per area. Dashboard follows its current approved operational-tile composition below; other areas retain their existing KPI limits. Preserve approved Dashboard/Approvals behavior.
5. Use available width with 28 px desktop/16 px phone padding. Short numeric fields and intrinsic text actions do not stretch edge to edge. Dialogs are bounded; tables, invoice comparison and New order use content width.
6. Sidebar never scrolls at 1080p; short windows may collapse groups while keeping every destination/account reachable. Below 1280 px collapse to icons with hover/focus labels. Below 760 px use mobile navigation and table cards.
7. Never break inside a word or overlap text/controls. Prices, dates, codes, unit fragments, short statuses and action labels stay whole. Long prose wraps at spaces. No sideways page/table scroll: hide lower-priority columns, expose permitted values in Columns/expanded details, then cards below 760 px.
8. Each table declares its identifying/essential columns and responsive priorities. Identifying name/reference mandatory. Width-hidden columns do not overwrite saved Columns preferences. Role-private fields never appear in choosers, details, cards or hidden accessible text.
9. Demo role/reset/simulated-reading controls only in the small Demo menu. Keep “AI invoice reading is simulated” on Invoices and “Demo with fictional data” in Demo only. Use exact business vocabulary, no invented copy.
10. Dates YYYY-MM-DD and prices `$2.99` in both languages. Operational timestamps use configured store time; UTC internally. Use singular/plural translations and `(optional)` after labels.
11. Root dir, logical CSS, bilingual translations and isolated numeric/proper-name fragments are mandatory. Missing Persian product names fall back to English.
12. Dialogs centered with dimmed backdrop, focus trap/return, Esc/backdrop close where safe. Keyboard access, reduced motion and **4.5:1 text contrast** on actual composited surfaces apply in both themes.
13. Top bar sticky. Undo reserves space above sticky action bars, never covers controls, never appears for typing/autosave. Incomplete Save/Post/Send actions explain missing fields when clicked rather than silently disabling.
14. Exact printing geometry below, Decimal rules, permissions, business records, original evidence and audit history survive retouch unchanged.

## Tokens

| Role                                | Light                 | Dark                                     |
| ----------------------------------- | --------------------- | ---------------------------------------- |
| Page                                | `#F4F5F7`             | `#0E1117`                                |
| Surface: cards/sidebar/dialogs      | `#FFFFFF`             | `#181C25`                                |
| Field fill                          | `#F0F1F4`             | `#222734`                                |
| Neutral button fill                 | `#EEF0F3`             | `#222734`                                |
| Hairline                            | `#E6E7EB`             | `rgba(255,255,255,0.08)`                 |
| Row divider                         | `#EEF0F3`             | `rgba(255,255,255,0.08)`                 |
| Ink                                 | `#141A2B`             | `#F3F4F7`                                |
| Secondary text                      | `#5A6070`             | `#A4AAB8`                                |
| Sidebar group text                  | `#6B7180`             | secondary text, verified on dark surface |
| Accent                              | `#2B59C3`             | `#7397F0`                                |
| Accent tint                         | `#E9EEF9`             | `rgba(115,151,240,0.18)`                 |
| Text on tint                        | `#2B59C3`             | `#9DB7F5`                                |
| Hover/selected list fill            | `#F4F6FA`             | derived neutral surface token            |
| Segmented track                     | `#EBEDF0`             | neutral fill token                       |
| Page-background control fill/border | `#FFFFFF` / `#E1E3E8` | dark surface / hairline                  |
| Keyboard focus ring                 | `rgba(43,89,195,0.2)` | verified dark accent-ring token          |
| Card shadow (`--shadow-card`)       | `0 1px 2px rgba(20,26,43,0.05), 0 6px 20px rgba(20,26,43,0.07)` | `0 0 0 1px rgba(255,255,255,0.06)` (soft 1 px ring) |

**Owner dark Primary decision resolved (2026-10-12):** use `#2B59C3` with white for filled primary buttons and solid blue summary cards. Retain `#7397F0` for dark links/icons/selected tabs/focus rings only. All actual composited text pairs still require 4.5:1; do not restore lighter-blue/white filled primaries.

## Typography

English/numbers: **Manrope**, weights 400–800. Persian: **Vazirmatn**. Bundle fonts for offline-after-load use. Prices/table numbers use tabular figures. Rem sizes support the existing comfortable-text preference.

| Role         | Size/line-height        | Weight        | Tracking |
| ------------ | ----------------------- | ------------- | -------- |
| Large title  | 30/36                   | ExtraBold 800 | -0.02em  |
| Title        | 20/26                   | ExtraBold 800 | normal   |
| Headline     | 15/20                   | Bold 700      | normal   |
| Body         | 14/20                   | Medium 500    | normal   |
| Caption      | 12/16                   | SemiBold 600  | normal   |
| Lookup price | 60/60                   | ExtraBold 800 | normal   |
| Field label  | 13/readable line-height | SemiBold 600  | normal   |

## Shape, depth and spacing

- **Every top-level box** (cards, KPI tiles, list-item boxes that stand on the page, detail boxes) uses radius 20, **no border** and `--shadow-card` (PR 29, Ali 2026-11-20 — the supplier KPI tile look): light `0 1px 2px rgba(20,26,43,0.05), 0 6px 20px rgba(20,26,43,0.07)`; dark has its own value, a soft 1 px ring `0 0 0 1px rgba(255,255,255,0.06)`, because a shadow is invisible on the dark page. Boxes nested inside a card keep their field fill/hairline.
- Dialogs radius 24, shadow `0 24px 64px rgba(20,26,43,0.24)`.
- Menus radius 14, hairline, shadow `0 16px 40px rgba(20,26,43,0.16)`.
- Fields/buttons radius 12; small buttons/sidebar items radius 10; tabs/chips/pills/icon buttons fully round. Lookup search radius 16; Undo radius 14. Values live only in tokens.
- 4 px spacing base; label-to-control 8; fields 20; before actions/after tabs/between cards 24; card padding 24; phone gap 16.
- Lucide outline icons: sidebar 18, ordinary 20. Hover/open transitions 150–200 ms; reduced-motion supported.

## Buttons and fields

| Variant          | Treatment                                                     | Examples                            |
| ---------------- | ------------------------------------------------------------- | ----------------------------------- |
| Primary          | Solid Klead blue with approved contrasting text; one per area | Post invoice, Add, Save changes     |
| Secondary/tinted | Blue tint/blue tint text                                      | Print label, Add to waitlist        |
| Neutral          | Grey fill/ink                                                 | Cancel, Edit, Columns, Move invoice |
| Plain            | Blue text only                                                | Clear filters, + Add date, links    |
| Destructive      | Red tint/red text; in rows neutral fill/red text              | Remove, Stop, Reject                |

Buttons have **no resting border/glow**. On page background outside cards, neutral buttons/menus/filter search use white fill and 1px page-control border. Hover 4% darker; pressed 8%; keyboard focus 4 px ring. Ordinary: **40 px high, 16 px inline padding, 14 px SemiBold**. Small: **32 px, 12 px padding, 13 px**. Icons: **36 px circles**, transparent, grey hover, accessible name. Top-bar controls 36 px. **Phone text buttons 44 px**. Text never wraps; width intrinsic.

Fields **44 px**, field fill, no resting border. Focus: white/light or dark surface, 1 px accent border/ring. Error: surface, 1 px red border and red message underneath. Label 13 px SemiBold above; secondary `(optional)` after label. Dropdown matches field/chevron, searchable when needed. The old resting 3:1 border rule is superseded, visible focus remains required. Styled dropzones retain real picker/camera behavior without native copy.

## Choices and statuses

Segmented controls have a grey track and a white raised selected thumb, fully round: Pending/Approved/Rejected, Open/History, Due soon/All dates/Removed. Filter chips are white with a hairline; the selected chip uses the blue tint and blue text. Toggles are 44 × 26 px, blue when on. Custom checkboxes use the accent.

| Tone        | Light text / dot / tint                 | Dark text        |
| ----------- | --------------------------------------- | ---------------- |
| Green       | `#1A7F45` / `#1F9D55` / `#E6F4EC`       | `#4CC17E`        |
| Amber       | `#9A5B00` / `#E08A00` / `#FDF3E2`       | `#E9A23B`        |
| Red         | `#B42318` / `#D92D20` / `#FCE9E7`       | `#F2766A`        |
| Grey        | `#5A6070` / `#8A90A0` / `#EEF0F3`       | secondary text   |
| Blue / info | accent-tint text / accent / accent tint | accent-tint text |

Dark tints use 12–18%, measured on the actual surface. **Tables use a coloured dot and words; cards and headers use a soft tinted pill.** Never colour alone. Visible label determines tone: Waiting for pickup blue; Waiting for credit, Pending credit and Expiring soon amber; Credited, Replaced, Posted, Approved, Active and Received green; Written off, Cancelled, Rejected, Archived and Stopped grey; Short, Conflict, Expired, Overdue, Failed and Missing red. Other in-progress statuses use blue info. Translation never changes tone and an internal legacy state never overrides the visible lifecycle.

## Calm tables and adaptive width

- No stripes or cell borders; a 1 px row divider is inset 16 px at each end. Rows are 56–64 px; headings are 12 px SemiBold secondary text. Use soft hover/selection fill.
- Shared header/cell padding and logical alignment: text at start, numbers at end. Match headers to values within 2 px in English and Persian. Prices, dates, codes, statuses, unit fragments and actions never split.
- Detail-opening rows show a chevron and support keyboard/click actions; remove redundant View. End actions: **at most one small button plus ⋯**.
- Omit lower-priority columns progressively until the table fits. Omitted authorized values remain in Columns and expanded details. Below 760 px use cards. Keep user-hidden and width-hidden columns separate.
- Products, Suppliers, Received, Invoices, Orders, Payables, Returns and Date tracking retain Columns/Reset columns. Put Columns beside the count or in the title row when there is no filter row; **Payables ledger Columns belongs in its card title**. Identifying column mandatory; role-private money never selectable.
- Check actual words, text/control collisions, clipping and table/panel/page overflow at **390, 768, 900, 1024, 1180, 1280, 1440 and 1920 px in EN and FA**. A passing page width cannot excuse inner overflow or split prices.

## App shell

**Sidebar:** 248 px, white in light theme or dark surface, hairline at inline end. Own logo directly on white; dark uses a small white tile. Group labels Daily, Catalog, configured Manager and Admin: 12 px SemiBold grey. Items: 34 px high, radius 10, outline 18 px grey icon; active blue tint, blue icon and Bold label. **PR 29:** a 2 px gap separates items so the hover fill and the current page's fill never touch; hover is the neutral hover fill and the current page keeps its own blue tint on hover. Counts are small grey capsules; Approvals/Alerts use blue tint. The signed-in person sits at the bottom in a soft grey block with Lock/Sign out menu. Below 1280 px use icons only, retaining hover/focus labels and count dots. Desktop account remains at sidebar bottom. On phones the same initials/account menu may move to the priority top bar, matching the phone reference; hide its sidebar copy while the top-bar version is shown so only one account control is visible. Never make the sidebar scroll.

Groups remain Daily (Lookup, Invoices, Received, Returns, Labels, Date tracking, Notes, Branch requests); Catalog (Products, Offers, Suppliers); configured Manager (Dashboard, Approvals, Alerts, Payables, Orders); Admin (Users and devices, Settings, History). Filter by role and actual implemented destinations; icons remain unique.

**Top bar:** 60 px, page colour at 85% with background blur and bottom hairline. Left: sidebar button then breadcrumb (location grey, page ink). Right in order: filled search pill with `/` hint; soft location pill with blue pin; plain round target-language **فا in EN / EN in FA**, theme, text size, notifications with blue count; soft Demo pill. All 36 px high, no outlines. At 760–1279 px the breadcrumb shows current page only and search becomes an icon opening the field. `/` stays a key hint. Nothing overlaps or hides a permitted action; responsive mobile placement retains all actions.

**Page header:** Large title, secondary line, Primary action at inline end. Dashboard right panel is 280 px at ≥1440 px; below the main content at narrower widths. Notes for managers/Activity use actual records and initials rather than copied avatars.

## Key layouts

**Owner/Manager dashboard (R2c, 2026-10-26): approved reference composition.**

Use the three [approved dashboard PNGs](design-reference/r2c-dashboard/README.md), retaining the app shell and actual permitted records. This replaces the previous four colored KPIs, equal-height card rows and weekly line chart.

1. Five equal surface KPI tiles: **Approvals waiting · Price updates to apply · Open alerts · Open shorts · Expiring soon**. Each has label, big number, one-line breakdown and a small accent/amber/green dot; zero numbers are muted. The entire tile opens its destination. On phones use two columns, retaining the fifth value on the next row. R2d adds **On shift now** as a sixth equal surface tile only when Timesheets is enabled and the current dashboard role has access. A concrete branch counts unique open staff including prior unclosed shifts; aggregate selection asks for a branch. Module Off retains the original five tiles.
2. Desktop content has a 2:1 left/right split. Cards align at the top and size to their content; never stretch a short card. One 17px/800 card-title style, count pills and quiet one-line empty states apply throughout.
3. Left: **Approvals waiting** (six rows: linked product/code/category/supplier, type, price, protected margin, Approve/More or Review); **Recent invoices** (linked invoice, supplier, date, total, status); ranked **Purchases by supplier** for this month with the Decimal month total; **Purchases by week**, eight Monday–Sunday calendar weeks with this week highlighted.
4. New products show their first price; no empty old-price comparison. Price changes show actual old → new and percentage. Below-minimum sale requests show an amber margin and Review; their decisions retain the protected Approvals flow.
5. Right: **Price updates to apply**, **Alerts**, **Notes for Manager**, **Supplier balances**, **Activity** grouped by local day with 24-hour times. Price updates show their current target and first-price/previous-price context. Overdue balances are red.
6. Phone order: header and full-width primary, two-column KPIs, Approvals, Price updates, Alerts, Recent invoices, Supplier balances, Purchases, then Notes and Activity. Existing Returns, Arrived this week and Price changes this week are retained under **More operations**, never replaced by stock estimates.

Worker home retains My drafts, Needs review, Offers to confirm and Expiring soon, then Today's suppliers and open returns and My notes. Purchase charts derive posted non-voided purchases net of shorts, linked credits and corrections, Decimal until rendering, configured-zone periods and honest empty states. Never invent sales.

**Lookup:** centered column, max 880 px. White/surface search 56 px, radius 16, scan inside. AI-category chips: All, most-used categories, More. Calm result list with names/code at start, prices at end, offers as pills, selected blue tint. Product price **60 px**, offer pill beside. Read-only Dates and Last received are two quiet rows with small icon tiles: `Expires YYYY-MM-DD · Location`, close-date pill. **No tracking switch, date entry or Add in Lookup.** Current-location price/clearance/expiry only; no other store's prices/lots. Owner/Manager Edit opens the shared editor.

**Add/Edit product:** English name and pricing category required; Persian name, descriptions and category optional. Date tracking Yes immediately reveals a soft grey group in the same form: toggle, **Remind me [30] days before expiry**, current-location dates as white rows, inline Type/Date/Quantity/Add and optional lot. Edit/remove within this form. Save product and dates together. Dialog title/caption, round ×, small grey section headings and hairline footer with Neutral Cancel then main action.

**Date tracking:** retain quick-add product scan/name/code/barcode, date, current allowed location, Enter/Add, refocus, new-row pin/highlight and More for Type/Quantity/Lot/Note. Due soon/All dates/Removed segments. Product/reminder/stop semantics come from requirements §10.

**Invoice review:** use the R2 receiving composition above: five-column closed lines, one attached editor, sticky progress, details/charges/totals and a responsive original viewer. Save and close/Post invoice retain grouped missing requirements and local errors. No edit Undo. Posted number/status share the header with end actions; retained totals show Subtotal, Tax, Invoice total, Deductions and bold Payable. Original whole-page default, 25–400% zoom, page navigation, fit/rotate/download and unchanged evidence bytes remain available.

**Returns:** title/status together, creation/supplier/location subtitle and policy/next action at end. Pickup actual quantity per item, shortfall reason/disposition, locked saved pickup and separate authorized Correct pickup. Resolution groups clear item progress, credited/replaced/outstanding quantities. Policy about 640 px, summary and five numbered bold-title/one-sentence steps, no inner card, Download full policy and Close. Supplier memo defaults English and uses RM reference.

**Sign-in:** centered max 420 px surface card, own logo, Username, Password with show/hide, intrinsic Primary Sign in, help and Recent users row. Forced Choose a new password; no PIN. **Suppliers:** four useful summary cards; Last delivery/month deliveries/open returns navigate to exact scoped records; Balance is static without hover/pointer/glow. **Received:** one From/To range with Today/This week/This month. **Payables:** ledger Columns in title; atomic money/date/code and private monetary fields.

## Undo, validation and copy

**One dark ink capsule**, radius 14, white text, light-blue Undo and ×, at bottom inline end (right EN / left FA) for about **8 seconds**. A new eligible action replaces it; no stacks or +N. Reserve space above sticky actions and preserve keyboard reachability. Undo after eligible remove/stop/approve/reject/send/complete transitions, never field edit/autosave. Preserve scoped conflict-aware inversion and no legal/financial Undo.

Incomplete Save/Post/Send click opens **What's missing**: an amber box at top with a short list, each item linked to scroll/focus/highlight its field, and a red field message underneath. An edit clears only that field's error. Save as draft checks genuine draft requirements, not posting-only originals/review gates.

Sentence case, plain verbs, the same name in button/History and exact requirements §18 vocabulary. Optional labels use **Note (optional)**, never Optional note. Singular **1 unit** everywhere. Isolate Latin text, proper names, numbers, prices, codes, dates and units inside FA. Current-language name primary, other secondary, English fallback if Persian empty. Weighed approved/converted prices occupy separate /lb and /kg lines, without a leading dot. Read-only cost displays cents; stored/editable/computed cost retains four decimals.

## Documents and exact printing

Supplier-facing Return memo/Print order default **English only**, with separate per-document company settings. Internal picking lists and labels retain bilingual settings. Display language never rewrites signed original or financial snapshot.

- A4 is **210 × 297 mm**. Regular labels: **60 × 40 mm**, margins **10 mm**, gaps **4 mm**. Promo: **210 × 148.5 mm**, zero margins/gaps, exactly two per A4; black border **1.5 mm**, content/border inset **at least 5 mm**.
- Active Promo: black SPECIAL / ویژه band, huge offer, small regular price, both label names. Regular active-offer SPECIAL remains mandatory even when optional offer text is off. Unpromoted Promo prints approved regular price without an invented offer.
- Omit logo when label width is below **50 mm**; otherwise height at least **8 mm**, contained. Preserve codes/units/tax; no barcode or promotion-expiry additions. Grayscale preview is actual monochrome output.
- Return memo: store/address/**RM-0001**/date, supplier contacts, product/code/quantity/unit cost/expected credit, total and driver/store-staff signature/name/date. Never internal `demo-return-1` as supplier reference.
- Screen preview scales the whole page; physical geometry, calibration, page breaks and source evidence stay unchanged. Physical printer alignment remains a separate operator check.

## C6/C7 proof

Retain existing pricing/unit/domain checks. Add all Part 2 tests, twenty 3 MB photo migration/persistence, token-only components and ≥4.5:1 text contrast in both themes. Capture the 17 requested scenes in EN light, EN dark, FA, 900 px and phone, including real clearance/date/pickup/partial-resolution/What's missing states. Individually open each final capture beside all 14 bug notes and five retouches, recording mismatches honestly. C6/C7 are stacked without an intermediate approval stop; neither merges without later approval.

**Klead contrast adjustment (2026-10-11):** The supplied green text `#1A7F45` on `#E6F4EC` measures 4.4451:1, below the owner's mandatory 4.5:1. Use the smallest measured darkening, `#197D44`, giving 4.56258:1 with the same tint. Keep the original reference files unchanged and list this deliberate accessibility difference; all rendered pairs still require actual contrast proof. The separate dark Primary choice was subsequently resolved by the owner on 2026-10-12; use darker blue with white as specified above.

## C8 visual refinements (2026-10-12)

These targeted owner fixes supersede conflicting C6/C7 layouts. Klead fonts, tokens, semantic controls, accessibility and exact print geometry remain. Dark Primary is now resolved: **#2B59C3 with white** for filled buttons/blue KPI cards; **#7397F0** only for dark links/icons/selected tabs/focus rings.

- Put every list filter bar inside its list card, with filled controls. The white/hairline page exception still applies to genuine outside-card controls, never nested dialog Cancel. One end record chevron; an end expander only for actually omitted permitted columns. At 1440 give identifying names at least 240 px. Empty More slots keep Edit aligned; Products has 25 rows per page.
- Editor selects fill columns. Hairline above each Names/Pricing/Details/Date title. Add is 44 px aligned with fields; Type/Date/Quantity/Lot labels share a line. Date rows are centered dot/date/days-left/× with single spaces and past/reminder/later tones. Soft groups and white rows remain.
- Quick-add Product/Date/Location/Add wraps as a group; 44 px action, note gap below list. App minimum 100dvh, full-height sticky sidebar background; icon mode hides bare group arrows and uses short dividers.
- Labels grows with the page: no 560/480 px internal cap, header sticky below top bar, selection bar sticky bottom. Checkbox 48 px then flexible Product/Code/Offer/end Price, no empty gaps. Every row stays in its card at 390/900/1440.
- Orders header/value columns align; numbers at end, total below Before-tax column above actions. Filled fields. Currency minimum 2 / maximum 4, trim zeros only after second; 1.5525 is not rounded away in read-only/printed costs. Unit prices are $4.99/lb. Whole-case display does not rewrite quantity evidence.
- Product page uses header chips/actions, three responsive cards, then titled full-width sections. Money card/fields stay private; empty section is one muted line. Last received has a separator/date/source. No floating cost/status/unit fragments.
- Alerts full width, compact date reminders. Returns title/link matches other card headers. Date tones amber before expiry/red after. Purchase bars accent or measured 3:1 track contrast. Stop offer in More; no cell gap; quiet empty suggestion. Lookup selection tint only/same inset, Taxable neutral. Company swatches and current logo/Replace.
- Change price uses existing dialog/choices/fields; sale/new-regular exact copy from requirements. Scoped retail choices, dates, label checkbox, live plain summary, neutral Cancel and one primary action. Margin amber/acknowledgement, below cost red/reason. Sale large plus regular comparison; request amber beside current charge. No new font/colour scheme or copied reference data.

**E3, planned:** specified phone tables become compact name/translation at start, key value at end, end chevron and one muted secondary line; Labels keeps its checkbox. New screens at 390/430 EN/FA, 44 px actions. Manifest branding is configured company logo/name. This does not claim C8 already implements the E3 conversion. All stages keep visible focus, role-private fields and actual 4.5:1 text contrast.

## E1 People, setup and location authority (2026-10-12)

Keep Klead tokens, Manrope/Vazirmatn, borderless cards, shared controls, actual 4.5:1 contrast and exact printing geometry unchanged. E1 replaces role authority, not the visual system. People and the location dashboard reuse the existing Card, FilterToolbar, styled Select/multi-selection/Checkbox, Field, DialogActions and linked validation. No native controls, new palette or stretched numeric fields.

People list/Add/Edit follow requirements §16 and screens. Setup code is a protected successful result shown once, with a labelled copy action; never expose codes in list rows, recent users or History. Password then privileged passkey/authenticator setup uses the existing bounded sign-in card and plainly marks simulation. Configured role labels and names remain bilingual; no borrowed avatars or sample names.

The location picker distinguishes All my locations from All locations, and any write requires a permitted concrete location. Keep existing account placement/Demo menu; switching users changes real scoped capability views. Branch Supervisor dashboard contains operational cards only, with no invented financial substitute KPI and no unimplemented E2 task card. Owner/Manager retain the exact existing company-dashboard grid.

Role-private columns never enter Columns/details/accessibility text/print/export. Own pending approval cards are read-only for Branch Supervisor. The sale-cost delivery-hold checkbox is independent of the Owner/Manager price decision. Retain Floor Worker label template creation and calibration as Labels operations rather than Company Settings.

Exact sign-in hint label: **Fresh demo password** / **گذرواژهٔ دموی تازه**. It describes the configured fresh/reset fixture default, not a migrated person's current password. Preserve custom/migrated passwords and never show their value. Exact personal-notification stale/permission error: **This notification is no longer available. Open its list again.** / **این اعلان دیگر در دسترس نیست. فهرست آن را دوباره باز کنید.** Exact return-setting explanation: **Pickup records a pending claim. Only an Owner or Manager posts confirmed credit.** / **جمع‌آوری یک ادعای در انتظار ثبت می‌کند. فقط مالک یا مدیر اعتبار تأییدشده را ثبت می‌کند.** Exact Settings denial: **Only an Owner or Manager can change Settings.** / **فقط مالک یا مدیر می‌تواند تنظیمات را تغییر دهد.**

Keep the generic Undo capsule at about 8 seconds with hover/focus pause, separately from the existing 10-second note-author Edit window. Public read models cannot carry or expose a full authority snapshot; shared controls use current provider capability affordances and fresh private-source queries for protected values.

New People/picker/dashboard/setup states retain existing English/Persian phone rules at 390 px; E3 adds the specified 430 px checks/list-row installation work separately. E1 test/screenshot statuses remain Planned until actual proof; do not represent emulated width as a physical installed phone.

### E1 storage failure copy

Use exactly: “Browser storage could not be read or updated. Your original data is retained. Allow browser storage, then reload.” Persian: “فضای ذخیره‌سازی مرورگر قابل خواندن یا به‌روزرسانی نیست. داده‌های اصلی شما حفظ شده‌اند. ذخیره‌سازی مرورگر را مجاز کنید، سپس صفحه را دوباره بارگذاری کنید.” Preserve unreadable original data; do not promise a seed fallback, in-memory edit or Reset fixes an uncommitted write.

### E1 protected note editing messages

Use the configured built-in notebook title **For managers** and the action **Notify managers** (C9 supersedes the former Supervisor-role wording). Branch Supervisor unread counts use `notes.status_manage`. Reuse the existing translated error meanings: **Only the author, Owner or Manager can edit this note.**; **The ten-second edit window has ended. Ask an Owner or Manager to edit this note.**; **This note can no longer be edited. Ask an Owner or Manager to review it.** Author-window and retained-correction rules remain independently enforced.

### E1 Reset demo confirmation

Use exactly: “Restore the fictional business data and the six demo people. People changes and business changes made in this browser are cleared. Your preferences and language stay the same.” Persian: “داده‌های کسب‌وکار خیالی و شش کاربر دمو بازیابی می‌شوند. تغییرات کاربران و کسب‌وکار این مرورگر پاک می‌شوند. تنظیمات شخصی و زبان شما حفظ می‌شوند.” Only explicit Reset changes the People directory; normal migration preserves it.

## E2 task and notification presentation

Keep every Klead Hard rule and token unchanged. Price updates is an operational list/detail using the shared FilterToolbar, DataTable, Date range, Checkbox, Dialog, What's missing and sticky action bar. No visible native checkbox/select/date/file controls. Keep register and print confirmations separate, bounded reason fields and intrinsic actions; do not stretch short numeric reminder settings. Price/offer/time/code fragments remain atomic and isolated in Persian; current-language product name is primary and the other language secondary.

Pending uses amber where it means outstanding staff work; Done uses green; Cancelled grey. A Sale remains C8's Sale treatment. Last-day preparation clearly says tomorrow, not a false current price. At most four KPI cards, with Price updates to apply a normal operational card. Role-private data stays absent from DTOs, tooltip/a11y text, Columns, expanded details and exports. No copied avatars or invented business names/statistics.

Canonical additional copy (interpolate real product/store/price/time values, including localized plural rules):

| English                                                                                  | Persian                                                                            |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Price updates                                                                            | به‌روزرسانی قیمت‌ها                                                                |
| Price updates to apply                                                                   | به‌روزرسانی قیمت‌های قابل اجرا                                                     |
| Changed on the cash register                                                             | در صندوق فروش تغییر داده شد                                                        |
| New label printed                                                                        | برچسب جدید چاپ شد                                                                  |
| Print label now                                                                          | چاپ برچسب اکنون                                                                    |
| Add to label waitlist                                                                    | افزودن به فهرست انتظار برچسب‌ها                                                    |
| No label needed                                                                          | نیازی به برچسب نیست                                                                |
| Reason                                                                                   | دلیل                                                                               |
| Mark as done                                                                             | علامت‌گذاری انجام‌شده                                                              |
| Print labels                                                                             | چاپ برچسب‌ها                                                                       |
| Pending                                                                                  | در انتظار                                                                          |
| Done                                                                                     | انجام‌شده                                                                          |
| Price changed                                                                            | قیمت تغییر کرد                                                                     |
| Mark all as read                                                                         | علامت‌گذاری همه به‌عنوان خوانده‌شده                                                |
| Sale ends after today: back to ${{price}} tomorrow                                       | حراج پس از امروز تمام می‌شود: فردا بازگشت به ${{price}}                            |
| {{location}} has {{count}} price updates waiting                                         | {{location}} تعداد {{count}} به‌روزرسانی قیمت در انتظار دارد                       |
| Earlier changes                                                                          | تغییرات قبلی                                                                       |
| No price updates                                                                         | به‌روزرسانی قیمتی وجود ندارد                                                       |
| No notifications                                                                         | اعلانی وجود ندارد                                                                  |
| Store progress                                                                           | پیشرفت فروشگاه‌ها                                                                  |
| Why it changed                                                                           | دلیل تغییر                                                                         |
| Decided by                                                                               | تصمیم‌گیرنده                                                                       |
| Effective from                                                                           | اجرا از                                                                            |
| Did the labels print correctly?                                                          | آیا برچسب‌ها درست چاپ شدند؟                                                        |
| Price update reminders                                                                   | یادآوری به‌روزرسانی قیمت‌ها                                                        |
| Notifications                                                                            | اعلان‌ها                                                                           |
| Remind after (hours)                                                                     | یادآوری پس از (ساعت)                                                               |
| Alert Owner and Manager after (hours)                                                    | هشدار به مالک و مدیر پس از (ساعت)                                                  |
| Allow Floor Workers to mark tasks done                                                   | اجازهٔ انجام‌شده کردن کارها برای کارکنان کف فروشگاه                                |
| A register confirmation is still required.                                               | تأیید تغییر در صندوق فروش همچنان لازم است.                                         |
| Confirm that the label was printed.                                                      | تأیید کنید که برچسب چاپ شده است.                                                   |
| Add a reason.                                                                            | یک دلیل اضافه کنید.                                                                |
| This price update has changed. Open it again.                                            | این به‌روزرسانی قیمت تغییر کرده است. آن را دوباره باز کنید.                        |
| The price in the app changes right away. Confirm the cash register and shelf label here. | قیمت در برنامه بلافاصله تغییر می‌کند. صندوق فروش و برچسب قفسه را اینجا تأیید کنید. |
| No price updates match these filters.                                                    | به‌روزرسانی قیمتی با این فیلترها پیدا نشد.                                         |
| No pending price updates.                                                                | به‌روزرسانی قیمت در انتظار وجود ندارد.                                             |
| Back to Price updates                                                                    | بازگشت به به‌روزرسانی قیمت‌ها                                                      |
| Print the new label, or choose No label needed and add a reason.                         | برچسب جدید را چاپ کنید، یا «نیازی به برچسب نیست» را انتخاب کرده و دلیل بنویسید.    |
| Use a reminder time above zero and a later Owner and Manager alert time.                 | زمان یادآوری باید بیشتر از صفر و زمان هشدار مالک و مدیر دیرتر باشد.                |

Labels referenced from a task retain current Regular/Promo template geometry and actual print behavior. A queue/preview is not a physical print; confirm only the genuine current preparation, and retain successful output evidence if another check fails. This stage builds in-browser personal notifications only, with no browser push permission prompt.

## E3 phone rows, installation and safe update presentation

The specified seven phone list families now use Lookup-style compact rows, superseding Hard rules' general cards-below-760 wording only for those families. Use Klead surface, typography, status tokens and dividers; identifying current-language name/translation at start, key value at end, one muted secondary line and one end chevron. Labels keeps its custom checkbox at row start. Do not show redundant Product/Details/Action labels or isolated chevrons. Preserve independent row/menu/checkbox/expander keyboard targets. All private-field projections and wider table rules remain.

Check actual line fragments and inner panel/page overflow at 390/430 in both directions/themes. No word breaks, sideways tables, duplicate account controls, scrolling sidebar or stretched numeric fields. Manifest icons use supplied company logo on a legible background, never the reference logo. Standalone and No connection use the same configured theme/typography with reduced motion/focus supported. Offline is an availability page, not a fabricated signed-in screen.

Additional canonical copy:

| English                                            | Persian                                              |
| -------------------------------------------------- | ---------------------------------------------------- |
| No connection                                      | اتصال برقرار نیست                                    |
| Reconnect, then try again.                         | دوباره متصل شوید و تلاش کنید.                        |
| Try again                                          | تلاش دوباره                                          |
| Update available                                   | به‌روزرسانی آماده است                                |
| Update app                                         | به‌روزرسانی برنامه                                   |
| Finish or close your current work before updating. | پیش از به‌روزرسانی، کار فعلی را تمام کنید یا ببندید. |

Update controls live only in the small Demo menu. They never interrupt a real pending operation or dirty editor; retain the current app until explicit safe activation. This presentation adds no copy claiming that email, a register, another phone, a real passkey or a production server has synchronized.

## C9 price, list and note presentation (current owner contract)

These rules supersede conflicting earlier presentation and note wording. Match the owner’s Prices, Notes and Lists pictures using the existing Klead tokens and components, without importing their HTML. Settings is deferred, except that notebook management moves entirely to Notes.

- Use one shared selling-price renderer in Products, Labels, Lookup results and detail, Product, Prices by store, Offers and Price updates. The bold current amount follows the grey struck regular amount on one unbroken line, only when the actual sale price is lower. Weight prices retain separate main/secondary unit lines, both end-aligned; price snapshots retain their original effective amounts rather than using today’s live price. Read-only unit costs show cents; storage, editing and calculations retain four decimals.
- Tables align Price to the end. Offer is its own start-aligned dot-and-words column: “Sale · ends Oct 28”, “Sale · no end date”, “2 for $7.00”, “Sale requested · $7.99”, or “Paused during sale”, interpolating genuine terms. Status contains only approval status. Phone rows put the price at the end and offer text below. Labels columns are checkbox 52 px, flexible Product, Product Code 140 px, Offer 240 px, Price 180 px; adapt without overflow.
- Product sale detail shows the large charge and “Sale · 19% off”, the regular comparison, then a grey Ends/Stores/Started/After the sale panel and Change sale/End sale now. Under its hairline retain actual regular-price calculation provenance and Last received. Show both sale-price and regular-price margins only to permitted roles. Lookup keeps its 60 px charge, Sale pill, “Before tax · Taxable”, and one regular-price/end-date line. Use real values and existing localized dates.
- Every list filter bar lives inside the list card, 20 px from its edges. Its controls, including the entire segmented track, are 40 px high and share a centre line; selected segment buttons fit inside that track. Use 12 px wrapping gaps. Search/segments come first, then dropdowns, then chips; count and Columns stay at the end. Apply to Price updates, Date tracking, Products, Labels, Received, Returns, Suppliers, Orders, Payables, Offers, Branch requests and History. Product and Label boolean filters are chips, with white/hairline resting and blue-tint selected treatment. Show Clear filters only after a genuine filter change. Phone filter controls retain the owner’s specific 40 px filter-bar height; ordinary phone text actions remain 44 px.
- Notes use Open / Done / All segments and a “Not seen by me” chip. Explicit footer actions below a hairline replace the hidden Mark seen menu. “Mark as seen” becomes a disabled green-check “Seen by you”; “Mark done” or “Mark ordered” uses current status permissions. Seen receipts record each reader and time in order, with “Not seen yet” before the first. More than three readers use “and 2 others” with a full tooltip/tap disclosure. Done/Ordered records actor and timestamp in green, plus a plain Reopen link. Open is blue, Seen grey and Done/Ordered green. Eligible status and receipt actions use the existing eight-second Undo, separately from the ten-second author edit window. Status-enabled custom notebooks follow the same presentation and their existing ACLs.
- New notebook, Edit notebook, Archive, Restore and Show archived notebooks belong to Notes, not Settings. The built-in former “For Supervisor” tab becomes “For managers”; configured E1 person and role labels replace legacy demo-role wording. “Branch Supervisor” remains.
- Branch request rows show bold reference, item count/name below, From → To, dot-and-words Status, Date and one end chevron. New request puts Ask this location and Deliver to side by side, with one Items section and the combined field “Add a product, or type an item that isn’t in the catalog”. Footer Cancel / Save as draft / Send request follows a hairline with 12 px gaps and end alignment.
- App actions and session changes retain shell chrome, never a transient sign-in layout. Protected content must still be cleared immediately when authority is invalidated. Show only a thin progress bar under the top bar after 300 ms; the first-start loading card also waits 300 ms. Apply saved theme/background/color-scheme before app code, including sign-in/lock/loading. Genuine final sign-out, lock and access denial retain their existing authority behavior.

Product uses a 3:2 Price/Cost desktop row with Dates spanning the row below, and one column on phones or without private cost. Its charge uses named 44/48 typography tokens at weight 800 and 16 px content gaps; Lookup retains 60/60. Regular comparisons stay visibly struck through inside the shared renderer. End sale now is plain danger-red text with the existing confirmation.

C9 proof includes Chromium and WebKit dark-theme frame/no-reload checks at a non-localhost address. **WebKit runs only the new no-reload test**, not the existing browser suite. Keep existing Chromium projects, workers, retries and skips. Capture the requested requested scene families in EN light, EN dark, FA and phone, compare against the three supplied pictures and record every remaining difference honestly. Documentation is a contract, not a claim that these checks have run.

## Foundation rules (S1, 2026-10-19 — current owner contract)

These rules replace any earlier per-PR wording that conflicts with them. The code lives in `prototype/src/foundation.css` (loaded last) plus a few shared components. **Do not restyle these parts in page stylesheets.** If a page needs something new, add it to the foundation and use it everywhere.

1. **Tables.** Use `DataTable`, except for the dedicated five-column receiving line table specified above. Every shared row has the same rhythm: 12px cell padding, 16px at the first and last cell, header and values aligned the same way. Numbers, money and dates-as-numbers are right-aligned with tabular figures. Never set a cell's padding to 0 to make room. Give phones a `phoneList` (name, value, secondary) so rows stay readable.
2. **Blue means you can open it.** Product, supplier and invoice names that open a page are accent blue (`--link-text`); use `a.entity-link` for new links. Plain text stays ink.
3. **Empty values say so.** Use `<NotAdded />` or `<LtrValue value=… />` for anything that was never entered ("Not added" in muted italics). Use "—" only in table columns that mean "none" (for example no offer).
4. **Fields look editable everywhere.** Inputs, text areas and selects have a visible border (`--field-border`), including on grey panels. Errors outline the field in red and say how to fix it. A wrong password is cleared and focused.
5. **One item, one box.** Things that belong together in a list (queue requests, Seen/Done steps, rule choices) sit in one `list-box` with a hairline border and 16px padding.
6. **Tabs and filter segments never wrap.** They scroll sideways on narrow screens. A choice inside a table cell (such as an invoice line decision) may wrap so its full text stays visible.
7. **KPI cards line up.** Label row, number row, detail row; numbers sit on the same line whether or not a card has an arrow button.
8. **Detail lists** use `dl.detail-grid` (label above value, auto-fit columns).
9. **Detail pages** start with a `back-link` ("← Back to …") above the page title, never a loose button beside it.
10. **Status records show who and when** in one line: "Demo Richmond Hill Supervisor · 2026-10-19 14:22".
11. **Never a blank screen.** Loading keeps the app frame visible; never show an empty page between pages.
12. **Colors only from tokens.** New colors go into `klead-tokens.css` for both light and dark; `klead-tokens.test.ts` fails otherwise.
13. **One list for alerts.** All alerts sit in one list of `list-box` rows (product, one-line summary, category label). Details open on click; short facts stay on the row.

## R2e B1 — Numeric header captions (current)

Numeric table captions and values share their logical end edge; text columns share the start edge. A sortable heading contributes no extra inline padding, and its indicator precedes an end-aligned caption so sorting preserves the caption edge. Use 12 px inner cell padding for the 24 px intercolumn gap, common header baselines and vertically centred single-line row cells. **Column titles (Ali, 2026-11-30):** every title in a header row sits on one centre line (sortable and plain titles alike), and a hairline divider runs under the title row. A text column that follows a number column starts 40 px after it (`--table-number-gap`), so a right-aligned title is never read as its neighbour's. The table reserves that space only when every visible column still fits (`data-number-gap`); a tight card, such as the import preview dialog or a narrow dashboard card, keeps the normal 24 px gap rather than hiding or squeezing a column. A column that only holds row controls (Edit, ⋯, chevrons) has no visible Action/Actions/Details title; the title stays for screen readers. A title that names real content, such as Returns' Next action, stays visible. `tests/table-titles.spec.ts` measures all four rules on every list page in English and Persian at 1440 and 1000 px. Receiving quantities/costs/totals and invoice batch review follow the same rule. The batch review header has an opaque surface, a hairline divider and ordinary first-row top padding.

Numeric captions remain interface text: inherit the bundled interface face (Vazirmatn for Persian), while numeric data retains Manrope/tabular figures. Words such as Loading, Unavailable or Needs review inside a numeric value cell use the shared `ui-numeric-caption` contract. Do not rely on the host's Arabic fallback font or widen the alignment budget to accommodate it.

FitText may opt into an intrinsic preferred inline size for a fitted name beside nonshrinking quantity metadata. Reuse its existing loaded-font measurement and 4 px glyph reserve; flex shrink still bounds the visible name, and its full original title remains available. This keeps short names and quantities adjacent without changing default FitText consumers.

R2e B2 quick filters use one reversible `FilterChip`, with `aria-pressed`, an accent selected state and a small check whose width is reserved while unselected. Space, Enter and another click toggle the same boolean. Received date presets can likewise be cleared by choosing the selected preset again. The shared selected treatment applies both inside and outside filter toolbars.

R2e B3 shared switches keep a neutral track and a hairline border while Off, with the existing white thumb; On keeps the accent fill. The border replaces one pixel of padding rather than increasing the track's outside size or changing thumb travel.

R2e B4 modal action feedback is a short secondary-text footer status with Undo; dark toasts are page-level only. Defer the page toast and pause its remaining Undo display budget while a modal is open. Closing the modal resumes that same remaining budget at the page's bottom-end corner. Never portal a dark toast into a dialog body or footer.

R2e B5 supersedes C9's 40 px list-filter frame: controls, search and whole segmented tracks are 44 px and share a centre line. Reserve count/Columns at the first row's logical end while filters wrap in the available start-side space; allow a separate end-group row only at phone widths. Keep 12 px gaps and the existing card inset.

R2e B6 notes/descriptions use the shared automatically growing textarea, starting at two lines, bounded to six with internal scrolling and no manual resize handle. Native textarea children of Field use it automatically; BufferedTextarea retains the typing buffer on top of it. Receiving addresses retain their existing four-line cap/reserved layout. Logical width and loaded fonts trigger refitting without losing typed text or the caller's ref.

## R2e E — Maker identity

Use the supplied unmodified Klead files under `prototype/public/brand/klead/`; never redraw or stretch lettering. Maker identity is secondary to the configured store. Auth footers use the supplied mark in light theme and white logo in dark theme; About uses the full theme-appropriate logo. Preserve aspect ratio with contained images and at least a key-ring's width of surrounding clear space (the shared maker logo wrapper reserves 12px). Existing text/spacing tokens style the attribution; maker assets retain their approved colors. Staff print attribution is small plain text and follows the document language. Shelf/promotion labels have none.

## R2f R0.1 — Peer control rows (current)

Use shared ControlRow / `.ui-control-row` for 44 px page peers, or its small 40 px variant for in-card action rows. Grid compositions use `.ui-control-row-grid`; labelled field/action pairs bottom-align with `.is-field-row`. Whole segmented tracks share the row height, have no bottom margin and centre themselves. Their inner buttons fit inside the track. Icon widths may follow the approved composition; heights match the adjacent field/action. Shared quick-filter chips are 44 px.

R2f R0.2 supersedes S1's 16 px outer table inset: first/last column content and row dividers now meet the card's content edges. Keep the existing 12 px inner-cell spacing, shared numeric logical end alignment and zero inline padding on sortable captions. Dedicated receiving/posted/batch tables use those same outer edges.

R2f R0.3 number groups use the shared label/value/note three-row grid, with values baseline-aligned across different font sizes. NumberStat contributes contents to those shared tracks, with optional explicit column placement for arrows/dividers. Approved typography tokens hold 17 px approval values / 26 px primary price, and 36 px weight-Lookup price / 18 px unit/package values. Reuse existing weights and colours; ordinary Lookup keeps its existing typography.

R2f R0.4 composed CardHeader / `.ui-card-header` reserves a 44 px heading row, with or without actions. Use `.ui-card-row` for equal-height neighbouring cards. Approved Timesheets masonry departments are independent-height cards with the reference's compact baseline-aligned title/count header; the screenshot takes precedence over applying the paired-card contract to that masonry layout.

R2f R0.5 data-column values use plain text with existing semantic colour when needed, rather than padded pills. Shared ColumnValue provides token-based pending/danger/muted text without changing the text edge; genuine status badges retain their existing role.

R2f R0.6 icons beside title/subtitle copy centre on the complete two-line block using shared IconText / `.ui-icon-text`, with a nonshrinking icon and a two-line copy grid. Reuse the caller's approved icon size and semantic treatment.

R2f R0.7 keeps the approved alignment scan's strict limits: peer centres and column glyph edges within 1.5 px, heights within 2 px, with logical start/end in RTL. Use only the scene-specific semantic exception registry, each with its reason and use count; no whole-screen/table/numeric-column waiver. Number baselines, full two-line icon centres, paired-card title/height tracks and plain values are also measured. Tests must prove shifted-geometry negative controls fail and restoration passes.

## R2f D1 — Department sheets

Department cards follow the approved independently sized masonry composition, including compact baseline headings rather than the general 44px neighbouring operational-card header. Card padding is 20/20/12px (phone16/16/8); column gap20; row columns are free name /60/60/48/28px with8px gaps and56px minimum height. The 28px-wide contextual menu retains a44px height and separation from time fields. Plain Add person starts at the same content edge as names. Time fields retain field tint; focus/Now use existing accent/focus tokens. Use shared ControlRow and bounded popover APIs, with the approved56px popup minimum and6px gap. Notes starts at72px, grows to six lines and has no resize grip. Names, time headers and hours share their respective text/control edges in both directions.

## R2f D2 — Staff directory composition

Use the approved880px structured dialog with16px body gaps. Directory header/rows share40px avatar / flexible name (minimum180px) /120px department /140px login /36px menu tracks,16px gaps and14px-start/12px-end padding. Rows are64px minimum, field-tint boxes with8px between them. Avatar40px; row menus36px square standalone icons. The inline add form has16px field-tint padding and12px gaps; its Cancel/Add actions use the shared small40px row, as the approved source, while the top toolbar and footer remain44px. At640px and below, toolbar controls stack at full width with10px gaps, column captions hide, row tracks become40px /flexible name /36px, and department/login occupy separate rows below the name. Keep dialog scrolling bounded rather than forcing this window full-screen.

## R2f D3 weight Product editor

Match `design-reference/r2f/weight-product-*` and its approved source: an 860px bounded dialog, Names, 44px Each/By weight segment with helper, Pricing category plus cost/unit row, accent-tint real price/rule card, fixed-size package table and live New size row, then category/supplier. The card uses canonical lb prominently and kg beneath as in the approved D3 reference; ordinary catalog display settings elsewhere remain configurable. Package columns use plain end-aligned codes/barcodes/prices and In-store below generated barcodes. Phones expose size/price/actions above barcode; actual codes remain available in the normal package destination. Details not present in the illustration remain in the existing More details section, including guarded dates and descriptions.

Only successful outer Save assigns codes/barcodes. Pending prices and pending archive rows are explicit. Keep the active input/action anchored during typing, cost-unit switches, How sold changes, package additions and archive staging; reuse the receiving scroll-anchor and reserve the dialog/content frame to avoid centering or scroll-clamp movement. The strict shared R0 alignment audit has no D3 exception.

### R2f D4 — weight Lookup composition

Use the central weight-Lookup 36 px amount and 18 px unit tokens; secondary unit/tax context uses body text. Package boxes use field tint, shared menu radius, a 36 px package icon and genuine size/code/end price; two desktop columns become one on phone. Lookup product header peers consume the shared 44 px control-row contract. The approved phone places those actions after the bilingual title/metadata.

### R2f D5 — compact location facts

By-location expiry stays plaintext using the shared column-value alignment, amber only when actually due soon. Different approved location prices use amber text/dot. Phone comparisons have exactly two logical lines without duplicated captions.

## R2f D7 — Dashboard compositions

**PR 29 (Ali, 2026-11-20), supersedes the conflicting parts below:** every Dashboard list (Approvals, Recent invoices, Price updates, Alerts, Notes, Supplier balances, Activity) shows its newest **3** items, then one thin full-width **Show all (N)** bar (44 px, soft surface, blue text and arrow) at the bottom of its card that opens the full list; an empty list's bar names its page ("Open price updates"). Card headers carry no View all link. Every gap between Dashboard cards and tiles is **24 px** from 760 px (phones 16 px); short cards fit their content, and only the purchase pair stretches when side by side. Supplier names in Recent invoices are blue links. Activity shows YYYY-MM-DD, or the 24-hour time for today. Review is a filled tint button and Approve the filled primary; no outlines.

`SummaryTile` may opt into two raw wrapping caption lines; existing one-line callers retain FitText. Dashboard uses shared card-header/card-row contracts and `--font-size-weekly-stat` (24 px) for weekly counts. Purchase cards stretch only when they share the same grid row (the existing two-column purchase layout starts at 1101 px); stacked purchase cards and every unrelated card retain content height. Dashboard tiles use two columns below 760 px, three from 760–999 px, and the approved six-tile row from 1000 px when Timesheets is enabled. The intermediate columns preserve complete bilingual words and at most two actual text lines without fitting or ellipsis. A centred Approve/Review label is measured through its actual fixed decision group for the Actions column; peer control heights/centres, shifted group edges and numeric glyph edges remain checked. No global Actions or numeric-column exclusion applies.

Dashboard explicitly sets the shared table column `desktopMinWidth` to 160 px; other desktop name/product/supplier columns retain their 240 px default. Fixed Type/Price/Margin/Actions widths remain exact and the real full approval destination retains omitted narrow-width facts.

### R2f D8 — compact return records

Returns uses fixed reference/supplier/date/status/action tracks and a flexible two-name Items track. Phone record boxes use shared field tint/menu radius, 8 px separation, compact heading/status, one metadata line and separated next action. Phone search/select/segment filters occupy the full content width. Hidden financial fields never supply custom phone slots or record links. Tablet selected columns scroll within the card.

### R2f D10 request composition

The 880px request form uses shared fields/selects/buttons, a thin-divider list and no grey item cards. Quantity, Unit and bin occupy one 44px control row and share a centre line. Inline note/Edit and case-pack metadata disclosures are deliberate 24px text controls, registered by exact semantic selectors in the R2f alignment helper; the actual note editor uses shared auto-growing text and 40px Done. The owned product-search popup preserves full field width. Its genuine free-item action uses intrinsic two-line height (minimum 56px), 8px × 12px padding and a 32px round plus centred against the complete copy. The strict C5 validator qualifies this composition from its actual route, fields, query, captions and geometry; action semantics remain intact. No blanket control-size exceptions apply.

### R2f approved weight unit-label exception

The approved R2f weight presentations override the earlier Latin-unit display convention for their localized labels: FA uses گرم, کیلوگرم, پوند and اونس. Reuse the shared `massUnitLabel` formatter, opt-in `unitLanguage` on the shared selling-price presentation and `MassSize` for a quantity with its localized label. Canonical g/kg/lb/oz codes, entered precision, Decimal conversion/rounding and all monetary values remain unchanged. Ordinary UnitSize and price renderers retain their existing Latin-unit default outside this opt-in contract. New-size unit selectors keep the approved Latin option codes.

Receiving's retained English product-name display uses `--font-en-bilingual` in both interfaces so Latin letters, spaces and punctuation have stable Manrope metrics, with bundled Vazirmatn for actual Persian characters. Keep the existing single-line ellipsis, full title and table geometry.

Receiving product names use the shared bounded text fitter to render an exact single-line prefix within the name's actual flex box, rather than leaving hidden full-text glyphs outside that box. Keep the complete original name in its native title and in the disclosure's accessible label, followed by the existing check count. Refit after font loading and resizing; preserve all numeric column widths and gaps.

The original-viewer subtitle reserves separate nonshrinking separator/page-count groups beside a bounded fitted filename. Keep the exact complete filename in its native title and visually hidden readable text; the decorative visible prefix is aria-hidden. The fullscreen description announces the complete filename and count. Title/actions share the available header width without overlap; Expand/Hide remain32px and the document toolbar remains44px.
