import { Card } from "../shared";

interface ImageViewProps {
  session: {
    currentImage?: string;
    currentImageCaption?: string;
  };
}

export function ImageView({ session }: ImageViewProps) {
  const imagePath = session.currentImage;
  const caption = session.currentImageCaption;

  if (!imagePath) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">No image to display.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="max-w-5xl w-full">
        {/* Image Container */}
        <div className="relative bg-slate-900 rounded-lg overflow-hidden">
          <img
            src={imagePath}
            alt={caption || "Workshop image"}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
        </div>

        {/* Caption */}
        {caption && (
          <div className="mt-4 text-center">
            <p className="text-lg text-slate-300">{caption}</p>
          </div>
        )}
      </Card>

      {/* Image Navigation Hint */}
      <div className="mt-6 text-center">
        <p className="text-sm text-slate-500">
          Say "show machine" or "show efficiency trend" to switch views
        </p>
      </div>
    </div>
  );
}
