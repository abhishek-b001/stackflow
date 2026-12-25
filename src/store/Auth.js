import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";

import { ID } from "appwrite";
import { account } from "@/models/client/config";

export const useAuthStore = create(
  // persist(data, config like localStorage name)
  persist(
    immer((set) => ({
      session: null,
      jwt: null,
      user: null,
      hydrated: false,

      setHydrated() {
        set({ hydrated: true });
      },

      async verifySession() {
        try {
          const session = await account.getSession({ sessionId: "current" });
          set({ session });
        } catch (error) {
          console.log(error);
        }
      },

      async login(email, password) {
        try {
          const session = await account.createEmailPasswordSession({
            email: email,
            password: password,
          });

          const [user, { jwt }] = await Promise.all([
            account.get(),
            account.createJWT(),
          ]);

          if (!user.prefs?.reputation) {
            await account.updatePrefs({ prefs: { reputation: 0 } });
          }

          set({ session, user, jwt });

          return { success: true };
        } catch (error) {
          console.log(error);

          return {
            success: false,
            error: error.message,
          };
        }
      },

      async createAccount(name, email, password) {
        try {
          await account.create({
            userId: ID.unique(),
            email: email,
            password: password,
            name: name,
          });

          return { success: true };
        } catch (error) {
          console.log(error);

          return {
            success: false,
            error: error.message,
          };
        }
      },

      async logout() {
        try {
          await account.deleteSessions();
          set({ session: null, jwt: null, user: null });
        } catch (error) {
          console.log(error);
        }
      },
    })),
    {
      name: "auth",
      onRehydrateStorage() {
        return (state, error) => {
          if (!error) state?.setHydrated();
        };
      },
    },
  ),
);
