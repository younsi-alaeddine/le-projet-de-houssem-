"use client";

import Image from "next/image";
import { useState } from "react";
import { Download, Heart, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface GalleryPhoto {
  id: string;
  url: string;
  title?: string | null;
  allowDownload: boolean;
  isFavorite?: boolean;
}

export function PhotoGrid({
  photos,
  canDownload = false,
}: {
  photos: GalleryPhoto[];
  canDownload?: boolean;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(photos.filter((p) => p.isFavorite).map((p) => p.id))
  );

  async function toggleFavorite(photoId: string) {
    const res = await fetch(`/api/photos/${photoId}/favorite`, {
      method: "POST",
    });
    if (!res.ok) {
      toast.error("Failed to update favorite");
      return;
    }
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(photoId)) next.delete(photoId);
      else next.add(photoId);
      return next;
    });
  }

  async function downloadPhoto(photoId: string) {
    const res = await fetch(`/api/photos/${photoId}/download`);
    if (!res.ok) {
      toast.error("Download not allowed");
      return;
    }
    const data = await res.json();
    window.open(data.url, "_blank");
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {photos.map((photo, i) => (
          <div
            key={photo.id}
            className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg"
            onClick={() => setLightbox(i)}
          >
            <Image
              src={photo.url}
              alt={photo.title ?? "Gallery photo"}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width:768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-3 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(photo.id);
                }}
                className="rounded-full bg-black/50 p-2"
              >
                <Heart
                  className={cn(
                    "h-4 w-4",
                    favorites.has(photo.id) ? "fill-gold text-gold" : "text-white"
                  )}
                />
              </button>
              {canDownload && photo.allowDownload && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadPhoto(photo.id);
                  }}
                  className="rounded-full bg-black/50 p-2"
                >
                  <Download className="h-4 w-4 text-white" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-6 top-6 text-white"
            onClick={() => setLightbox(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-h-[90vh] max-w-5xl">
            <Image
              src={photos[lightbox].url}
              alt={photos[lightbox].title ?? "Photo"}
              width={1200}
              height={800}
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
