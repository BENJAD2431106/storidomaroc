export default {
  async fetch(request: Request, env: { NTFY_TOPIC_URL: string }) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const ntfyUrl = env.NTFY_TOPIC_URL;
    if (!ntfyUrl) {
      return new Response("NTFY_TOPIC_URL not configured", { status: 500 });
    }

    try {
      const body = await request.text();

      const response = await fetch(ntfyUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          Title: "Demande site Storido",
          Priority: "default",
          Tags: "email,house"
        },
        body
      });

      if (!response.ok) {
        throw new Error(`ntfy returned ${response.status}`);
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    } catch (error) {
      console.error("Contact submission error:", error);
      return new Response(JSON.stringify({ error: "Echec de l'envoi." }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
};
