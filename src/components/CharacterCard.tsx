"use client";

import Image from "next/image";
import { Character } from "@/lib/types";
import { useApp } from "@/context/AppContext";

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.some((f) => f.id === character.id);

  const statusColor =
    character.status === "Alive"
      ? "bg-emerald-500"
      : character.status === "Dead"
      ? "bg-rose-500"
      : "bg-amber-400";

  const statusText =
    character.status === "Alive"
      ? "Vivo"
      : character.status === "Dead"
      ? "Muerto"
      : "Desconocido";

  return (
    <div className="relative bg-white rounded-none overflow-hidden border-2 border-stone-200 hover:border-violet-400 transition-colors duration-200 shadow-sm hover:shadow-md">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-all duration-300 grayscale-[0.1] hover:grayscale-0"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
        />

        {/* Status badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-white/90 px-2 py-0.5 rounded-none border border-stone-300 shadow-sm">
          <span className={`w-2 h-2 rounded-full ${statusColor}`} />
          <span className="text-[11px] font-semibold text-stone-700 uppercase tracking-wide">
            {statusText}
          </span>
        </div>

        {/* ID badge */}
        <div className="absolute bottom-2 left-2 bg-violet-600 px-2 py-0.5 rounded-none">
          <span className="text-[11px] font-mono font-bold text-white">
            #{character.id}
          </span>
        </div>

        {/* Favorite button */}
        <button
          onClick={() => toggleFavorite(character)}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-none bg-white/90 border border-stone-300 hover:bg-orange-50 hover:border-orange-400 transition-all duration-150 cursor-pointer shadow-sm"
        >
          {isFavorite ? (
            <svg
              className="w-4 h-4 text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 text-stone-400 hover:text-orange-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Info */}
      <div className="p-3 border-t-2 border-stone-100 bg-stone-50/50">
        <h3 className="text-sm font-bold text-stone-800 truncate mb-2">
          {character.name}
        </h3>
        <div className="space-y-0.5">
          <div className="flex items-center text-xs">
            <span className="text-violet-500 font-semibold w-14 shrink-0">
              Especie
            </span>
            <span className="text-stone-600 truncate">{character.species}</span>
          </div>
          <div className="flex items-center text-xs">
            <span className="text-violet-500 font-semibold w-14 shrink-0">
              Genero
            </span>
            <span className="text-stone-600">{character.gender}</span>
          </div>
          <div className="flex items-center text-xs">
            <span className="text-violet-500 font-semibold w-14 shrink-0">
              Origen
            </span>
            <span className="text-stone-600 truncate">
              {character.origin.name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
