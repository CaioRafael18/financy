import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination'

interface PaginationControlsProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

export function PaginationControls({ page, pageCount, onPageChange }: PaginationControlsProps) {
  if (pageCount <= 1) return null

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <Pagination className="justify-end">
      <PaginationContent>
        <PaginationItem>
          <PaginationLink
            href="#"
            size="icon"
            aria-label="Página anterior"
            className="h-7 w-7 rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB]"
            onClick={(event) => {
              event.preventDefault()
              onPageChange(Math.max(1, page - 1))
            }}
          >
            <ChevronLeft className="size-3.5" />
          </PaginationLink>
        </PaginationItem>
        {pages.map((currentPage) => (
          <PaginationItem key={currentPage}>
            <PaginationLink
              href="#"
              size="icon"
              isActive={currentPage === page}
              className={
                currentPage === page
                  ? 'h-7 w-7 rounded-md border-[#2F6D45] bg-[#2F6D45] text-white hover:bg-[#255C39] hover:text-white'
                  : 'h-7 w-7 rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB]'
              }
              onClick={(event) => {
                event.preventDefault()
                onPageChange(currentPage)
              }}
            >
              {currentPage}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationLink
            href="#"
            size="icon"
            aria-label="Próxima página"
            className="h-7 w-7 rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB]"
            onClick={(event) => {
              event.preventDefault()
              onPageChange(Math.min(pageCount, page + 1))
            }}
          >
            <ChevronRight className="size-3.5" />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
