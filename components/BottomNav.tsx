// components/BottomNav.tsx
"use client";
import Link from "next/link";
import { Home, PlaySquare, PlusSquare, Bell, User } from "lucide-react";
const Links=[
    {href:'/' , label:'Home' , icon: <Home size={22} />}
]
export default function BottomNav() {
  return (
    <nav className="md:hidden lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-md z-50">
      <ul className="flex justify-around items-center py-2">
        <li>
          <Link href="/" className="flex flex-col items-center text-gray-600 hover:text-blue-600">
            <Home size={22} />
            <span className="text-xs">Home</span>
          </Link>
        </li>
        <li>
          <Link href="/shorts" className="flex flex-col items-center text-gray-600 hover:text-blue-600">
            <PlaySquare size={22} />
            <span className="text-xs">Tour</span>
          </Link>
        </li>
     
      </ul>
    </nav>
  );
}
