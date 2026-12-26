"use client";

import { BackgroundBeams } from "@/components/ui/background-beams";
import { useAuthStore } from "@/store/Auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Layout is parent of all the sub folders(register, login).
const Layout = ({ children }) => {
  const { session } = useAuthStore();
  const router = useRouter();

  //   Everytime when routing happens.
  //   If there's exist session, push to home page.
  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  if (session) {
    return null;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center pb-12 pt-28">
      <BackgroundBeams />
      <div className="relative">{children}</div>
    </div>
  );
};

export default Layout;
