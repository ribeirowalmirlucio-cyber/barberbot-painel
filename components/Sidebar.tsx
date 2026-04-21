"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, CalendarDays, Users, Scissors,
  ClipboardList, Settings, MessageSquare, Clock,
} from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/barbeiros", label: "Barbeiros", icon: Scissors },
  { href: "/servicos", label: "Serviços", icon: ClipboardList },
  { href: "/lista-espera", label: "Lista de Espera", icon: Clock },
  { href: "/mensagens", label: "Mensagens", icon: MessageSquare },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-56 shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col">
      <div className="px-5 py-5 border-b border-zinc-800">
        <span className="text-sm font-bold tracking-wider text-zinc-100 uppercase">✂️ BarberBot</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-amber-500 text-zinc-900 font-semibold"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="px-5 py-4 border-t border-zinc-800 text-xs text-zinc-600">
        Minha Barbearia
      </div>
    </aside>
  );
}
