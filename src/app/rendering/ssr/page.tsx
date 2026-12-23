import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";

export const dynamic = "force-dynamic"; 

export default function SsrPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">SSR</h1>
      <RenderInfo label="Server rendered at" />
      <ProductNames />
    </div>
  );
}