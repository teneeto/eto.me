"use client";

import Image from "next/image";
import { useState } from "react";
import { products } from "@/lib/projects";

const sizes = "(min-width: 1312px) 640px, (min-width: 1024px) 50vw, 92vw";

/** On wide screens one frame shows the product being pointed at. On small screens each has its own picture. */
export function ProductList() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-14 grid gap-x-16 lg:grid-cols-[1fr_1.25fr] lg:items-center">
      <ul className="border-b border-line">
        {products.map((product, index) => (
          <li
            key={product.name}
            className="border-t border-line transition-opacity duration-300 lg:data-[quiet=true]:opacity-50"
            data-quiet={index !== active}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <a href={product.href} className="group block py-7">
              <Image
                src={product.image}
                alt={product.imageAlt}
                width={1280}
                height={726}
                sizes={sizes}
                className="shot mb-6 h-auto w-full lg:hidden"
              />
              <h3 className="flex items-baseline justify-between gap-4 text-[1.75rem]">
                {product.name}
                <span
                  aria-hidden
                  className="text-xl text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </h3>
              <p className="mt-1.5 text-muted">{product.role}</p>
              <p className="mt-3">{product.summary}</p>
            </a>
          </li>
        ))}
      </ul>
      <div aria-hidden className="shot relative aspect-[1280/726] max-lg:hidden">
        {products.map((product, index) => (
          <Image
            key={product.name}
            src={product.image}
            alt=""
            fill
            sizes={sizes}
            className={`object-cover transition-opacity duration-500 ${index === active ? "" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
