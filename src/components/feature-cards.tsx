import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { FeatureType } from "@/type/type";
import { cardVariants } from "@/lib/utils";

export default function FeatureCards({ icon: Icon, title, text }: FeatureType) {
  return (
    <Card className={cardVariants()}>
      <CardHeader className=" space-y-2">
        <Icon className="size-6 text-gray-600" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{text}</CardContent>
    </Card>
  );
}
