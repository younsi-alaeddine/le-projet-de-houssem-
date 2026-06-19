import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: number | "auto";
    format?: "auto" | "webp" | "jpg";
  } = {}
) {
  const { width, height, quality = "auto", format = "auto" } = options;

  return cloudinary.url(publicId, {
    width,
    height,
    crop: "fill",
    quality,
    fetch_format: format,
    secure: true,
  });
}

export function getDownloadUrl(publicId: string) {
  return cloudinary.url(publicId, {
    flags: "attachment",
    secure: true,
  });
}

export async function uploadImage(
  file: string,
  folder = "houss-brs"
): Promise<{ url: string; publicId: string; width?: number; height?: number }> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: "image",
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  };
}

export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}
