import { TokenTabs } from "@/features/tokens/components/TokenTabs";

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto p-4">
      <h1 className="text-xl font-semibold mb-6">Token Discovery</h1>
      <TokenTabs />
    </main>
  );
}
