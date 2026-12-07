"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut, Menu, Moon, Sun, UserRoundPlus, UsersRound } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { primaryButtonClassName } from "@/lib/ui-styles";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function RoomNavbar({ roomId, onlineCount, isHost, onInvite }: {
    roomId: string;
    onlineCount?: number;
    isHost: boolean;
    onInvite: () => void;
}) {
    const { resolvedTheme, setTheme } = useTheme();

    return <header className="flex h-[68px] shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/40 px-4 min-[1001px]:gap-6 min-[1001px]:px-7 max-[380px]:gap-2 max-[380px]:px-3">
        <div className="flex min-w-0 items-center gap-5">
            <Link href="/" aria-label="Pubby home" className="inline-flex shrink-0 items-center gap-2 text-[24px] leading-none font-semibold tracking-[-1.2px] max-[380px]:text-[22px]">
                <Image src="/icon.svg" alt="" width={30} height={30} aria-hidden="true" />
                {/*pubby*/}
            </Link>
            <div className="hidden min-w-0 items-center gap-4 min-[641px]:flex">
                <span className="h-5 w-px bg-border" aria-hidden="true" />
                <div className="flex items-baseline gap-2">
                    <h1 className="text-[11px] text-muted-foreground">Room</h1>
                    <span className="rounded-md bg-black/5 px-2 py-1 text-[11px] text-foreground dark:bg-black/20" title={roomId}>{roomId.slice(0, 8)}</span>
                </div>
            </div>
            <h1 className="sr-only min-[641px]:hidden">Listening room {roomId.slice(0, 8)}</h1>
        </div>

        <div className="ml-auto flex shrink-0 flex-row items-center gap-3 text-[11px] text-muted-foreground min-[761px]:flex-col min-[761px]:items-end min-[761px]:gap-0" aria-label="Room information">
            {onlineCount !== undefined && <>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums">
                    <UsersRound size={13} className="max-[380px]:hidden" aria-hidden="true" />
                    {onlineCount}
                    {/*<span className="hidden min-[761px]:inline">online</span>
                    <span className="sr-only min-[761px]:hidden">online</span>*/}
                </span>
                <span className="hidden text-[10px] min-[761px]:inline">{isHost ? "You’re the host" : "Guest"}</span>
            </>}
        </div>

        <nav className="flex shrink-0 items-center gap-3" aria-label="Room actions">
            <button type="button" onClick={onInvite} className={cn(primaryButtonClassName, "h-9 min-h-9 gap-1.5 p-2.5 text-[11px] font-medium max-[380px]:px-2")}>
                <UserRoundPlus size={14} aria-hidden="true" />
                {/*Invite*/}
            </button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button type="button" aria-label="Room menu" className={cn(primaryButtonClassName, "h-9 min-h-9 gap-1.5 p-2.5 text-[11px] font-medium max-[380px]:px-2 focus:outline-none")}>
                        <Menu size={16} aria-hidden="true" />
                        {/*<span className="max-[380px]:hidden">Menu</span>*/}
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[150px] rounded-none border-border bg-popover p-1.5 text-popover-foreground shadow-[0_12px_30px_#293c2410] dark:shadow-[0_12px_30px_#0008]">
                    <DropdownMenuItem className="cursor-pointer gap-3 rounded-none px-3 py-2.5 text-xs focus:bg-surface focus:text-foreground" onSelect={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
                        {resolvedTheme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                        <span>{resolvedTheme === "dark" ? "Light" : "Dark"} mode</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer gap-3 rounded-none px-3 py-2.5 text-xs focus:bg-surface focus:text-foreground">
                        <Link href="/">
                            <LogOut aria-hidden="true" />
                            <span>Leave room</span>
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </nav>
    </header >;
}
