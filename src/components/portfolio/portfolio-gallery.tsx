"use client";

import { useState } from "react";
import Image from "next/image";
import { CinematicButton } from "@/components/ui/cinematic-button";

const BATCH_SIZE = 24;

type GalleryPhoto = {
  id: string;
  url: string;
  title: string | null;
  width: number | null;
  height: number | null;
};

export function PortfolioGallery({
  slug,
  initialPhotos,
  totalCount,
  title,
}: {
  slug: string;
  initialPhotos: GalleryPhoto[];
  totalCount: number;
  title: string;
}) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [loading, setLoading] = useState(false);
  const remaining = totalCount - photos.length;

  async function loadMore() {
    if (loading || remaining <= 0) return;

    setLoading(true);
    try {
      const res = await fetch(
        `/api/portfolio/${slug}/photos?skip=${photos.length}&take=${BATCH_SIZE}`
      );
      if (!res.ok) return;

      const data = (await res.json()) as { photos: GalleryPhoto[] };
      if (data.photos?.length) {
        setPhotos((current) => [...current, ...data.photos]);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {photos.map((photo) => (
          <div key={photo.id} className="mb-6 break-inside-avoid">
            <Image
              src={photo.url}
              alt={photo.title ?? title}
              width={photo.width ?? 600}
              height={photo.height ?? 800}
              className="w-full rounded-lg object-cover"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-10 text-center">
          <CinematicButton
            variant="outline"
            onClick={loadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : `Load more (${remaining} remaining)`}
          </CinematicButton>
        </div>
      )}
    </>
  );
}
