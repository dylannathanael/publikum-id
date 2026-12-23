/**
 * Client-side editorial photo compressor using HTML5 Canvas.
 * Resizes oversized camera/agency photos to max 1600px width and encodes to
 * WebP (with JPEG fallback) at ~0.82 quality so photos stay razor-sharp while
 * cutting payload size by 65–90% for fast Core Web Vitals.
 */

export interface CompressedImageResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
  savingsPercent: number;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function compressEditorialImage(
  inputFile: File,
  options: { maxWidth?: number; quality?: number } = {}
): Promise<CompressedImageResult> {
  const maxWidth = options.maxWidth ?? 1600;
  const quality = options.quality ?? 0.82;
  const originalBytes = inputFile.size;

  const imageBitmap = await new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(inputFile);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gagal membaca berkas gambar."));
    };
    img.src = url;
  });

  const scale =
    imageBitmap.width > maxWidth ? maxWidth / imageBitmap.width : 1;
  const targetWidth = Math.round(imageBitmap.width * scale);
  const targetHeight = Math.round(imageBitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return {
      file: inputFile,
      originalBytes,
      compressedBytes: originalBytes,
      width: imageBitmap.width,
      height: imageBitmap.height,
      savingsPercent: 0,
    };
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(imageBitmap, 0, 0, targetWidth, targetHeight);

  // Prefer WebP for modern web speed; fallback to JPEG if unsupported
  const preferWebp =
    canvas.toDataURL("image/webp").startsWith("data:image/webp");
  const mimeType = preferWebp ? "image/webp" : "image/jpeg";
  const ext = preferWebp ? "webp" : "jpg";

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, mimeType, quality)
  );

  if (!blob || blob.size >= originalBytes) {
    return {
      file: inputFile,
      originalBytes,
      compressedBytes: originalBytes,
      width: targetWidth,
      height: targetHeight,
      savingsPercent: 0,
    };
  }

  const baseName = inputFile.name.replace(/\.[^.]+$/, "");
  const compressedFile = new File([blob], `${baseName}.${ext}`, {
    type: mimeType,
    lastModified: Date.now(),
  });

  const savingsPercent = Math.max(
    0,
    Math.round(((originalBytes - compressedFile.size) / originalBytes) * 100)
  );

  return {
    file: compressedFile,
    originalBytes,
    compressedBytes: compressedFile.size,
    width: targetWidth,
    height: targetHeight,
    savingsPercent,
  };
}
