import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030712] px-4">
            {/* Animated Background */}
            <div className="absolute inset-0">
                {/* Glow 1 */}
                <div className="animate-pulse absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/30 blur-3xl"></div>

                {/* Glow 2 */}
                <div className="absolute bottom-[-150px] right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-700/30 blur-3xl"></div>

                {/* Center Glow */}
                <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-3xl"></div>

                {/* Grid */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "50px 50px",
                    }}
                ></div>
            </div>

            {/* Huge TCF */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <h1 className="animate-pulse select-none text-[180px] font-black tracking-[70px] text-white/[0.04] md:text-[420px]">
                    TFC
                </h1>
            </div>

            {/* Card */}
            <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-[0_0_40px_rgba(59,130,246,0.25)] backdrop-blur-2xl">
                {/* Top Light */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

                {/* Logo */}
                <div className="mb-6 flex justify-center">
                    <Link href="/">
                        <img
                            src="/logo.png"
                            alt="TCF Logo"
                           className="h-[100px] w-[100px] object-contain drop-shadow-lg"
                        />
                    </Link>
                </div>

                {children}
            </div>
        </div>
    );
}
