import { useState } from "react";
import { useCharactersQuery } from "@/hooks/characters/useCharactersQuery";
import Pagination from "@/ui/pagination/Pagination";

const CharacterSkeleton = () => (
    <div className="border border-gray-300 rounded-lg p-4 shadow-sm">
        <div className="w-full h-40 bg-gray-300 rounded-lg animate-pulse"></div>

        <div className="h-4 bg-gray-300 rounded mt-4 w-3/4 animate-pulse"></div>
        <div className="h-4 bg-gray-300 rounded mt-2 w-1/2 animate-pulse"></div>
        <div className="h-4 bg-gray-300 rounded mt-2 w-1/3 animate-pulse"></div>
    </div>
);

const Main = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const { data, isLoading, error } = useCharactersQuery(page, search);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Rick & Morty Characters</h1>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-md shadow-sm
                               focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {error && (
                <p className="text-red-500 font-semibold">
                    Error loading characters
                </p>
            )}

            {isLoading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <CharacterSkeleton key={i} />
                    ))}
                </div>
            )}

            {!isLoading && data?.results && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {data.results.map((ch) => (
                        <div
                            key={ch.id}
                            className="border border-gray-300 rounded-lg p-4 shadow-sm hover:shadow-lg transition"
                        >
                            <img
                                src={ch.image}
                                alt={ch.name}
                                className="w-full rounded-lg mb-4"
                            />

                            <h3 className="text-xl font-semibold">{ch.name}</h3>

                            <p className="mt-1">
                                <span className="font-medium">Status:</span>{" "}
                                <span
                                    className={
                                        ch.status === "Alive"
                                            ? "text-green-600"
                                            : ch.status === "Dead"
                                                ? "text-red-600"
                                                : "text-gray-600"
                                    }
                                >
                                    {ch.status}
                                </span>
                            </p>

                            <p>
                                <span className="font-medium">Species:</span>{" "}
                                {ch.species}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {data?.info && (
                <Pagination
                    currentPage={page}
                    totalPages={data.info.pages}
                    onPageChange={(p) => setPage(p)}
                />
            )}
        </div>
    );
};

export default Main;
