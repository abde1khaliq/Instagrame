const links = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Popular",
  "Instagram Lite",
  "Meta AI",
  "Threads",
  "Contact Uploading & Non-Users",
  "Meta Verified",
];

export function ProfileFooter() {
  return (
    <footer className="flex flex-col items-center gap-4 py-8 text-xs text-muted-foreground">
      <nav className="flex max-w-2xl flex-wrap justify-center gap-x-4 gap-y-2">
        {links.map((label) => (
          <a key={label} href="#" className="hover:underline">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button className="hover:underline">English</button>
        <span>© 2026 Instagram from Meta</span>
      </div>
    </footer>
  );
}
