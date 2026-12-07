import Image from "next/image";
import Link from "next/link";
import { Link2, ListMusic, MessageSquare } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateRoomButton } from "@/components/create-room-button";
import { ThemeToggle } from "@/components/theme-provider";
import styles from "./landing.module.css";
import { cn } from "@/lib/utils";

export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
    const { error } = await searchParams;

    return <div className={cn(styles.page, "relative isolate grid h-dvh min-h-svh grid-rows-[88px_minmax(0,1fr)_44px] overflow-auto bg-[#f6f2e7] text-[var(--landing-ink)] dark:bg-[#1a2a30] max-[600px]:min-h-[680px] max-[600px]:grid-rows-[72px_minmax(0,1fr)_44px]")}>
        <div className={cn(styles.scenery, "pointer-events-none absolute inset-0 -z-2 overflow-hidden")} aria-hidden="true">
            <Image src="/images/pubby-san-francisco-color.png"
                alt="" fill priority sizes="(max-width: 600px) 1200px, 100vw"
                quality={90}
                className={cn(styles.background, "object-cover object-bottom max-[900px]:object-[55%_bottom] max-[600px]:object-[62%_bottom]")}
            />
        </div>
        <header className={cn(styles.container, "relative z-2 flex items-center justify-between gap-6 max-[600px]:gap-4")}>
            <Link href="/" className="inline-flex items-center gap-2.5 text-[29px] font-semibold tracking-[-1.5px] max-[600px]:text-[27px]" aria-label="Pubby home">
                <Image src="/icon.svg" alt="" width={44} height={44} aria-hidden="true" />
                <span>Pubby</span>
            </Link>

            <nav className="flex items-center gap-6 max-[600px]:gap-4" aria-label="Main navigation">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button type="button" className="py-2.5 text-xs text-[var(--landing-muted)] hover:text-[var(--landing-ink)] data-[state=open]:text-[var(--landing-ink)] duration-300 transition-colors hover:text-black/60 dark:hover:text-white/70 dar hover:underline hover:underline-offset-2 hover:decoration-dotted">How it works</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[300px] rounded-none border-[var(--landing-line)] bg-[var(--landing-panel)] p-2 shadow-[0_12px_30px_#293c2410] max-[600px]:w-[min(300px,calc(100vw-40px))]">
                        <DropdownMenuItem className="h-auto items-start gap-3 whitespace-normal rounded-none px-3 py-2 text-left focus:bg-[#f2efe6] focus:text-[var(--landing-ink)] dark:focus:bg-[#203638]">
                            <Link2 size={17} className="mt-[3px] shrink-0 text-[var(--landing-muted)]" />
                            <span><strong className="mb-[3px] block text-xs font-semibold">Make a room</strong><span className="block text-[11px] leading-[1.6] text-[var(--landing-muted)]">Share the link with your friends.</span></span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="h-auto items-start gap-3 whitespace-normal rounded-none px-3 py-2 text-left focus:bg-[#f2efe6] focus:text-[var(--landing-ink)] dark:focus:bg-[#203638]">
                            <ListMusic size={17} className="mt-[3px] shrink-0 text-[var(--landing-muted)]" />
                            <span><strong className="mb-[3px] block text-xs font-semibold">Build the queue</strong><span className="block text-[11px] leading-[1.6] text-[var(--landing-muted)]">Everyone can add a YouTube video.</span></span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="h-auto items-start gap-3 whitespace-normal rounded-none px-3 py-2 text-left focus:bg-[#f2efe6] focus:text-[var(--landing-ink)] dark:focus:bg-[#203638]">
                            <MessageSquare size={17} className="mt-[3px] shrink-0 text-[var(--landing-muted)]" />
                            <span><strong className="mb-[3px] block text-xs font-semibold">Settle in</strong><span className="block text-[11px] leading-[1.6] text-[var(--landing-muted)]">Listen together and chat along.</span></span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <ThemeToggle className="size-9 min-h-9 border-[var(--landing-line)] bg-[#ffffff25] p-2 text-[var(--landing-ink)] hover:bg-[#ffffff60] dark:bg-[#ffffff08]" />
            </nav>
        </header>
        <main className={cn(styles.main, "grid min-h-0 place-items-center px-8 py-12 max-[600px]:px-[22px] max-[600px]:py-8")}>
            <section className={cn(styles.hero, "w-full max-w-[1120px] -translate-y-4 text-center")} aria-labelledby="landing-title">
                {/*<p className="inline-flex items-center justify-center gap-[9px] text-[10px] text-[var(--landing-muted)] uppercase max-[600px]:text-[8px] max-[600px]:tracking-[1.3px]">
                    <Headphones size={13} aria-hidden="true" />
                    For the songs you share
                </p>*/}
                <h1 className="font-serif tracking-normal mt-7 mb-4  text-[clamp(48px,5.5vw,82px)] leading-[1.12] font-medium text-balance max-[900px]:mx-auto max-[900px]:max-w-[700px] max-[600px]:my-6 max-[600px]:text-[clamp(42px,10.5vw,58px)] max-[600px]:tracking-[-2px] [&>em]:font-medium [&>em]:italic max-[600px]:[&>em]:block" id="landing-title">
                    Good music,{" "}
                    <span className=" tracking-tight">Better together</span>
                </h1>
                <p className="mx-auto max-w-[650px] text-[15px] leading-[1.9] text-pretty text-[var(--landing-muted)] max-[600px]:max-w-[340px] max-[600px]:text-[13px] max-[600px]:leading-[1.85]">
                    One room, your favorite people, and whatever’s on repeat.
                    <br className="max-[600px]:hidden" />
                    Share a link, pass the aux, and stay a little longer.
                </p>
                <div className={cn(styles.actions, "mt-[44px] flex justify-center [&>div]:max-w-[480px] max-[600px]:mt-[27px]")}><CreateRoomButton className="min-h-[46px] rounded-[3px] border-[#29352c] bg-[#29352c] px-6 py-[11px] text-xs font-medium text-[#fffdf6] shadow-[0_3px_7px_#2636281c,inset_0_1px_#ffffff18] hover:bg-[#39483c] hover:brightness-100 dark:border-[#f2f1e5] dark:bg-[#f2f1e5] dark:text-[#263529] dark:hover:bg-white ring-2 dark:ring-white/30 ring-black/20" /></div>
                {/*<p className="mt-[15px] text-[10px] text-[var(--landing-muted)]"f>No account needed. Just bring a good track.</p>*/}
                {error &&
                    <p role="alert" className="mt-3 text-xs text-[#922c24] dark:text-[#ffc2ad]">
                        Could not create a room. Please try again.
                    </p>
                }
            </section>
        </main>
        <footer className={cn(styles.container, "flex items-center justify-between gap-4 text-[10px] text-[#fffdf1] [text-shadow:0_1px_4px_#152016a0] max-[600px]:justify-center max-[600px]:text-[9px] max-[600px]:[&>span:last-child]:hidden")}><span>Different places. Same soundtrack.</span><span>Made for good company.</span></footer>
    </div>;
}
