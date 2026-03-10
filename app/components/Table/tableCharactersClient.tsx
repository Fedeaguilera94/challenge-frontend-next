'use client'

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import { ApiResponse } from "@/app/types/api/characters";

import CharacterCard from "../Character/characterCard";
import Pagination from "../Pagination/pagination";


interface TableCharactersClientProps {
    title: string;
    initialData: ApiResponse;
    keyParam: "table1Page" | "table2Page";
    initialPage: number;
}

export default function TableCharactersClient({
    title,
    initialData,
    keyParam,
    initialPage
}: TableCharactersClientProps) {


    const router = useRouter();
    const searchParams = useSearchParams();

    const [data, setData] = useState<ApiResponse>(initialData);
    const [currentPage, setCurrentPage] = useState(initialPage || 1);


    const handleChangePage = async (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set(keyParam, newPage.toString());

        const response = await fetch(`/api/characters?page=${newPage}`);

        const newData = await response.json();
        setData(newData);
        setCurrentPage(newPage);

        router.push(`/?${params.toString()}`, { scroll: false });

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }

    return (
        <div>
            <div className="h-10">
                <h2 className="text-center font-bold uppercase border">
                    {title}
                </h2>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-4" >
                {
                    data.results.map(character => {
                        return (
                            <CharacterCard
                                table={keyParam}
                                key={character.id}
                                character={character}
                            />
                        )
                    })
                }
            </div>
            <Pagination
                totalPages={data.info.pages}
                page={currentPage}
                hasNextPage={!!data.info?.next}
                hasPrevPage={!!data.info?.prev}
                onPageChange={handleChangePage}
            />
        </div>
    )

}