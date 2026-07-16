import RegisterForm from "../_form/RegisterForm"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-background via-muted/30 to-primary/10 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <UserPlus className="size-6" />
          </div>

          <CardTitle className="text-2xl font-bold">Create Account</CardTitle>

          <CardDescription>
            Register to start using the application.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <RegisterForm>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  required
                />
              </div>

              <Button className="w-full" type="submit">
                <UserPlus className="mr-2 size-4" />
                Create Account
              </Button>
            </div>
          </RegisterForm>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              Sign In
            </Link>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <Link
              href="/login-organizer"
              className="font-medium text-primary hover:underline"
            >
              Login as organizer
            </Link>
            {" | "}
            <Link
              href="/register-organizer"
              className="font-medium text-primary hover:underline"
            >
              Register as organizer
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
