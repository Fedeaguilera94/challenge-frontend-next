import CardSkeleton from "./cardSkeleton";

export default function CharactersSkeleton({ count = 20 }) {
    return (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {
                Array.from({ length: count }).map((_, i) => (
                    <CardSkeleton key={i} />
                ))
            }
        </div>
    )
}