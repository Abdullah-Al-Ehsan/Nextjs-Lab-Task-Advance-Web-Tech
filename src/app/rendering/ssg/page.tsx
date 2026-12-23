import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";

export const dynamic = "force-static"; 

export default function SsgPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">SSG</h1>
      <RenderInfo label="Built at" />
      <ProductNames />
    </div>
  );
}