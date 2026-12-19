import { expect, test, type Page } from "@playwright/test";
import { setLanguage, signIn } from "./helpers";

/**
 * Column titles must read as belonging to the values beneath them, on every
 * list page, in both languages, at the widths Ali reviews on.
 *
 * 1. All visible titles in one header row share one centre line.
 * 2. Each title starts (text) or ends (numbers) on the same edge as its values.
 * 3. A number column and the text column after it are at least 36 px apart,
 *    so a right-aligned title is never read as the neighbour's title. A
 *    narrow card without room keeps the normal gap; at 1440 px all have room.
 * 4. A column of row controls has no visible "Action"/"Details" title.
 */
const pages = [
  "dashboard",
  "invoices",
  "received",
  "returns",
  "labels",
  "expiry",
  "products",
  "offers",
  "suppliers",
  "payables",
  "history",
];

async function measureTitles(page: Page, requireNumberGap: boolean) {
  return page.evaluate((requireNumberGap) => {
    const failures: string[] = [];
    const rtl = document.documentElement.dir === "rtl";
    const visible = (element: Element) => {
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return (
        box.width > 1 &&
        box.height > 1 &&
        style.visibility !== "hidden" &&
        !element.closest(".sr-only")
      );
    };
    /** Painted content of a cell: glyphs, controls and dotted/boxed badges.
     * Titles are measured by their glyphs only, never by a sort button's box. */
    const contentBox = (cell: Element, glyphsOnly = false) => {
      const rects: DOMRect[] = [];
      const range = document.createRange();
      const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement!;
        if (!node.textContent?.trim() || !visible(parent)) continue;
        const badge = parent.closest(".ui-badge");
        if (badge && cell.contains(badge)) {
          rects.push(badge.getBoundingClientRect());
          continue;
        }
        range.selectNodeContents(node);
        rects.push(
          ...Array.from(range.getClientRects()).filter((r) => r.width > 0),
        );
      }
      if (glyphsOnly && rects.length) return union(rects);
      cell
        .querySelectorAll("svg, button, input, img, [role=checkbox]")
        .forEach((item) => {
          if (visible(item)) rects.push(item.getBoundingClientRect());
        });
      if (!rects.length) return null;
      return union(rects);
    };
    const union = (rects: DOMRect[]) => {
      return {
        left: Math.min(...rects.map((r) => r.left)),
        right: Math.max(...rects.map((r) => r.right)),
        top: Math.min(...rects.map((r) => r.top)),
        bottom: Math.max(...rects.map((r) => r.bottom)),
      };
    };
    const tables = Array.from(
      document.querySelectorAll(
        ".ui-data-table:not(.is-phone-list) > table, .ui-data-table:not(.is-phone-list) table",
      ),
    ).filter((table, index, all) => all.indexOf(table) === index);
    let measured = 0;
    for (const table of tables) {
      const header = table.querySelector(":scope > thead > tr:last-child");
      if (!header || !visible(table)) continue;
      const name =
        table.closest(".ui-data-table")?.className.split(" ").at(-1) ?? "table";
      const titles = Array.from(header.children) as HTMLElement[];
      const rows = Array.from(
        table.querySelectorAll(":scope > tbody > tr"),
      ).filter((row) => row.children.length === titles.length && visible(row));
      if (!rows.length) continue;
      measured += 1;
      // The wider gap applies whenever every visible column still fits; a
      // tight narrow card keeps the ordinary 24 px gap instead of hiding or
      // squeezing a column. At 1440 px every list has room for it.
      const numberGap = table.hasAttribute("data-number-gap");
      if (requireNumberGap && !numberGap)
        failures.push(`${name}: no room for the number-column gap`);
      const centres: { title: string; centre: number }[] = [];
      titles.forEach((th, index) => {
        const title = th.innerText.trim().replace(/\s+/g, " ");
        const box = contentBox(th, true);
        if (th.classList.contains("table-actions")) {
          if (
            box &&
            /^(Action|Actions|Details|عملیات|اقدام|جزئیات)$/.test(title)
          )
            failures.push(`${name}: visible "${title}" over row controls`);
          return;
        }
        if (!box) return;
        centres.push({ title, centre: (box.top + box.bottom) / 2 });
        const end = th.classList.contains("numeric");
        const physicalRight = end !== rtl;
        const values = rows
          .map((row) => contentBox(row.children[index]))
          .filter(Boolean) as NonNullable<ReturnType<typeof contentBox>>[];
        if (!values.length) return;
        const edges = values.map((v) => (physicalRight ? v.right : v.left));
        const valueEdge = edges.sort((a, b) => a - b)[
          Math.floor(edges.length / 2)
        ];
        const titleEdge = physicalRight ? box.right : box.left;
        if (Math.abs(titleEdge - valueEdge) > 2)
          failures.push(
            `${name}: "${title}" is ${Math.round(titleEdge - valueEdge)} px off its values`,
          );
        const next = titles[index + 1];
        if (
          numberGap &&
          end &&
          next &&
          !next.classList.contains("numeric") &&
          !next.classList.contains("table-actions")
        ) {
          const nextBox = contentBox(next, true);
          if (nextBox) {
            const gap = rtl
              ? box.left - nextBox.right
              : nextBox.left - box.right;
            if (gap < 36)
              failures.push(
                `${name}: "${title}" is only ${Math.round(gap)} px from "${next.innerText.trim()}"`,
              );
          }
        }
      });
      const lines = centres.map((c) => c.centre);
      if (lines.length > 1 && Math.max(...lines) - Math.min(...lines) > 2)
        failures.push(
          `${name}: titles sit on different lines (${centres
            .map((c) => `${c.title} ${Math.round(c.centre)}`)
            .join(", ")})`,
        );
    }
    return { measured, failures };
  }, requireNumberGap);
}

for (const language of ["en", "fa"] as const)
  for (const width of [1440, 1000])
    test(`Column titles line up with their values: ${language} ${width}px`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== "desktop", "Desktop tables only");
      test.setTimeout(180000);
      await page.setViewportSize({ width, height: 900 });
      await signIn(page, "Owner");
      await setLanguage(page, language);
      const failures: string[] = [];
      let measured = 0;
      for (const route of pages) {
        await page.goto(`/#${route}`);
        await expect(page.locator(".topbar")).toBeVisible();
        await page
          .locator(".ui-data-table tbody tr")
          .first()
          .waitFor({ state: "visible", timeout: 5000 })
          .catch(() => undefined);
        await page.evaluate(() => document.fonts.ready);
        const result = await measureTitles(page, width >= 1440);
        measured += result.measured;
        failures.push(...result.failures.map((f) => `${route}: ${f}`));
      }
      expect(measured).toBeGreaterThanOrEqual(8);
      expect(failures).toEqual([]);
    });
