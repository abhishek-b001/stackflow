import AnimatedGridPattern from "@/components/magicui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import Link from "next/link";

const Footer = () => {
  const items = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      title: "Terms of Service",
      href: "/terms-of-service",
    },
    {
      title: "Questions",
      href: "/questions",
    },
  ];

  return (
    <footer className="relative block overflow-hidden border-t border-blue-100 bg-white/80 py-20 text-slate-800">
      <div className="container relative z-10 mx-auto px-4">
        <ul className="flex flex-wrap items-center justify-center gap-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-slate-600 transition-colors hover:text-black"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-center text-slate-500">
          &copy; {new Date().getFullYear()} stackflow
        </div>
      </div>

      <AnimatedGridPattern
        numSquares={20}
        maxOpacity={0.4}
        duration={3}
        repeatDelay={1}
        className={cn(
          "[mask-image:radial-gradient(3000px_circle_at_center,white,transparent)]",
          "inset-y-[-50%] h-[200%] skew-y-6",
          "fill-gray-400/20 stroke-gray-400/20",
        )}
      />
    </footer>
  );
};

export default Footer;
