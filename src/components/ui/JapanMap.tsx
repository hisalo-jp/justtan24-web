"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Image from "next/image";

// 日本地図（おおよその相対座標ベース）
// ※画像の表示領域に対して、x=左からの割合, y=上からの割合
const LOCATIONS = [
    { id: "tokyo", name: "東京都", x: 67, y: 64 },
    { id: "gunma1", name: "群馬県", x: 63, y: 59 },
    { id: "gunma2", name: "", x: 63.5, y: 58.5 },
    { id: "niigata", name: "新潟県", x: 61.5, y: 52 },
    { id: "osaka", name: "大阪府", x: 45, y: 70.5 },
];

export function JapanMap() {
    return (
        <div className="relative w-full aspect-square max-w-[600px] mx-auto p-8">
            {/* ベース地図 */}
            <div className="absolute inset-0 flex items-center justify-center opacity-40 select-none pointer-events-none">
                <embed
                    src="/japan-map.svg"
                    className="w-full h-full"
                    type="image/svg+xml"
                />
            </div>

            {/* グローエフェクト用の背景 */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyan-900/10 to-transparent pointer-events-none" />

            {/* 各店舗のピン */}
            {LOCATIONS.map((loc, i) => (
                <motion.div
                    key={loc.id}
                    className="absolute flex items-center justify-center group cursor-pointer"
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    initial={{ opacity: 0, scale: 0, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.3 + (i * 0.15)
                    }}
                >
                    {/* ピンと波紋 */}
                    <div className="relative flex items-center justify-center">
                        <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,1)] z-10 relative" />
                        <div className="w-4 h-4 bg-cyan-400/50 rounded-full absolute animate-ping z-0" />
                    </div>

                    {/* ツールチップ（ホバー時・または常時少し見せる） */}
                    {loc.name && (
                        <motion.div
                            className="absolute top-1/2 -translate-y-1/2 left-full ml-4 whitespace-nowrap bg-black/80 backdrop-blur-md px-3 py-1.5 border border-white/20 rounded-lg text-xs font-bold text-white/90 z-20 flex items-center shadow-xl"
                            initial={{ opacity: 0.7, x: -5 }}
                            whileHover={{ opacity: 1, x: 0, scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                        >
                            <MapPin className="w-3 h-3 mr-1 text-cyan-400" />
                            {loc.name}
                        </motion.div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}
