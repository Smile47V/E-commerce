import { Skeleton } from "@/components/ui/skeleton";

export default function ProductSkeleton() {
    return (
        <div className="rounded-2xl shadow-md p-4 space-y-4">
            {/* Image */}
            <Skeleton className="w-full h-48 rounded-xl" />

            {/* Title */}
            <Skeleton className="h-4 w-3/4" />

            {/* Rating */}
            <Skeleton className="h-4 w-1/2" />

            {/* Price */}
            <Skeleton className="h-5 w-1/3" />

            {/* Button */}
            <Skeleton className="h-10 w-full rounded-xl" />
        </div>
    );
}