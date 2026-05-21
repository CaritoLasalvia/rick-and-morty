"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import CharacterCard from "@/components/CharacterCard";
import { useEffect } from "react";

export default function FavoritesPage() {
  const { isLoggedIn, favorites } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-white">
      <Navbar />

      <div className="border-b-2 border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">
          <div className="text-center">
            <h1 className="text-3xl font-black uppercase tracking-tight text-stone-800 mb-1">
              Mis Favoritos
            </h1>
            <div className="w-10 h-1 bg-orange-400 mx-auto mb-2" />
            <p className="text-stone-400 text-xs tracking-wide">
              Tus personajes favoritos del multiverso
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 border-2 border-orange-200 rounded-none mb-3">
              <svg
                className="w-8 h-8 text-orange-300"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
            </div>
            <p className="text-stone-500 text-base font-semibold">
              No tienes favoritos todavia
            </p>
            <p className="text-stone-400 text-xs mt-1">
              Agrega personajes a favoritos desde la pagina de inicio
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                {favorites.length}{" "}
                {favorites.length === 1 ? "favorito" : "favoritos"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {favorites.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
