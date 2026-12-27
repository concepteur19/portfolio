import Image from "next/image";
import React, { useRef, useState } from "react";
import { BsChevronLeft, BsChevronRight, BsXLg } from "react-icons/bs";
import type { ProjectView } from "@/content/projects/load";
import { nextIndex, previousIndex } from "./galleryIndex";

const SWIPE_THRESHOLD = 50;

type GalleryProps = {
  images: ProjectView["images"];
  title: string;
};

// Thumbnails plus an enlarged view in a native <dialog>: focus trap and Escape come from
// the browser; arrows and swipe move between captures.
const Gallery: React.FC<GalleryProps> = ({ images, title }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerStart = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);

  if (images.length === 0) return null;

  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const next = () => setCurrent((index) => nextIndex(index, images.length));
  const previous = () => setCurrent((index) => previousIndex(index, images.length));

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") previous();
  };

  const onPointerUp = (event: React.PointerEvent) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (distance <= -SWIPE_THRESHOLD) next();
    if (distance >= SWIPE_THRESHOLD) previous();
  };

  const shown = images[current];
  const several = images.length > 1;

  return (
    <section className="space-y-4">
      <h2 className="font-barlowBold text-2xl">Captures</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.image.src}>
            <button
              type="button"
              ref={(element) => {
                thumbnailRefs.current[index] = element;
              }}
              onClick={() => open(index)}
              aria-label={`Agrandir : ${image.alt}`}
              className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg border bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700"
            >
              <Image
                src={image.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-contain"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Captures de ${title}`}
        onKeyDown={onKeyDown}
        onClose={() => thumbnailRefs.current[current]?.focus()}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(100vw-2rem,64rem)] max-w-none rounded-lg p-0 bg-white text-slate-900 dark:bg-slate-900 dark:text-white backdrop:bg-black/75"
      >
        <div className="flex items-center justify-between gap-2 border-b p-3 border-slate-200 dark:border-slate-700">
          <p className="text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
            {current + 1} / {images.length}
          </p>
          <button
            type="button"
            onClick={close}
            className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BsXLg aria-hidden="true" />
            <span className="sr-only">Fermer</span>
          </button>
        </div>

        <figure className="space-y-3 p-3">
          <div
            className="max-h-[75vh] overflow-auto touch-pan-y"
            onPointerDown={(event) => {
              pointerStart.current = event.clientX;
            }}
            onPointerUp={onPointerUp}
          >
            <Image
              key={shown.image.src}
              src={shown.image}
              alt={shown.alt}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className={`mx-auto h-auto w-full ${shown.format === "mobile" ? "max-w-sm" : ""}`}
            />
          </div>
          {shown.caption && (
            <figcaption className="text-center text-sm text-gray-600 dark:text-gray-300">
              {shown.caption}
            </figcaption>
          )}
        </figure>

        {several && (
          <div className="flex justify-between gap-2 border-t p-3 border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={previous}
              className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-barlowMedium border-slate-300 dark:border-slate-600"
            >
              <BsChevronLeft aria-hidden="true" /> Précédent
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-barlowMedium border-slate-300 dark:border-slate-600"
            >
              Suivant <BsChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Gallery;
