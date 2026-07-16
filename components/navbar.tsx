import Image from "next/image"
import { Button } from "./ui/button"
import Link from "next/link"
import { Search } from "lucide-react"
import { Input } from "./ui/input"

type Props = {
  user?: any
}

export default function Navbar({ user }: Props) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/">
          <div className="group flex h-full items-center gap-2 hover:animate-pulse">
            <div className="relative h-12 w-12 rounded-full border-2 bg-white transition-transform duration-300 group-hover:scale-105">
              <Image src="/tixgo.png" alt="TixGo Logo" width={60} height={60} />
            </div>
            <h1 className="text-4xl font-bold">TixGo</h1>
          </div>
        </Link>
        {!user ? <AuthMenu /> : <LoggedInMenu />}
      </div>
    </nav>
  )
}

function AuthMenu() {
  return (
    <div>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="rounded-full px-4 shadow-sm transition-transform hover:scale-[1.02]"
      >
        <Link href="/login">Login</Link>
      </Button>
      <Button
        asChild
        size="lg"
        className="rounded-full px-4 shadow-sm transition-transform hover:scale-[1.02]"
      >
        <Link href="/register">Register</Link>
      </Button>
    </div>
  )
}

function LoggedInMenu() {
  return (
    <div className="flex items-center justify-center gap-x-4">
      <form
        action="/"
        method="get"
        className="m-0 flex items-center justify-between gap-x-2 p-0"
      >
        <Input type="text" placeholder="Search events..." name="title" />
        <Button type="submit" size="lg">
          <Search />
        </Button>
      </form>
      <Button
        asChild
        size="lg"
        className="rounded-full px-4 shadow-sm transition-transform hover:scale-[1.02]"
      >
        <Link href="/my-tickets">My Tickets</Link>
      </Button>
    </div>
  )
}
