import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import CvDocument from "./document";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const pdf = await renderToBuffer(createElement(CvDocument));

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="CV-Aldair-Gutierrez-Desarrollador-Backend.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
