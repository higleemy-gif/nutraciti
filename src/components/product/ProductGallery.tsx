export default function ProductGallery({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="relative w-full aspect-square rounded-xl bg-surface-card overflow-hidden shadow-sm">
      <img alt={alt} src={image} className="w-full h-full object-cover" />
      <div className="absolute bottom-space-md left-space-md right-space-md px-space-md py-space-xs bg-background-base/85 backdrop-blur-md rounded-lg flex items-center justify-end">
        <span className="font-label-caps text-[10px] tracking-wider text-primary uppercase">Made in India</span>
      </div>
    </div>
  );
}
