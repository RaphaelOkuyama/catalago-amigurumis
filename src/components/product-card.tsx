import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { AmigurumiProduct } from "@/types/product";

const WHATSAPP_NUMBER = "5511972169860";

interface ProductCardProps {
  product: AmigurumiProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, tenho interesse no amigurumi: ${product.name}`
  )}`;

  return (
    <article className="group flex flex-col rounded-3xl overflow-hidden bg-muted/60 backdrop-blur-sm border border-border/50 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-border/80 hover:-translate-y-1">

      {/* Imagem: proporção 4/5, mais editorial */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={`Amigurumi ${product.name} feito à mão pela Saeko Artes`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        {/* Overlay de escurecimento suave */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500 ease-out" />
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col flex-1 p-5 gap-2.5">
        <h3 className="font-semibold text-foreground text-base leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground flex-1 leading-relaxed">
          {product.description}
        </p>

        {/*
          Botão de encomenda:
          - Touch: sempre visível (translate-y-0 padrão)
          - Desktop com mouse: desliza de baixo no hover (can-hover)
        */}
        <div className="mt-3 h-10 overflow-hidden rounded-full">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Encomendar ${product.name} no WhatsApp`}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground text-sm font-medium
                       transition-transform duration-300 ease-out
                       can-hover:translate-y-full can-hover:group-hover:translate-y-0"
          >
            <MessageCircle size={14} />
            Encomendar no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
