import React from "react";
import Topbar from "../(dashboard)/components/Topbar";
import { getUserProfile } from "@/lib/server/user";

const UserLayout = async({ children }: { children: React.ReactNode }) => {
     const user = await getUserProfile()
  return (
    <div>
      <Topbar profile={user ?? null} />
      <div className="">{children}</div>
    </div>
  );
};

export default UserLayout;
