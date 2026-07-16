import bcrypt from "bcrypt"

const salt = await bcrypt.genSalt(10)
export const hash = async (pw: string) => await bcrypt.hash(pw, salt)
export const compare = async (input: string, password: string) =>
  await bcrypt.compare(input, password)
