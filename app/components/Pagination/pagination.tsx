'use client'

type PaginationProps = {
    page: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    totalPages?: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    page,
    hasNextPage,
    hasPrevPage,
    onPageChange,
    totalPages
}: PaginationProps) {
    return (
        <div className="w-full flex justify-center mt-4">
            <div>
                {
                    hasPrevPage &&
                    <button
                        className="mr-2 cursor-pointer p-1.5 font-bold"
                        onClick={() => onPageChange(page - 1)}
                    >
                        Prev
                    </button>
                }
                <span>{page}/{totalPages}</span>
                {
                    hasNextPage &&
                    <button
                        className="ml-2 cursor-pointer p-1.5 font-bold"
                        onClick={() => onPageChange(page + 1)}
                    >
                        Next
                    </button>
                }
            </div>
        </div>
    )

}