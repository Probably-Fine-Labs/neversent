export interface LoadedImage {
  src: string;
  ratio: number;
}

/**
 * Reads an image file, shrinks it so drafts stay small, and returns a data URL.
 * Everything happens in the browser. Transparency is kept.
 */
export async function loadImage(file: File, maxSide = 1600): Promise<LoadedImage> {
  if (!file.type.startsWith("image/")) throw new Error(`${file.name} isn't an image.`);
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      throw new Error(`${file.name} couldn't be opened. Try a JPG, PNG or WebP.`);
    }
    // SVGs without a size report 0, so fall back to a square.
    const w = image.naturalWidth || 512;
    const h = image.naturalHeight || 512;
    const scale = Math.min(1, maxSide / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser couldn't process the image.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const src =
      file.type === "image/jpeg" ? canvas.toDataURL("image/jpeg", 0.9) : canvas.toDataURL("image/webp", 0.92);
    return { src, ratio: w / h };
  } finally {
    URL.revokeObjectURL(url);
  }
}
