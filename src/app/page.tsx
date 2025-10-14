"use client";

import { Loader2 } from "lucide-react";
import React from "react";

function SpinnerTest() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="animate-spin text-blue-500" size={48} />
    </div>
  );
}

function Homepage() {
  return <div>HomePage</div>;
}

export default Homepage;
