"use client"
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
import { LogIn } from "lucide-react"
import Link from "next/link"
import RegisterOrganizerForm from "../_form/RegisterOrganizerForm"

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <LogIn className="size-6" />
          </div>

          <CardTitle className="text-2xl font-bold">
            Organizer Register Form
          </CardTitle>

          <CardDescription>
            Sign up to create your organizer account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <RegisterOrganizerForm>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="user@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>

                  <button
                    type="button"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>

              <Button className="w-full" type="submit">
                <LogIn className="mr-2 size-4" />
                Sign Up
              </Button>
            </div>
          </RegisterOrganizerForm>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an organier account?{" "}
            <Link
              href="/login-organizer"
              className="font-medium text-primary hover:underline"
            >
              Login
            </Link>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              Login as user
            </Link>
            {" | "}
            <Link
              href="/register"
              className="font-medium text-primary hover:underline"
            >
              Register as user
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
