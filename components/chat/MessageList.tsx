"use client";

import { motion } from "framer-motion";
import MapCard from "./MapCard";
import DataTableCard from "./DataTableCard";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  kind?: "map" | "table";
  map?: { lat: number; lng: number; zoom?: number };
  table?: { columns: string[]; rows: (string | number)[][] };
};

export default function MessageList({ messages }: { messages: ChatMessage[] }) {
  return (
    <div className="space-y-6">
      {messages.map((m) => (
        <motion.div
          key={m.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
        >
          <div
            className={[
              "max-w-[85%] leading-relaxed",
              m.role === "user"
                ? "liquid-glass liquid-radius px-4 py-3"
                : "px-1 py-1",
            ].join(" ")}
          >
            <div className="text-[15px] whitespace-pre-wrap">{m.content}</div>

            {m.kind === "map" && m.map && (
              <div className="mt-3">
                {/* maps in a glass card */}
                <div className="liquid-glass liquid-radius p-1">
                  <MapCard lat={m.map.lat} lng={m.map.lng} zoom={m.map.zoom ?? 1.5} />
                </div>
              </div>
            )}

            {m.kind === "table" && m.table && (
              <div className="mt-3">
                <div className="liquid-glass liquid-radius p-3 overflow-x-auto">
                  <DataTableCard columns={m.table.columns} rows={m.table.rows} />
                </div>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
