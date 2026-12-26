import Image, { type ImageProps, type StaticImageData } from "next/image";

/** For `sizes`: how wide a photo is that fills a box of this height. */
export const widthAt = (height: string, photo: StaticImageData) =>
  `calc(${height} * ${(photo.width / photo.height).toFixed(2)})`;

/**
 * A photo with a tiny copy of itself behind it while it loads. Stretching the
 * copy blurs it for free, whereas the filter behind `placeholder="blur"` is
 * painted again for every part of a large photo, which makes scrolling stutter.
 */
export function Photo({
  src,
  alt,
  style,
  ...props
}: Omit<ImageProps, "src" | "placeholder"> & { src: StaticImageData }) {
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      style={{
        backgroundImage: `url("${src.blurDataURL}")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        ...style,
      }}
    />
  );
}
