import Link from "next/link";
import { ExternalLink, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

const INSTAGRAM_URL = "https://www.instagram.com/saekoartes/";
const WHATSAPP_URL =
  "https://wa.me/5511972169860?text=Olá!%20Tenho%20interesse%20em%20um%20amigurumi.";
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

      {/* Botão flutuante do WhatsApp com efeito magnético */}
      <MagneticButton
        strength={0.4}
        className="fixed bottom-6 right-6 z-50"
      >
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale conosco pelo WhatsApp"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:bg-whatsapp/85 hover:scale-105 transition-all duration-200"
        >
          <MessageCircle size={26} />
        </Link>
      </MagneticButton>
    </>
  );
}
