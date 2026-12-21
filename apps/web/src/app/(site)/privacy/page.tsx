import { PrivacyView } from "@/views/privacy";
import { load } from "@/lib/page";

export const metadata = { title: "Privacy notice" };
export default async function Page() {
  const { c } = await load();
  return <PrivacyView c={c} />;
}
