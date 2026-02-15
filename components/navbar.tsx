"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { engineeringItems, kalibrasiItems } from "@/lib/constant";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signIn, signOut, useSession } from "next-auth/react";
import { ModeToggle } from "./theme-toggle";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <header className="border-b fixed top-0 w-full z-50 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 grid-cols-2 items-center p-4">
        <Link
          href="/"
          className="lg:text-2xl text-md font-bold justify-self-start "
        >
          ENGINEERING PSR 1
        </Link>

        {/* Desktop Menu */}

        <NavigationMenu
          viewport={false}
          className="hidden lg:flex justify-self-center"
        >
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent ">
                Engineering Menu
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-48 p-2">
                  {engineeringItems.map((item) => (
                    <NavigationMenuLink href={item.href} key={item.id}>
                      {item.title}
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Kalibrasi Menu</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-40 p-2">
                  {kalibrasiItems.map((item) => (
                    <NavigationMenuLink href={item.href} key={item.id}>
                      {item.title}
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2 justify-self-end">
          {session?.user ? (
            <div className="hidden md:flex items-center gap-2">
              <p className="text-sm">Hi, {session.user.name}</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar>
                      <AvatarImage
                        src={session.user.image || ""}
                        alt={session.user.name || "User Avatar"}
                      />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-auto mx-4">
                  <DropdownMenuGroup>
                    <DropdownMenuItem variant="destructive">
                      <Button
                        variant="ghost"
                        onClick={() => signOut()}
                        className="p-0 h-auto"
                      >
                        Log Out
                      </Button>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Button
              onClick={() => signIn("google")}
              variant="outline"
              size="lg"
            >
              Login
            </Button>
          )}

          {/* Theme Toggle */}
          <ModeToggle />

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="default" size="icon">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent showCloseButton={false}>
                <SheetHeader>
                  <SheetTitle>Engineering PSR 1</SheetTitle>
                  <SheetDescription>
                    This sheet doesn&apos;t have a close button in the top-right
                    corner. Click outside to close.
                  </SheetDescription>
                </SheetHeader>
                <Accordion type="multiple" className="max-w-lg px-4">
                  <AccordionItem value="engineering">
                    <AccordionTrigger>Engineering Menu</AccordionTrigger>
                    {engineeringItems.map((item) => (
                      <Link href={item.href} key={item.id}>
                        <AccordionContent className="text-muted-foreground text-sm hover:bg-accent rounded-lg p-2">
                          {item.title}
                        </AccordionContent>
                      </Link>
                    ))}
                  </AccordionItem>
                  <AccordionItem value="kalibrasi">
                    <AccordionTrigger>Kalibrasi Menu</AccordionTrigger>
                    {kalibrasiItems.map((item) => (
                      <Link href={item.href} key={item.id}>
                        <AccordionContent className="text-muted-foreground text-sm hover:bg-accent rounded-lg p-2">
                          {item.title}
                        </AccordionContent>
                      </Link>
                    ))}
                  </AccordionItem>
                </Accordion>
                <SheetFooter>
                  {session?.user ? (
                    <div className="flex items-center justify-between bg-accent rounded-md p-2">
                      <div className="flex items-center gap-2">
                        <Avatar>
                          <AvatarImage
                            src={session.user.image || ""}
                            alt={session.user.name || "User Avatar"}
                          />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>

                        <p className="text-sm">Hi, {session.user.name}</p>
                      </div>
                      <Button variant="secondary" onClick={() => signOut()}>
                        Log Out
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button onClick={() => signIn("google")}>Login</Button>
                      <SheetClose asChild>
                        <Button variant="outline">Close</Button>
                      </SheetClose>
                    </>
                  )}
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
