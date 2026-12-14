import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const VIDEO_MAP: Record<string, string> = {
  bkash: "bkash.mp4",
  brac: "brac.mp4",
  "cha-and-chill": "cha and chill.mp4",
  "fit-elegance": "fit elegence.mp4",
  "goody-bro": "goody bro.mp4",
  "posh-lounge": "posh lounge.mp4",
  prefine: "prefine.mp4",
  "prefine-ads": "prefine adds content.mp4",
  "vibe-wear-bd": "vibe wear bd.mp4",
  waazir: "waazir.mp4",
  walton: "walton.mp4",
  xiaomi: "xiaomi.mp4",
  "zebra-outfit": "zebra outfit.mp4",
  regular: "regular.mp4",
  regularr: "regularr.mp4",
  "regular-content": "regular content.mp4",
};

function nodeStreamToWeb(stream: fs.ReadStream): ReadableStream<Uint8Array> {
  return new ReadableStream({
    start(controller) {
      stream.on("data", (chunk: Buffer | string) => {
        const bytes =
          typeof chunk === "string" ? Buffer.from(chunk) : new Uint8Array(chunk);
        controller.enqueue(bytes);
      });
      stream.on("end", () => controller.close());
      stream.on("error", (err) => controller.error(err));
    },
    cancel() {
      stream.destroy();
    },
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cleanSlug = slug.replace(/\.mp4$/i, "");
  const fileName = VIDEO_MAP[cleanSlug];

  if (!fileName) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "works", "videos", fileName);
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Video file missing" }, { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const rangeHeader = req.headers.get("range");

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const start = match[1] ? Number.parseInt(match[1], 10) : 0;
    const requestedEnd = match[2]
      ? Number.parseInt(match[2], 10)
      : Math.min(start + 4 * 1024 * 1024 - 1, fileSize - 1);
    const end = Math.min(requestedEnd, fileSize - 1);

    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(filePath, { start, end });

    return new NextResponse(nodeStreamToWeb(stream), {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(chunkSize),
        "Content-Type": "video/mp4",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  const stream = fs.createReadStream(filePath);
  return new NextResponse(nodeStreamToWeb(stream), {
    status: 200,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Length": String(fileSize),
      "Content-Type": "video/mp4",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
