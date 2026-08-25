import { villasData } from "@/lib/data";
import { notFound } from "next/navigation";
import { VillaDetailClient } from "@/components/villa/VillaDetailClient";

export default async function VillaDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const villa = villasData.find(v => v.id === resolvedParams.id);

  if (!villa) {
    notFound();
  }

  return <VillaDetailClient villa={villa} />;
}
