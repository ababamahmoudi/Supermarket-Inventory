import type { TableColumnDefinition } from "./c3-column-preferences";

export type ResponsiveColumn = Partial<TableColumnDefinition> & {
  hidden?: boolean;
  /** Explicit composition minimum for desktop name/product/supplier columns; defaults to 240 px. */
  desktopMinWidth?: number;
};

const tablePriorities: Record<string, string[]> = {
  products: [
    "name",
    "price",
    "code",
    "status",
    "unit",
    "offer",
    "cost",
    "margin",
    "category",
  ],
  invoices: ["invoice", "status", "supplier", "date", "branch"],
  received: [
    "product",
    "quantity",
    "date",
    "invoice",
    "supplier",
    "location",
    "actor",
  ],
  suppliers: [
    "name",
    "status",
    "balance",
    "returns",
    "shorts",
    "last_delivery",
    "deliveries",
    "overdue",
  ],
  returns: ["reference", "supplier", "status", "items", "date", "location"],
  expiry: [
    "product",
    "date",
    "days",
    "location",
    "source",
    "type",
    "quantity",
    "lot",
  ],
  payables: ["supplier", "balance", "overdue", "due", "branch"],
  "payables.ledger": [
    "reference",
    "amount",
    "date",
    "type",
    "branch",
    "cheque",
    "allocations",
  ],
  orders: ["reference", "supplier", "status", "date", "branch", "total"],
};

export function tableResponsiveDefinition(
  table: string,
  column: TableColumnDefinition,
  index: number,
): TableColumnDefinition {
  const rank = tablePriorities[table]?.indexOf(column.key) ?? -1;
  return {
    ...column,
    // Reserve the full Product Code caption plus its sort indicator and 24px
    // cell padding, including the existing comfortable text-size option.
    minWidth:
      column.key === "code" && !column.fixedWidth
        ? Math.max(128, column.minWidth ?? 0)
        : column.minWidth,
    priority:
      column.priority ??
      (column.actions ? 2 : rank < 0 ? index + 20 : rank + 1),
    mobilePrimary:
      column.mobilePrimary ??
      (column.required ||
        index === 0 ||
        (rank >= 0 && rank < 3) ||
        column.actions),
  };
}

export function fixedColumnWidth(column: ResponsiveColumn): number | null {
  return column.fixedWidth &&
    typeof column.width === "number" &&
    Number.isFinite(column.width) &&
    column.width > 0
    ? column.width
    : null;
}

export function columnMinimumWidth(
  column: ResponsiveColumn,
  index: number,
): number {
  const fixed = fixedColumnWidth(column);
  if (fixed !== null) return fixed;
  if (column.minWidth !== undefined) return Math.max(48, column.minWidth);
  if (column.actions) return 140;
  const key = column.key ?? "";
  if (/date|expiry|created|due|cheque/.test(key)) return 140;
  if (/location|branch/.test(key)) return 144;
  if (/status|days|type/.test(key)) return 160;
  if (
    /amount|balance|overdue|cost|price|margin|total/.test(key) ||
    column.align === "end"
  )
    return 124;
  if (
    /name|product|supplier|reference|invoice/.test(key) ||
    index === 0 ||
    column.required
  )
    return 180;
  return 128;
}

/**
 * A text column that follows a number column starts after a wider gap
 * (`--table-number-gap`, 28 px instead of the 12 px cell padding). The extra
 * 16 px are reserved in its minimum, and only when every visible column still
 * fits: the gap never squeezes content or hides a column.
 */
export const tableNumberGapExtra = 16;
const isEndColumn = (column: ResponsiveColumn | undefined) =>
  Boolean(column && column.align === "end" && !column.actions);
export function numberGapExtras(
  columns: readonly ResponsiveColumn[],
  visible: readonly number[],
): number[] {
  const extras = columns.map(() => 0);
  visible.forEach((index, position) => {
    const previous = columns[visible[position - 1]];
    const column = columns[index];
    if (
      position > 0 &&
      isEndColumn(previous) &&
      column.align !== "end" &&
      !column.actions &&
      fixedColumnWidth(column) === null
    )
      extras[index] = tableNumberGapExtra;
  });
  return extras;
}

/** Width-hidden columns are temporary and never mutate saved user preferences. */
export function allocateTableColumns(
  columns: readonly ResponsiveColumn[],
  availableWidth: number,
  mobile: boolean,
  measuredMinimums: readonly number[] = [],
  reserveDetails = true,
): {
  visible: number[];
  collapsed: number[];
  minimums: number[];
  numberGap: boolean;
} {
  const baseMinimums = columns.map(
    (column, index) =>
      fixedColumnWidth(column) ??
      (column.actions && (measuredMinimums[index] ?? 0) > 0
        ? measuredMinimums[index]
        : Math.max(
            columnMinimumWidth(column, index),
            measuredMinimums[index] ?? 0,
          )),
  );
  let visible = columns.flatMap((column, index) =>
    column.hidden ? [] : [index],
  );
  const withGaps = (shown: readonly number[]) => {
    const extras = numberGapExtras(columns, shown);
    return baseMinimums.map((minimum, index) => minimum + extras[index]);
  };
  if (mobile) {
    visible = visible.filter(
      (index) =>
        columns[index].mobilePrimary ??
        (columns[index].required ||
          index === 0 ||
          columns[index].actions ||
          (columns[index].priority ?? index + 1) <= 3),
    );
  } else if (availableWidth > 0) {
    // A modest first-cell reserve holds the details disclosure without squeezing words.
    const budget = Math.max(0, availableWidth - (reserveDetails ? 36 : 0));
    const candidates = [...visible]
      .filter(
        (index) =>
          index !== 0 && !columns[index].required && !columns[index].actions,
      )
      .sort(
        (a, b) =>
          (columns[b].priority ?? b + 1) - (columns[a].priority ?? a + 1),
      );
    while (
      visible.reduce((total, index) => total + baseMinimums[index], 0) >
        budget &&
      candidates.length
    ) {
      const omit = candidates.shift()!;
      visible = visible.filter((index) => index !== omit);
    }
  }
  const shown = new Set(visible);
  const gapped = withGaps(visible);
  const numberGap =
    mobile ||
    availableWidth <= 0 ||
    visible.reduce((total, index) => total + gapped[index], 0) <=
      Math.max(0, availableWidth - (reserveDetails ? 36 : 0));
  return {
    visible,
    collapsed: columns.flatMap((_, index) => (shown.has(index) ? [] : [index])),
    minimums: numberGap ? gapped : baseMinimums,
    numberGap,
  };
}
