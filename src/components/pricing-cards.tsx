import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { PlanId, PLANS } from "@/lib/plans";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

export default function PricingCards({
  action,
}: {
  action?: (PlanId: "free" | "pro") => React.ReactNode;
}) {
  return (
    <div className="grid w-full max-w-3xl gap-6 px-4 md:grid-cols-2">
      {Object.values(PLANS).map((plan) => (
        <Card
          className={cn(
            "shadow-md border-2 rounded-md",
            plan.name === "Pro" ? " border-gray-900" : "border-gray-400",
          )}
          key={plan.id}
        >
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
          </CardHeader>
          <CardDescription className=" px-4">
            <span className="text-2xl font-bold text-zinc-700">
              {plan.priceLabel}
            </span>
          </CardDescription>
          <CardContent className=" flex flex-col gap-4">
            <ul>
              {plan.features.map((feature) => (
                <li key={feature} className=" flex items-center gap-2">
                  <CheckIcon className=" size-4 text-green-600" />
                  {feature}
                </li>
              ))}
            </ul>
            {action?.(plan.id)}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
