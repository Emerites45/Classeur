import { buttonVariants } from "@/src/components/ui/button";
import { Card, CardHeader, CardContent } from "@/src/components/ui/card";
import Link from "next/link";


export default function Home() {
  return (
    <div>

      <Card>
        <CardHeader>
          <h2 className="text-2xl font-bold">Classeur home</h2>  
        </CardHeader>

        <CardContent>
 <Link href="/admin"  className={buttonVariants({size:"lg" , variant: "outline"})}>
       /admin 
       </Link>
        </CardContent>
      </Card>
     
    </div>
   
  );
}
