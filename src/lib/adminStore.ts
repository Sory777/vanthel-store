"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Estado del panel de administración (demo, lado cliente con persist).
 * Credenciales demo: usuario "admin" / contraseña "vanthel".
 * En producción esto debe respaldarse con un backend real + sesiones seguras.
 */
interface AdminState {
  authed: boolean;
  logo: string | null; // dataURL
  banner: string | null;
  storyEnabled: boolean;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
  setLogo: (data: string | null) => void;
  setBanner: (data: string | null) => void;
}

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      authed: false,
      logo: null,
      banner: null,
      storyEnabled: true,
      login: (user, pass) => {
        const ok = user === "admin" && pass === "vanthel";
        if (ok) set({ authed: true });
        return ok;
      },
      logout: () => set({ authed: false }),
      setLogo: (data) => {
        set({ logo: data });
        if (typeof window !== "undefined") {
          if (data) localStorage.setItem("vanthel-logo", data);
          else localStorage.removeItem("vanthel-logo");
          window.dispatchEvent(new Event("vanthel-logo-updated"));
        }
      },
      setBanner: (data) => set({ banner: data })
    }),
    { name: "vanthel-admin" }
  )
);
