import { getStore } from "@netlify/blobs";

export default async (req) => {
  const store = getStore("moloantoa-g21");
  const BLOB_KEY = "votes";

  // GET — return all votes
  if (req.method === "GET") {
    try {
      const data = await store.get(BLOB_KEY);
      return new Response(data || "{}", {
        headers: { "Content-Type": "application/json" },
      });
    } catch (e) {
      return new Response("{}", {
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  // POST — cast a vote
  if (req.method === "POST") {
    try {
      const { name, date_key } = await req.json();
      if (!name || !date_key) {
        return new Response("Missing fields", { status: 400 });
      }

      // Read current votes
      let votes = {};
      try {
        const raw = await store.get(BLOB_KEY);
        if (raw) votes = JSON.parse(raw);
      } catch (e) {}

      // Prevent double voting
      if (votes[name]) {
        return new Response("Already voted", { status: 409 });
      }

      // Save vote
      votes[name] = date_key;
      await store.set(BLOB_KEY, JSON.stringify(votes));

      return new Response("OK", { status: 200 });
    } catch (e) {
      return new Response("Error: " + e.message, { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/api/votes" };
