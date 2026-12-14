import { personal } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-8 md:px-20 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <span>© {new Date().getFullYear()}</span>
          <span className="font-medium text-bone">{personal.name}</span>
          <span>·</span>
          <span className="whitespace-nowrap">{personal.college} · MnC &apos;30</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={`tel:${personal.phone}`}
            className="whitespace-nowrap transition-colors hover:text-[#00f5d4]"
          >
            {personal.phoneFormatted}
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="whitespace-nowrap transition-colors hover:text-[#ff66b2]"
          >
            {personal.email}
          </a>
          <a
            href={`mailto:${personal.collegeEmail}`}
            className="whitespace-nowrap transition-colors hover:text-[#c084fc]"
          >
            {personal.collegeEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
