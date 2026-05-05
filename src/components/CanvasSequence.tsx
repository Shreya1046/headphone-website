"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll();
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      img.onload = () => {
        count++;
        setImagesLoaded(count);
      };
      img.onerror = () => {
        console.error(`Failed to load frame ${frameNumber}`);
        count++; 
        setImagesLoaded(count);
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || imagesRef.current.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas - match height and crop sides
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      // Image is taller than canvas - match width and crop top/bottom
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Initial draw and resize handling
  useEffect(() => {
    if (!mounted) return;

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
      
      const currentScrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? currentScrollY / maxScroll : 0;
      
      const animationEnd = 0.85; 
      const animProgress = Math.min(1, progress / animationEnd);
      const frameIndex = Math.floor(animProgress * (FRAME_COUNT - 1));
      
      drawFrame(frameIndex);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); 

    return () => window.removeEventListener("resize", handleResize);
  }, [mounted, imagesLoaded]); 

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (imagesLoaded < 20) return; 

    const animationEnd = 0.85;
    const progress = Math.min(1, latest / animationEnd);
    const frameIndex = Math.floor(progress * (FRAME_COUNT - 1));
    
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  if (!mounted) return null;

  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />
      {imagesLoaded < FRAME_COUNT && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 text-sm gap-4 bg-[#050505] z-50">
          <div className="w-12 h-12 border-2 border-[#0050FF] border-t-transparent rounded-full animate-spin"></div>
          <div>Loading Experience ({Math.floor((imagesLoaded / FRAME_COUNT) * 100)}%)</div>
        </div>
      )}
    </div>
  );
}
