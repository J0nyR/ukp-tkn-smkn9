import { NavLink, Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", label: "🏠 Beranda" },
  { to: "/materi", label: "📚 Materi" },
  { to: "/latihan", label: "💪 Latihan" },
  { to: "/asesmen", label: "📊 Asesmen" },
];

export const Layout = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-2 md:space-x-8 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "relative px-2 md:px-4 py-2 text-navy font-semibold hover:text-ocean transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bottom-[-4px] after:left-1/2 after:bg-ocean after:transition-all after:duration-300 hover:after:w-full hover:after:left-0",
                    isActive && "text-ocean after:w-full after:left-0"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};