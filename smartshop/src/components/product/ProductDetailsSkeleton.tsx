import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailsSkeleton() {
    return (
        <div className="p-6 grid md:grid-cols-2 gap-10 shadow-2xl rounded-2xl bg-white">

            {/* Image */}
            <Skeleton className="w-full h-[400px] rounded-xl" />

            {/* Info */}
            <div className="space-y-4 ">
                <Skeleton className="h-6 w-2/3 shadow-lg" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-10 w-1/2" />
            </div>
        </div>
    );
}