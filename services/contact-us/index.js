"use server"

import { getDb } from "@/firebase"

const submitForm = async (prevState, payload) => {
  try {
    const email = payload.get("email")
    const fullname = payload.get("fullname")
    const projectBudget = payload.get("projectBudget")
    const referral = payload.get("referral")
    const projectDescription = payload.get("projectDescription")
    const scope = payload.get("scope")

    const scopeString = scope?.join(", ")
    const database = await getDb()
    await database.collection("contactUs").add({
      email,
      fullname,
      projectBudget,
      referral,
      projectDescription,
      scope: scopeString,
    })
    return {
      success: true,
      message: "Form submitted!",
    }
  } catch (error) {
    console.log("error:", error)
    return {
      success: false,
      message: "Error while submitting form!",
    }
  }
}

export { submitForm }
