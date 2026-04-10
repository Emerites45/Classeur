import { buttonVariants } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import Link from "next/link";

export default async  function Home() {
  return (
    <Card>
        <CardHeader className="flex items-center space-x-2">
          <CardTitle className="flex items-center space-x-2"> page admin  </CardTitle>
        </CardHeader>   

        <CardContent className="flex flex-col gap-4">
            

             <Link className={buttonVariants({size:"lg" , variant: "outline"})}
             href="/admin/citation/new "> Cree une citation </Link>
            
        </CardContent>
    </Card>
  );
}