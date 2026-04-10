import { Card, CardTitle } from "@/src/components/ui/card";

export default function Loading() {
    return (
      <Card className="w-full animate-pulse">
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <CardTitle className="flex items-center space-x-2 mt-4">
          Loading ................
        </CardTitle>    
      </Card>
    )
}