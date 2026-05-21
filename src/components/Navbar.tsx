"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const pathname = usePathname();
  const { logout, favorites } = useApp();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-violet-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link
            href="/home"
            className="text-lg font-black tracking-tight text-violet-700 hover:text-violet-500 transition-colors duration-150 uppercase"
          >
            Rick & Morty
          </Link>

          <div className="flex items-center gap-0.5">
            <Link
              href="/home"
              className={`px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all duration-150 border-b-2 ${
                pathname === "/home"
                  ? "border-violet-500 text-violet-700 bg-violet-50"
                  : "border-transparent text-stone-400 hover:text-stone-700 hover:border-stone-300"
              }`}
            >
              Inicio
            </Link>
            <Link
              href="/favorites"
              className={`relative px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all duration-150 border-b-2 ${
                pathname === "/favorites"
                  ? "border-violet-500 text-violet-700 bg-violet-50"
                  : "border-transparent text-stone-400 hover:text-stone-700 hover:border-stone-300"
              }`}
            >
              Favoritos
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-orange-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
            <div className="w-px h-5 bg-stone-200 mx-3" />
            <button
              onClick={logout}
              className="px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-rose-50 hover:text-rose-600 border-b-2 border-transparent hover:border-rose-400 transition-all duration-150 cursor-pointer"
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
