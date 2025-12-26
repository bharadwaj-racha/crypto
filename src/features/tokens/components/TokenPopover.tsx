import * as Popover from "@radix-ui/react-popover";

export function TokenPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger>ℹ️</Popover.Trigger>
      <Popover.Content className="bg-[var(--bg-secondary)] p-2 rounded">
        Market cap, holders, age
      </Popover.Content>
    </Popover.Root>
  );
}
