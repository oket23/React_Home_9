interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const pages = [];

    const createRange = (start: number, end: number) => {
        for (let i = start; i <= end; i++) pages.push(i);
    };

    if (totalPages <= 7) {
        createRange(1, totalPages);
    }
    else {
        pages.push(1);
        pages.push(2);

        if (currentPage > 4) pages.push("...");

        const start = Math.max(3, currentPage - 1);
        const end = Math.min(totalPages - 2, currentPage + 1);
        createRange(start, end);

        if (currentPage < totalPages - 3) pages.push("...");

        pages.push(totalPages - 1);
        pages.push(totalPages);
    }

    return (
        <div className="flex justify-center items-center gap-2 mt-8">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded-md text-white ${
                    currentPage === 1
                        ? "bg-gray-400"
                        : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
                ◀
            </button>

            {pages.map((p, i) =>
                p === "..." ? (
                    <span key={i} className="px-2">...</span>
                ) : (
                    <button
                        key={i}
                        onClick={() => onPageChange(Number(p))}
                        className={`px-3 py-1 rounded-md border ${
                            p === currentPage
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white hover:bg-gray-200"
                        }`}
                    >
                        {p}
                    </button>
                )
            )}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded-md text-white ${
                    currentPage === totalPages
                        ? "bg-gray-400"
                        : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
                ▶
            </button>
        </div>
    );
};

export default Pagination;
