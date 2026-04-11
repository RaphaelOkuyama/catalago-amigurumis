import Link from "next/link";
import { ExternalLink, MessageCircle } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/saeko.artes";
const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20em%20um%20amigurumi.";
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {CURRENT_YEAR} Saeko Artes. Todos os direitos reservados.
            </p>

            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir Saeko Artes no Instagram"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink size={16} />
              @saeko.artes
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <Link
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20b858] hover:scale-105 transition-all"
      >
        <MessageCircle size={26} />
      </Link>
    </>
  );
}
