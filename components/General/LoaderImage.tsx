import { ImageLoaderProps } from "next/image";

export const LoaderImage = ({ src }: ImageLoaderProps) => {
  return `${src}`;
};
