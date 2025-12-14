"use client";

import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();
  const handleBtn = () => {
    alert("clicked");
    const password = prompt("Enter your Password");
    if (password == "1234") {
      console.log(router);
      router.push('/dashboard')
    }
  };
  return (
    <div>
      <h2 className="text-4xl font-bold">Welcome to Dev-story</h2>
      <button
        onClick={handleBtn}
        className="px-4 py-3 bg-sky-500 text-white rounded cursor-pointer hover:bg-black duration-200"
      >
        Share-Story
      </button>
    </div>
  );
};

export default Banner;
