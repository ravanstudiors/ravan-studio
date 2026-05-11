/** Portfolio grid filter slugs aligned with CMS category dropdown values. */

export const PORTFOLIO_CATEGORY_LABELS = [
    "Technology",
    "Design",
    "Business",
    "Development",
    "Marketing",
] as const;

export type PortfolioCategoryLabel = (typeof PORTFOLIO_CATEGORY_LABELS)[number];

export type PortfolioFilterSlug = Lowercase<PortfolioCategoryLabel>;

export type FilterValue = "all" | PortfolioFilterSlug;

/** Filter bar: All Work + canonical five categories */
export const PORTFOLIO_FILTER_BAR_OPTIONS: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All Work" },
    ...PORTFOLIO_CATEGORY_LABELS.map((label) => ({
        value: label.toLowerCase() as PortfolioFilterSlug,
        label,
    })),
];

const SLUG_SET = new Set<string>(PORTFOLIO_CATEGORY_LABELS.map((l) => l.toLowerCase()));

export function isPortfolioFilterSlug(s: string): s is PortfolioFilterSlug {
    return SLUG_SET.has(s);
}

/** Map persisted category string → filter slug for grid filtering */
export function inferPortfolioFilterSlug(category: string): PortfolioFilterSlug {
    const t = (category || "").trim().toLowerCase();
    if (isPortfolioFilterSlug(t)) return t;

    const compact = t.replace(/\s+/g, " ");
    for (const label of PORTFOLIO_CATEGORY_LABELS) {
        if (label.toLowerCase() === compact) return label.toLowerCase() as PortfolioFilterSlug;
    }

    // Legacy free-text buckets
    if (/photo|shoot|graphic|ui\s*\/\s*ux|creative|brand/.test(t)) return "design";
    if (/market|seo|campaign|growth|ads|digital/.test(t)) return "marketing";
    if (/dev|engineering|software|code|saas|platform|full[\s-]?stack|api/.test(t)) return "development";
    if (/business|consult|finance|corp|enterprise|strategy/.test(t)) return "business";
    if (/tech|infra|cloud|data|machine|ai|ml/.test(t)) return "technology";

    return "design";
}
