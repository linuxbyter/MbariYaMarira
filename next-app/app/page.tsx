import FamilyTree3D from "@/components/tree/FamilyTree3D"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Family Tree Orchard</h1>
          <p>Your family tree standing in a beautiful orchard</p>
          <Button className="mt-2">Add Family Member</Button>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
      <FamilyTree3D />
    </div>
  )
}
