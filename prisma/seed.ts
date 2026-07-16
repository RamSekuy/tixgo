import prisma from "../lib/prisma"
import insertUser from "./seedUtil/user"
import insertEvent from "./seedUtil/event"
import insertServices from "./seedUtil/service"
import insertTransaction from "./seedUtil/transaction"

const main = async () => {
  const _services = await insertServices()
  const _userData = await insertUser()
  const _events = await insertEvent(_userData.orgnanizer.id)
  await Promise.all([
    insertTransaction(_userData.user.id, _events[0].id, "STANDARD"),
    insertTransaction(_userData.user.id, _events[1].id, "VIP"),
  ])
  // const _events = await insertEvent("b0110c33-3cbd-4c3c-9020-045ec47d1ab1")
}
main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
