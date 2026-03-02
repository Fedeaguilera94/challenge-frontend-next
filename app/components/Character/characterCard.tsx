'use client'

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image"
import { showToast } from "nextjs-toast-notify";

import { Character } from "@/app/types/character/character";
import { getNextParams } from "@/app/utils/selectCard";

import StatusBadge from "./statusBadge";

interface CharacterCardProps {
    character: Character;
    table: 'table1Page' | 'table2Page';
}

export default function CharacterCard({ character, table }: CharacterCardProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const maskSvg = `url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' viewBox='-0.1 -0.1 1.2 1.2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolygon points='0.5 -0.08, 1 0.20, 1 0.80, 0.5 1.08, 0 0.80, 0 0.20' fill='%23fff' stroke='%23fff' stroke-width='0.18' stroke-linejoin='round'/%3E%3C/svg%3E")`;

    const handleSelect = () => {
        const result = getNextParams(searchParams, table, character.id.toString())
        if (result.error) {
            showToast.error(result.error, {
                duration: 3000,
                progress: true,
                position: "top-center",
                transition: "swingInverted",
                icon: '',
                sound: false,
            });
        }

        if (result.url) {
            router.push(result.url, { scroll: false });
        }
    }

    const isSelected = table === "table1Page" && searchParams.get('selectedCharacter1') === character.id.toString() ||
        table === "table2Page" && searchParams.get('selectedCharacter2') === character.id.toString();

    return (
        <div
            className={`w-full p-2.5 bg-[#00697e40] border-[#00cbf5] border-2 rounded-lg cursor-pointer
             ${isSelected && 'rounded-lg border-sky-200 shadow-[0_0_2px_#fff,inset_0_0_2px_#fff,0_0_5px_#08f,0_0_15px_#08f,0_0_30px_#08f]'}`}
            aria-label="Select character"
            onClick={handleSelect}
        >
            <div
                className="relative w-full aspect-[1/1.2] overflow-hidden"
                style={{
                    WebkitMaskImage: maskSvg,
                    maskImage: maskSvg,
                    maskSize: "100% 100%",
                    maskRepeat: "no-repeat"
                }}>
                <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                    className="object-cover h-full w-full"
                />
            </div>
            <div>
                <span className="block mt-2 text-base font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                    {character.name}
                </span>
                <span className="block text-sm overflow-hidden text-ellipsis whitespace-nowrap">
                    {character.species}
                </span>
            </div>
            <StatusBadge
                status={character.status}
            />
        </div>
    )
}