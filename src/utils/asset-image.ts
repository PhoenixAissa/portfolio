import type { ImageMetadata } from "astro";

const assetImages = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/**/*.{png,jpg,jpeg,webp}",
);

export async function resolveAssetImage(
  relativePath: string,
): Promise<ImageMetadata> {
  const cleanPath = relativePath
    .replace(/^(\.\.\/)+assets\//, "")
    .replace(/^(\.\/|\/)+/, "");

  const globKey = `../assets/${cleanPath}`;
  const imageLoader = assetImages[globKey];

  if (!imageLoader) {
    throw new Error(`Image not found: ${globKey}`);
  }

  const { default: imageMetadata } = await imageLoader();
  return imageMetadata;
}

export async function resolveAssetImages(
  relativePaths: string[],
): Promise<ImageMetadata[]> {
  return Promise.all(relativePaths.map((path) => resolveAssetImage(path)));
}
