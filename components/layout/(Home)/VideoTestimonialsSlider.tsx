"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { videoTestimonials, type VideoTestimonial } from "./landing-sections-data";

export function VideoTestimonialsSlider() {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3" role="region" aria-label="Client video testimonials">
        {videoTestimonials.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActiveVideo(video)}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-card text-start shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-navy-900">
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy-900/75 via-navy-900/25 to-transparent"
              />

              <span className="absolute start-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy-900/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Client Story
              </span>

              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-white text-primary shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="ms-0.5 size-5 fill-current" />
                </span>
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="font-heading text-lg font-semibold leading-snug text-heading transition-colors group-hover:text-primary">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{video.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <Play className="size-3.5 fill-current" aria-hidden="true" />
                <span>Watch video</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={Boolean(activeVideo)} onOpenChange={(open) => !open && setActiveVideo(null)}>
        <DialogContent className="max-w-3xl items-center justify-center border-none bg-transparent p-4 shadow-none">
          {activeVideo ? (
            <div className="w-full overflow-hidden rounded-3xl border border-white/15 bg-navy-900 text-white shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <DialogTitle className="font-heading text-base font-semibold text-white sm:text-lg">
                    {activeVideo.title}
                  </DialogTitle>
                  <DialogDescription className="mt-0.5 text-xs text-white/70">
                    {activeVideo.description}
                  </DialogDescription>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="bg-black">
                <video
                  key={activeVideo.id}
                  className="aspect-video w-full"
                  controls
                  autoPlay
                  playsInline
                  poster={activeVideo.poster}
                >
                  <source src={activeVideo.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
