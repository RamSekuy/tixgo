import path from "path"
import fs from "fs/promises"
import sharp from "sharp"
import prisma from "../../lib/prisma"

export async function readImages(folder: string) {
  const dir = path.join(process.cwd(), folder)
  const files = await fs.readdir(dir)

  return files.map((f) => ({
    name: f,
    full: path.join(dir, f),
  }))
}

function formatToMime(format?: string) {
  switch (format) {
    case "jpeg":
      return "image/jpeg"
    case "png":
      return "image/png"
    case "webp":
      return "image/webp"
    case "gif":
      return "image/gif"
    case "tiff":
      return "image/tiff"
    case "avif":
      return "image/avif"
    default:
      return null
  }
}

export async function createImage(filepath: string) {
  const buffer = await fs.readFile(filepath)

  // hanya baca metadata, tidak modify gambar
  const img = sharp(buffer).resize(512, 512, {
    fit: "contain",
    background: "#ffffff",
  })
  const mimetype = formatToMime((await img.metadata()).format)

  if (!mimetype) {
    throw new Error(`Unsupported image format: ${filepath}`)
  }

  return await prisma.image.create({
    data: {
      file: new Uint8Array(await img.webp().toBuffer()),
    },
  })
}
