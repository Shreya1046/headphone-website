"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) {
      console.log("drawFrame early return: no canvas or images", { hasCanvas: !!canvasRef.current, numImages: images.length });
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img) {
      console.log("drawFrame no image at index", index);
      return;
    }
    if (!img.complete) {
      console.log("drawFrame image not complete at index", index);
      return;
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // We want the image to "contain" realistically inside the window
    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    // Use object-contain behavior but scale up
    if (imgRatio > canvasRatio) {
      // Image is wider
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      // Image is taller
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw directly on the raw #050505 canvas
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    console.log(`drawFrame success: drawn index ${index} at width ${drawWidth} height ${drawHeight}`, { imgRatio, canvasRatio, offsetX, offsetY });
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map scroll progress (0-1) to frame index (0-239)
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.floor(latest * FRAME_COUNT))
    );
    // Use requestAnimationFrame for smoothness
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  // initial draw & resize handling
  useEffect(() => {
    const handleResize = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? currentScrollY / maxScroll : 0;
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * FRAME_COUNT))
      );
      requestAnimationFrame(() => drawFrame(frameIndex));
    };

    if (imagesLoaded === FRAME_COUNT) {
      handleResize();
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, images]); // re-bind if images finish loading

  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />
      {imagesLoaded < FRAME_COUNT && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 text-sm gap-4 bg-[#050505] z-50">
          <div className="w-12 h-12 border-2 border-[#0050FF] border-t-transparent rounded-full animate-spin"></div>
          <div>Loading Cinematic Experience ({Math.floor((imagesLoaded / FRAME_COUNT) * 100)}%)</div>
        </div>
      )}
    </div>
  );
}
