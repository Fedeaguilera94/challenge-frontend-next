import { use } from "react";

import { ApiResponse } from "@/app/services/characters";
import TableCharactersClient from "./tableCharactersClient";

interface TableCharacterProps {
    title: string;
    promise: Promise<ApiResponse>;
    keyParam: 'table1Page' | 'table2Page';
    initialPage: number;
}

export default function TableCharacters({ title, promise, keyParam, initialPage }: TableCharacterProps) {
    const data = use(promise);

    return (
        <TableCharactersClient
            title={title}
            initialData={data}
            keyParam={keyParam}
            initialPage={initialPage}
        />
    )
}