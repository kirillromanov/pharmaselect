import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { safeInternalPath } from "@/lib/preview";

export async function GET(request: Request) {
  const draft = await draftMode();
  draft.disable();
  const url = new URL(request.url);
  redirect(safeInternalPath(url.searchParams.get("path")));
}
