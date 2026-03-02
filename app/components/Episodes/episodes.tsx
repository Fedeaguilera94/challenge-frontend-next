import { Episode } from "@/app/types/episode/episode";

interface EpisodesProps {
    title: string;
    episodes: Array<Episode> | null
    className?: string;
    characterName?: string;
}

export default function Episodes({
    title,
    episodes,
    className,
}: EpisodesProps) {
    return (
        <div className={`flex flex-col ${className}`}>
            <div className="h-10 border-b text-center p-2.5">
                <h2 className="overflow-hidden text-ellipsis whitespace-nowrap font-bold uppercase">{title}</h2>
            </div>
            {episodes && episodes.length > 0 ? (
                <ul>
                    {episodes.map((episode, index) => (
                        <li key={index} className="pl-1.5">
                            <span>{index + 1}</span> - <span>Episode: {episode.name} - {episode.episode}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center">No episodes available.</p>
            )}
        </div>
    )
}