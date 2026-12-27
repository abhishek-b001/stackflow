import { avatars } from "@/models/client/config";
import { users } from "@/models/server/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import React from "react";
import EditButton from "./EditButton";
import Navbar from "./Navbar";
import { IconClockFilled, IconUserFilled } from "@tabler/icons-react";

const Layout = async ({ children, params }) => {
  params = await params;
  const user = await users.get({ userId: params.userId });

  return (
    <div className="container mx-auto space-y-4 px-4 pb-20 pt-32">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="w-40 shrink-0">
          <picture className="block w-full">
            <img
              src={
                avatars.getInitials({
                  name: user.name,
                  width: 200,
                  height: 200,
                  background: "2563EB",
                })
              }
              alt={user.name}
              className="h-full w-full rounded-xl border border-blue-100 object-cover shadow-lg shadow-blue-900/10"
            />
          </picture>
        </div>
        <div className="w-full">
          <div className="flex items-start justify-between">
            <div className="block space-y-0.5">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-lg text-slate-600">{user.email}</p>
              <p className="flex items-center gap-1 text-sm font-bold text-slate-500">
                <IconUserFilled className="w-4 shrink-0" /> Dropped{" "}
                {convertDateToRelativeTime(new Date(user.$createdAt))},
              </p>
              <p className="flex items-center gap-1 text-sm text-slate-500">
                <IconClockFilled className="w-4 shrink-0" /> Last activity&nbsp;
                {convertDateToRelativeTime(new Date(user.$updatedAt))}
              </p>
            </div>
            <div className="shrink-0">
              <EditButton />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Navbar />
        <div className="min-w-0 w-full flex-1">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
