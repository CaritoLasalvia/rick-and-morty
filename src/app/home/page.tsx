"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import CharacterCard from "@/components/CharacterCard";
import { Character } from "@/lib/types";
import { useEffect, useState, useCallback } from "react";

export default function HomePage() {
  const { isLoggedIn } = useApp();
  const router = useRouter();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchResult, setSearchResult] = useState<Character | null>(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) router.push("/");
  }, [isLoggedIn, router]);

  const fetchPage = useCallback(async (p: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/characters?page=${p}`);
      if (!res.ok) return;
      const data = await res.json();
      setCharacters(data.characters);
      setTotalPages(data.totalPages);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) fetchPage(page);
  }, [isLoggedIn, page, fetchPage]);

  const handleSearch = useCallback(async (id: string) => {
    if (!id) {
      setSearchResult(null);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(`/api/character/${id}`);
      if (res.ok) {
        const data = await res.json();
        setSearchResult(data);
      } else {
        setSearchResult(null);
      }
    } finally {
      setSearching(false);
    }
  }, []);

  if (!isLoggedIn) return null;

  const isSearching = searchResult !== null;
  const displayCharacters = isSearching ? [searchResult] : characters;

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white">
      <Navbar />

      {/* Hero */}
      <div className="border-b-2 border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-black uppercase tracking-tight text-stone-800 mb-1">
              Explorar Personajes
            </h1>
            <div className="w-10 h-1 bg-violet-500 mx-auto mb-2" />
            <p className="text-stone-400 text-xs tracking-wide">
              Todos los personajes del multiverso de Rick & Morty
            </p>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {loading || searching ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-violet-50 border-2 border-violet-200 rounded-none mb-3">
              <svg
                className="w-7 h-7 text-violet-500 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            </div>
            <p className="text-stone-400 text-sm font-medium">Cargando personajes...</p>
          </div>
        ) : displayCharacters.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 border-2 border-stone-200 rounded-none mb-3">
              <svg
                className="w-8 h-8 text-stone-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
            </div>
            <p className="text-stone-500 text-base font-semibold">No se encontraron personajes</p>
            <p className="text-stone-400 text-xs mt-1">Intenta con otro ID</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                {isSearching ? "1 resultado" : `Pagina ${page} de ${totalPages}`}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {displayCharacters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>

            {/* Paginacion */}
            {!isSearching && totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 rounded-none bg-white border-2 border-stone-200 text-stone-500 text-xs font-bold uppercase tracking-wider hover:border-violet-400 hover:text-violet-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
                >
                  Anterior
                </button>
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 7) {
                    pageNum = i + 1;
                  } else if (page <= 4) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 3) {
                    pageNum = totalPages - 6 + i;
                  } else {
                    pageNum = page - 3 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-8 h-8 rounded-none text-xs font-bold transition-colors duration-150 cursor-pointer ${
                        page === pageNum
                          ? "bg-violet-600 text-white border-2 border-violet-600"
                          : "bg-white border-2 border-stone-200 text-stone-500 hover:border-violet-400 hover:text-violet-600"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 rounded-none bg-white border-2 border-stone-200 text-stone-500 text-xs font-bold uppercase tracking-wider hover:border-violet-400 hover:text-violet-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
