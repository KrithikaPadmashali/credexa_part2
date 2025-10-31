import React from "react";
import { FileText } from "lucide-react";

export default function MyFD() {
  const hasFD = false; // make dynamic later

  return (
    <div className="flex items-center justify-center h-screen bg-[#0f172a] text-white">
      {!hasFD ? (
        <div className="flex flex-col items-center text-center">
          <FileText size={80} color="#64748b" strokeWidth={1.5} className="mb-6" />
          <h2 className="text-2xl font-semibold mb-2">No fixed deposits yet</h2>
          <p className="text-gray-400 text-sm">
            Create your first FD to start growing your wealth.
          </p>
        </div>
      ) : (
        // Added text-center here to center the h2
        <div className="text-center">
          <h2 className="text-xl">Your Fixed Deposits</h2>
        </div>
      )}
    </div>
  );
}