import { cva } from "class-variance-authority";

export { cn } from "cn";

/**
 * Turn any text into a URL-friendly slug.
 * slugify(" My Product Roadmap! ") -> "my-product-roadmap"
 */

export function slugify(text: string) {
  return text
    .normalize("NFKD") // split accented letters: "é"-> "e" + accent
    .replace(/[̀-ͯ]/g, "") // remove the accents
    .toLocaleLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // anything that isn't a letter/number -> "-"
    .replace(/^-+|-+$/g, "") // trim dashes from both ends
    .slice(0, 60);
}

/**
 * A slug that is very unlikely to collide with an existing one.
 * makeUniqueSlug("Acme Roadmap") -> "acme-roadmap-x7k2p9"
 */
export function makeUniqueSlug(text: string) {
  const base = slugify(text) || "board";
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 6);
  return `${base}-${suffix}`;
}

/** Format a date like "Mar 4, 2027"
.
*/
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-zinc-900 text-white hover:bg-zinc-800",
        outline:
          "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100",
        ghost: "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900",
        destructive: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-8 px-3",
        default: "h-10 px-4",
        lg: "h-11 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export const cardVariants = cva("shadow-md border-2 rounded-md", {
  variants: {
    variant: {
      default: " border-gray-900",
      outline: "border-gray-900",
    },
  },
});
