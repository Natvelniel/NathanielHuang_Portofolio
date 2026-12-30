import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      className="border-t border-[var(--rule-dark)] bg-[var(--surface-charcoal)] py-10 text-[var(--ink-inverse-muted)]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-display text-xl text-[var(--surface-milky)]">
              {PROFILE.brand}
            </p>
            <p className="text-xs leading-relaxed">
              {PROFILE.name}, {PROFILE.role}. {PROFILE.academic.university}.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="editorial-underline min-h-[36px] text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-inverse-muted)] hover:text-[var(--surface-milky)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-xs">
            &copy; {year} {PROFILE.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
