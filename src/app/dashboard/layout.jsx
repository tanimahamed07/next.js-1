import Link from "next/link";
import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div className="grid grid-cols-12 gap-5">
      <div className=" col-span-3 border-r-2">
        <Link href="/" className="text-lg font-semibold">
          Dev Story
        </Link>
        <div className="flex flex-col gap-4 mt-10">
          <Link
            className="py-2 px-4 w-full bg-gray-600"
            href={"dashboard/add-story"}
          >
            Add story
          </Link>
          <Link
            className="py-2 px-4 w-full bg-gray-600"
            href={"dashboard/my-profile"}
          >
            My Profile
          </Link>
          <Link
            className="py-2 px-4 w-full bg-gray-600"
            href={"dashboard/setting"}
          >
            setting
          </Link>
        </div>
      </div>
      <div className="col-span-9 border-r-2">{children}</div>
    </div>
  );
}
