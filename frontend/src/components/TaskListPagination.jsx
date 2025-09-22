import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

const TaskListPagination = ({
  page,
  totalPages,
  handlePageChange,
  handlePrev,
  handleNext,
}) => {
  const generatePages = () => {
    const pages = [];

    if (totalPages <= 5) {
      // Hiện toàn bộ khi ít trang
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    // >= 6 trang
    if (page <= 2) {
      // Đầu danh sách
      pages.push(1, 2, 3, "…", totalPages);
    } else if (page >= totalPages - 1) {
      // Cuối danh sách
      pages.push(1, "…", totalPages - 2, totalPages - 1, totalPages);
    } else {
      // Ở giữa: hiển thị hàng xóm
      pages.push(1, "…", page - 1, page, page + 1, "…", totalPages);
    }

    return pages;
  };

  const pagesToShow = generatePages();

  return (
    <div className="flex justify-center mt-4">
      <Pagination>
        <PaginationContent>
          {/* Trang trước */}
          <PaginationItem>
            <PaginationPrevious
              onClick={page === 1 ? undefined : handlePrev}
              className={cn(
                "cursor-pointer",
                page === 1 && "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>

          {pagesToShow.map((p, idx) => (
            <PaginationItem key={`${p}-${idx}`}>
              {p === "…" ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  isActive={p === page}
                  onClick={() => {
                    if (p !== page) handlePageChange(p);
                  }}
                  className="cursor-pointer"
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          {/* Trang sau */}
          <PaginationItem>
            <PaginationNext
              onClick={page === totalPages ? undefined : handleNext}
              className={cn(
                "cursor-pointer",
                page === totalPages && "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default TaskListPagination;
