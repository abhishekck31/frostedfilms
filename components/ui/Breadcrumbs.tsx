import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import Schema from "@/components/seo/Schema";

type BreadcrumbsProps = {
  items: {
    name: string;
    href: string;
  }[];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaData = [
    { name: "Home", item: "https://www.frostedfilms.in" },
    ...items.map((item) => ({
      name: item.name,
      item: `https://www.frostedfilms.in${item.href}`,
    })),
  ];

  return (
    <>
      <Schema type="BreadcrumbList" data={schemaData} />
      <nav aria-label="Breadcrumb" className="py-4 text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
        <ol className="flex items-center space-x-2 container mx-auto px-4 max-w-6xl">
          <li>
            <Link href="/" className="hover:text-mint transition-colors flex items-center">
              <Home className="w-4 h-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.name} className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1 flex-shrink-0" />
                {isLast ? (
                  <span className="text-charcoal font-medium" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-mint transition-colors">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
