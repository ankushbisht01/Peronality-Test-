import { ICONS } from "../lib/icons.js";

/**
 * Renders a lucide icon by registry name (see src/lib/icons.js).
 * Decorative by default (aria-hidden); pass aria-label to make it meaningful.
 */
export default function Icon({ name, className = "w-4 h-4", ...props }) {
  const Cmp = ICONS[name] ?? ICONS.CircleHelp;
  return <Cmp aria-hidden="true" className={className} {...props} />;
}
