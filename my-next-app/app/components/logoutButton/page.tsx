"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogin = async () => {
    console.log("api logout");

    await fetch("/api/auth/logout", {
      method: "POST",
    });
    console.log("api logout");

    router.push("/login");
    router.refresh();
  };
  return (
    <div className="float-end">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border px-3 py-1 hover:bg-gray-100"
      >
        <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
          A
        </div>
        <span className="text-sm font-medium">Aiswarya</span>
      </button>

      {open && (
        <div>
          <span className="text-sm font-medium">Profile</span>
          <button
            className=" text-white bg-blue-400 rounded float-end px-4 py-2 mt-6 mr-4"
            onClick={handleLogin}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
