import Link from "next/link"
import { Button } from "@/components/ui/button"

type Props = {
  organizer: {
    name: string
    email: string
    company_name: string
  }
}

export default function OrganizerNavbar({ organizer }: Props) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/dashboard">
          <div className="group flex h-full items-center gap-2 hover:animate-pulse">
            <h1 className="text-4xl font-bold">{organizer.company_name}</h1>
          </div>
        </Link>
        <div className="flex items-center justify-center gap-4">
          <div className="font-thin">
            <p>
              Welcome{" "}
              <span className="font-bold text-blue-400">{organizer.name}</span>
            </p>
          </div>
          <Button variant="destructive">Logout</Button>
        </div>
      </div>
    </nav>
  )
}
