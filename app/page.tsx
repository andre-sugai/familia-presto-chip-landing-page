import { MapPin, Instagram, Globe, UtensilsCrossed } from "lucide-react"
import { WineLogo } from "@/components/wine-logo"
import { StarRating } from "@/components/star-rating"
import { ActionButton } from "@/components/action-button"

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        <div className="rounded-2xl bg-card px-6 py-10 shadow-2xl shadow-black/30 md:px-8 md:py-12">
          {/* Logo */}
          <div className="mb-8 animate-scale-in delay-100">
            <WineLogo />
          </div>

          {/* Heading */}
          <div className="mb-8 text-center animate-fade-in-up delay-300">
            <h1 className="mb-3 text-xl font-bold text-card-foreground text-balance md:text-3xl">
              Sua opinião é muito importante!
            </h1>
            <div className="my-4 animate-fade-in-up delay-500">
              <StarRating count={5} />
            </div>
            <p className="text-base leading-relaxed text-muted-foreground md:text-base">
              Avalie sua experiência e ajude outros clientes a nos conhecer
            </p>
          </div>


          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <div className="animate-fade-in-up delay-600">
              <ActionButton
                href="https://g.page/r/CSnTDmTzQFtFEAE/review"
                icon={<MapPin className="h-5 w-5" />}
                label="Avaliar no Google Maps"
                variant="primary"
              />
            </div>
            <div className="animate-fade-in-up delay-700">
              <ActionButton
                href="https://www.instagram.com/familiapresto/"
                icon={<Instagram className="h-5 w-5" />}
                label="Siga no Instagram"
                variant="secondary"
              />
            </div>
            <div className="animate-fade-in-up delay-800">
              <ActionButton
                href="#"
                icon={<Globe className="h-5 w-5" />}
                label="Visite nosso site"
                variant="outline"
              />
            </div>
            <div className="animate-fade-in-up delay-900">
              <ActionButton
                href="#"
                icon={<UtensilsCrossed className="h-5 w-5" />}
                label="Veja nosso Cardápio"
                variant="outline"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-foreground/40 animate-fade-in-up delay-1000">
          Desenvolvido por Orbee360
        </p>
      </div>
    </main>
  )
}
