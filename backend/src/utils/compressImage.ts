import sharp from "sharp";

export const compressImage = async( image: Buffer<ArrayBufferLike> ) => {
    const compressedImage = await sharp( image ).resize( { width: 1200 } ).webp( { quality: 80 } ).toBuffer();
    return compressedImage;
}