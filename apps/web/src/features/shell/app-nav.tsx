import Link from "next/link";

const links = [
  { href: "/home", label: "Home" },
  { href: "/products_A", label: "Products A" },
  { href: "/orders", label: "Orders" },
  { href: "/settings", label: "Settings" },
];

export function AppNav() {
  return (
    <nav className="top-nav" aria-label="Primary">
      <strong>WebView Starter</strong>
      <div className="nav-links">
        {links.map((link) => (
          <Link className="nav-link" href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

