import { useEffect, useState } from "react";
import { storage } from "../storage/storage";

export default function useAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await storage.get("user");
      if (data) setUser(data);
    }
    load();
  }, []);

  return user;
}
