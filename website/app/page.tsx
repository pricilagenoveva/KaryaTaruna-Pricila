import { redirect } from "next/navigation";

export default function Home() {
  // langsung redirect ke login
  redirect("/login");
}
