"use client";
import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { PRICING_DATA } from "@/constants/pricing-data";
import { ConnectionSelector } from "./pricing/ConnectionSelector";
import { PlanCard } from "./pricing/PlanCard";
import { PricingHeading } from "./pricing/PricingHeading";
import { Bolt, Gem, Star } from "lucide-react";

const PurchaseModal = dynamic(
  () => import("./pricing/PurchaseModal").then((mod) => mod.PurchaseModal),
  { ssr: false },
);

interface Plan {
  name: string;
  duration: string;
  price?: string;
  devices?: number;
  isFree?: boolean;
}

interface PricingProps {
  pillText?: string;
  title?: React.ReactNode;
  subtitle?: string;
}

const Pricing = ({ pillText, title, subtitle }: PricingProps = {}) => {
  const [connections, setConnections] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  // Ref + Effect pattern to keep latest connections value without
  // writing to ref during render (React 19 compliance).
  const connectionsRef = useRef(connections);
  useEffect(() => {
    connectionsRef.current = connections;
  }, [connections]);

  const currentPrices = PRICING_DATA[connections as keyof typeof PRICING_DATA];

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const handleConnectionsChange = useCallback(
    (n: number) => setConnections(n),
    [],
  );

  const handleBuy = useCallback((plan: Plan) => {
    setSelectedPlan({
      ...plan,
      devices: connectionsRef.current,
    });
    setIsModalOpen(true);
  }, []);

  const monthlyPrices = useMemo(() => {
    const calc = (price: string, months: number) => {
      const num = parseFloat(price.replace(",", "."));
      return (num / months).toLocaleString("cs-CZ", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    };
    return {
      halfYear: calc(currentPrices.halfYear, 6),
      yearly: calc(currentPrices.yearly, 12),
      biyearly: calc(currentPrices.biyearly, 24),
    };
  }, [currentPrices]);

  return (
    <section
      id="pakketten"
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 900px" }}
    >
      {/* Scroll anchor for the /#prijzen nav link — 1 px block at the section
          top so the IntersectionObserver detects the section entering viewport.
          scroll-mt-24 offsets browser-native hash navigation past the navbar. */}
      <span id="prijzen" className="block h-px scroll-mt-24" aria-hidden="true" />

      <div className="absolute inset-0 bg-linear-to-b from-transparent via-france-400/5 to-transparent"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PricingHeading pillText={pillText} title={title} subtitle={subtitle} />

        <div className="scroll-mt-24 text-center mb-16">
          <ConnectionSelector
            active={connections}
            onChange={handleConnectionsChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {/* Free Trial */}
          <PlanCard
            name="Zkušební verze zdarma"
            duration="1 hodina"
            isFree
            connections={1}
            features={[
              "Přístup k základním kanálům",
              "Zákaznická podpora 24/7",
              "Kvalita HD a Full HD",
              "4K dostupné",
              "Kreditní karta není vyžadována",
              "Okamžitá aktivace",
              "Bez závazků",
            ]}
            buttonText="Vyzkoušet 1 hodinu zdarma"
            onBuy={() =>
              handleBuy({
                name: "Zkušební verze zdarma",
                duration: "1 hodina",
                isFree: true,
              })
            }
          />

          {/* 6 Months */}
          <PlanCard
            name="Předplatné na 6 měsíců"
            duration="6 měsíců"
            price={currentPrices.halfYear}
            connections={connections}
            badge={{
              icon: Bolt,
              text: "SLEVA 40 %",
              className: "text-france-400",
            }}
            savingsLabel={`UŠETŘETE - ${monthlyPrices.halfYear} €/měsíc`}
            monthlyPriceLabel={`Pouze ${monthlyPrices.halfYear} € měsíčně`}
            features={[
              "Filmy a seriály na vyžádání",
              "Zákaznická podpora 24/7",
              "4K, Full HD, HD & SD",
              "Rozsáhlá nabídka kanálů",
              "Aktualizace zdarma",
              "Spokojenost nebo vrácení peněz do 30 dnů",
            ]}
            buttonText="Objednat"
            onBuy={() =>
              handleBuy({
                name: "Předplatné na 6 měsíců",
                duration: "6 měsíců",
                price: currentPrices.halfYear,
              })
            }
          />

          {/* 12 Months - POPULAR */}
          <PlanCard
            name="Předplatné na 1 rok"
            duration="1 rok"
            price={currentPrices.yearly}
            isPopular
            connections={connections}
            badge={{
              icon: Star,
              text: "DOPORUČENO | SLEVA 50 %",
              className: "text-france-300",
            }}
            savingsLabel={`OBLÍBENÉ - ${monthlyPrices.yearly} €/měsíc`}
            monthlyPriceLabel={`Pouze ${monthlyPrices.yearly} € měsíčně`}
            features={[
              "Filmy a seriály na vyžádání",
              "Zákaznická podpora 24/7",
              "4K, Full HD, HD & SD",
              "Rozsáhlá nabídka kanálů",
              "Aktualizace zdarma",
              "Spokojenost nebo vrácení peněz do 30 dnů",
            ]}
            buttonText="Objednat"
            onBuy={() =>
              handleBuy({
                name: "Předplatné na 1 rok",
                duration: "1 rok",
                price: currentPrices.yearly,
              })
            }
          />

          {/* 24 Months - BEST VALUE */}
          <PlanCard
            name="Předplatné na 2 roky"
            duration="2 roky"
            price={currentPrices.biyearly}
            isBestValue
            connections={connections}
            badge={{
              icon: Gem,
              text: "NEJLEPŠÍ CENA | SLEVA 60 %",
              className: "text-rouge-500",
            }}
            savingsLabel={`2 ROKY ÚSPOR - ${monthlyPrices.biyearly} €/měsíc`}
            monthlyPriceLabel={`Pouze ${monthlyPrices.biyearly} € měsíčně`}
            features={[
              "Filmy a seriály na vyžádání",
              "VIP zákaznická podpora 24/7",
              "4K, Full HD, HD & SD",
              "Rozsáhlá nabídka kanálů",
              "Prioritní aktualizace",
              "Spokojenost nebo vrácení peněz do 30 dnů",
            ]}
            buttonText="Objednat"
            onBuy={() =>
              handleBuy({
                name: "Předplatné na 2 roky",
                duration: "2 roky",
                price: currentPrices.biyearly,
              })
            }
          />
        </div>
      </div>

      <PurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plan={selectedPlan}
      />
    </section>
  );
};

export default Pricing;
