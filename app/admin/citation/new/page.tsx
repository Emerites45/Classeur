import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";


export default function Home() {
  return (

    <Card>
          <CardHeader>
              <CardTitle>
                  Creation de citation
              </CardTitle>
          </CardHeader>

          <CardContent>

<form action="/api/citations" method="POST"  className="flex flex-col gap-2">

              <Label>Citation <Input name="citation" /> </Label>
              <Label>Auteur <Input name="author" />  </Label>
              <Button type="submit"> submit </Button>

          </form>
          </CardContent>
      </Card>
  );
}