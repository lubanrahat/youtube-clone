import { Sidebar, SidebarContent } from "@/components/ui/sidebar";

export function HomeSidebar() {
    return (
        <Sidebar className="pt-16 z-40 border-none">
            <SidebarContent className="bg-background"></SidebarContent>
        </Sidebar>
    )
}