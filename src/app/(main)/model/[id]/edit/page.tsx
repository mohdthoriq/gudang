"use client"

import { ModelForm } from "@/features/model/model-form";
import { useParams } from "next/navigation";

export default function ModelEditPage() {
  const params = useParams();
  const id = params?.id as string;
  return <ModelForm currentRowId={id} />;
}
