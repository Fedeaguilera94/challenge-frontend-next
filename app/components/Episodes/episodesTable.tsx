'use client'

import Episodes from "./episodes";
import { useEpisodes } from "@/app/hooks/useEpisodes";

interface EpisodesTableProps {
    characterId1: string;
    characterId2: string;
}

export default function EpisodesTable({
    characterId1,
    characterId2
}: EpisodesTableProps) {
    const {
        sharedEpisodes,
        characterOneEpisodes,
        characterTwoEpisodes,
        loading
    } = useEpisodes(Number(characterId1), Number(characterId2));

    if (loading) {
        return <div>Loading episodes...</div>;
    }

    return (
        <section className="sm:flex-row flex-col flex w-[90%] border-t border-b border-l border-r">
            <div className="sm:w-[34%] w-full" >
                <Episodes title={'Character #1 Episodes'} episodes={characterOneEpisodes || []} />
            </div>
            <div className="sm:w-[34%] w-full">
                <Episodes title={'Characters #1 & #2 Shared Episodes'} episodes={sharedEpisodes || []} className="sm:border-x border-gray-300 h-full border-t md:border-t-0 " />
            </div>
            <div className="sm:w-[34%] w-full" >
                <Episodes title={'Character #2 Episodes'} episodes={characterTwoEpisodes || []} className="border-t md:border-t-0" />
            </div>
        </section>


    )
}