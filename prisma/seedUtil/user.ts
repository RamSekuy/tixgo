import { hash } from "../../lib/bcrypt"
import prisma from "../../lib/prisma"

export default async function insertUser() {
  const pw = await hash("Admin123")
  const user = await prisma.user.create({
    data: {
      email: "user@gmail.com",
      password: pw,
      name: "Test User",
    },
  })

  const orgnanizer = await prisma.organizer.create({
    data: {
      name: "Test Organizer",
      company_name: "Test Company",
      email: "organizer@gmail.com",
      password: pw,
    },
  })
  console.log("Insert User Complete")
  return { user, orgnanizer }
}
