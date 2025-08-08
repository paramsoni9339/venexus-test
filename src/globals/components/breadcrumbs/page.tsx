"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();

  // Convert pathname into breadcrumb links
  const pathSegments = pathname.split("/").filter((segment) => segment !== "");

  return (
    <>
      {/* Page Title */}
      <div className="page-title" data-aos="fade">
        <div className="container">
          <nav className="breadcrumbs">
            <ol className="capitalize">
              <li className="capitalize">
                <Link href="/">Home</Link>
              </li>
              {pathSegments.slice(0, -1).map((segment, index) => {
                const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
                return (
                  <li key={href}>
                    <Link href={href}>{decodeURIComponent(segment.replace(/-/g, " "))}</Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <h1 className="capitalize">
            {decodeURIComponent(pathSegments[pathSegments.length - 1] || "Home")
              .replace(/-/g, " ")}
          </h1>
        </div>
      </div>
      {/* End Page Title */}
    </>
  );
}
