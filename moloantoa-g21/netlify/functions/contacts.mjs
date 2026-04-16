import { getStore } from "@netlify/blobs";

export default async (req) => {
  const store = getStore("moloantoa-g21");
  const BLOB_KEY = "contacts";

  // GET — return all contacts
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

  // POST — save or update a contact
  if (req.method === "POST") {
    try {
      const { name, email, phone } = await req.json();
      if (!name) {
        return new Response("Missing name", { status: 400 });
      }

      let contacts = {};
      try {
        const raw = await store.get(BLOB_KEY);
        if (raw) contacts = JSON.parse(raw);
      } catch (e) {}

      contacts[name] = {
        email: email || "",
        phone: phone || "",
        updated_at: new Date().toISOString(),
      };
      await store.set(BLOB_KEY, JSON.stringify(contacts));

      return new Response("OK", { status: 200 });
    } catch (e) {
      return new Response("Error: " + e.message, { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/api/contacts" };
