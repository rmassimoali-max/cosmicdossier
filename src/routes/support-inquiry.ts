import { createFileRoute } from "@tanstack/react-router";
import { submitContact } from "@/lib/contact.server";

export const Route = createFileRoute("/support-inquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (
          origin !== new URL(request.url).origin ||
          !request.headers.get("content-type")?.startsWith("application/json")
        ) {
          return Response.json({ ok: false }, { status: 403 });
        }
        try {
          const reader = request.body?.getReader();
          if (!reader) return Response.json({ ok: false }, { status: 400 });
          const decoder = new TextDecoder();
          let body = "";
          let size = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            size += value.byteLength;
            if (size > 24000) {
              await reader.cancel();
              return Response.json({ ok: false }, { status: 413 });
            }
            body += decoder.decode(value, { stream: true });
          }
          body += decoder.decode();
          const result = await submitContact(JSON.parse(body));
          return Response.json(result, { status: result.ok ? 200 : 400 });
        } catch {
          return Response.json({ ok: false }, { status: 400 });
        }
      },
    },
  },
});
