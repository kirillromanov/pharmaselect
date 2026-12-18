import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { safeInternalPath } from "@/lib/preview";

export async function GET(request: Request) {
  const secret = process.env.PREVIEW_SECRET;

  if (!secret) {
    return new Response("Preview mode is not configured.", { status: 501 });
  }

  const url = new URL(request.url);

  if (url.searchParams.get("secret") !== secret) {
    return new Response("Invalid preview secret.", { status: 401 });
  }

  const draft = await draftMode();
  draft.enable();
  redirect(safeInternalPath(url.searchParams.get("path")));
}
