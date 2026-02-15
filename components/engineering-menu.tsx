import { Button } from "@/components/ui/button";
import Link from "next/link";
import { engineeringItems } from "@/lib/constant";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function EngineeringMenu() {
  return (
    <section className="min-h-screen  max-w-7xl mx-auto flex flex-wrap justify-center  items-center flex-col gap-4 ">
      <div className="mt-4">
        <h1 className="text-4xl  font-semibold">Engineering Menu</h1>
      </div>
      <div className="grid lg:grid-cols-4 place-items-center md:grid-cols-2 sm:grid-cols-1 gap-4 px-10 w-full">
        {engineeringItems.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.id}
              size="default"
              className="w-full  m-4 hover:scale-105 transition-transform shadow-lg"
            >
              <div className=" h-40 flex items-center justify-center">
                <Icon size={100} />
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>
                  This card uses the small size variant.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button size="sm" className="w-full" asChild>
                  <Link href={item.href}>Selengkapnya</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
