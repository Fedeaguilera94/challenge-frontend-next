import { Character } from "@/app/types/character/character"

interface StatusBadgeProps {
    status: Character['status']
}

export default function StatusBadge({ status }: StatusBadgeProps) {
    const statusColors = {
        'Alive': 'bg-green-500',
        'Dead': 'bg-red-500',
        'unknown': 'bg-gray-500'
    }

    return (
        <div className="flex gap-2.5 items-center">
            <span className={`inline-block w-3 h-3 rounded-full ${statusColors[status]}`} />
            <span className="capitalize text-sm">
                {status}
            </span>
        </div>
    )
}