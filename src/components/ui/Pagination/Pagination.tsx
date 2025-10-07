"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";

interface PaginationProps {
  page: number;
  totalPages: number;
  basePath?: string;
}

export function Pagination({
  page,
  totalPages,
  basePath = "/news/page",
}: PaginationProps) {
  const getPages = () => {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (page <= 2) {
      return [1, 2, 3];
    }

    if (page >= totalPages - 1) {
      return [totalPages - 2, totalPages - 1, totalPages];
    }

    return [page - 1, page, page + 1];
  };

  const pagesToShow = getPages();

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {page > 1 && (
        <Link href={`${basePath}/${page - 1}`} scroll={false}>
          <Button
            variant="secondary"
            aria-label="Предыдущая страница"
            className="flex h-7 w-7 items-center justify-center p-0 md:h-10 md:w-10"
          >
            ‹
          </Button>
        </Link>
      )}
      {pagesToShow.map((num) => (
        <Link key={num} href={`${basePath}/${num}`} scroll={false}>
          <Button
            variant={num === page ? "primary" : "secondary"}
            className="flex h-7 w-7 items-center justify-center p-0 md:h-10 md:w-10"
            aria-current={num === page ? "page" : undefined}
          >
            {num}
          </Button>
        </Link>
      ))}
      {page < totalPages && (
        <Link href={`${basePath}/${page + 1}`} scroll={false}>
          <Button
            variant="secondary"
            aria-label="Следующая страница"
            className="flex h-7 w-7 items-center justify-center p-0 md:h-10 md:w-10"
          >
            ›
          </Button>
        </Link>
      )}
    </div>
  );
}
