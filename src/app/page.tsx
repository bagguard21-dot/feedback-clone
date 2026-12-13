import FeatureCards from "@/components/feature-cards";
import PricingCards from "@/components/pricing-cards";
import { Button } from "@/components/ui/button";
import { features } from "@/lib/constants";
import { buttonVariants } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FeatureType } from "../type/type";

export default function Home() {
  return (
    <div className=" mx-auto flex max-w-5xl flex-col gap-20 px-4 py-16">
      <section className=" flex items-center flex-col  text-center gap-4">
        <h1 className=" text-lg md:text-xl lg:text-5xl tracking-tight font-bold">
          Stop guessing what to build next.
        </h1>

        <p className=" max-w-xl">
          FeedbackHub gives you a public board where customers suggest features
          and vote on them.
        </p>
        <div className=" flex flex-row gap-2">
          <Link href={"/dashboard"} className={buttonVariants({ size: "lg" })}>
            Create your board
            <ArrowRight className=" size-4" />
          </Link>

          <Link
            href={"/b/acme-roadmap"}
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See a demo
            <ArrowRight className=" size-4" />
          </Link>
        </div>
      </section>

      {/* features */}
      <section className=" grid  grid-cols-3  gap-4">
        {features.map((feature) => (
          <FeatureCards
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            text={feature.text}
          />
        ))}
      </section>

      {/* pricing */}
      <section className=" flex flex-col space-y-4 items-center w-full">
        <h1 className=" text-lg md:text-xl lg:text-5xl tracking-tight font-bold">
          Pricing
        </h1>
        <PricingCards
          action={(planId) => (
            <Link
              href={"/dashboard"}
              className={buttonVariants({
                variant: planId === "pro" ? "default" : "outline",
              })}
            >
              {planId === "pro" ? "Start with Pro" : "Start for free"}
            </Link>
          )}
        />
      </section>
    </div>
  );
}
