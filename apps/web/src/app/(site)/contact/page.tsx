import { ContactView } from "@/views/contact";
import { load } from "@/lib/page";

export const metadata = { title: "Contact" };
export default async function Page() {
  const { c } = await load();
  return <ContactView c={c} />;
}
