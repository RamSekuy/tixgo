import prisma from "@/lib/prisma"
import { NextRequest } from "next/server"

type Props = {
  params: Promise<{
    id: string
  }>
}

export async function GET(_req: NextRequest, { params }: Props) {
  const { id } = await params

  const image = await prisma.image.findUnique({
    where: { id },
    select: {
      file: true,
    },
  })

  if (!image) {
    return new Response("Image not found", { status: 404 })
  }

  return new Response(image.file, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
}
