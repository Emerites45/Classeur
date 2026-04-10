import { Card, CardHeader, CardTitle } from "./ui/card";

export function Header() {  
    return (
        <Card className="p-4">
            <CardHeader className="flex items-center space-x-2">
                <CardTitle className="flex items-center space-x-2"> Classeur</CardTitle>
            </CardHeader>   
        </Card>
    )
}