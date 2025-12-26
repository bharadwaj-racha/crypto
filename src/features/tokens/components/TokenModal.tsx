import * as Dialog from "@radix-ui/react-dialog";

export function TokenModal({ name }: { name: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="underline">Details</Dialog.Trigger>
      <Dialog.Content className="bg-[var(--bg-secondary)] p-6 rounded">
        <Dialog.Title>{name}</Dialog.Title>
        <p>Detailed token information</p>
      </Dialog.Content>
    </Dialog.Root>
  );
}
