export default function RenderInfo({ label }: { label: string }) {
  return (
    <p className="rounded-lg bg-zinc-200 p-3 text-sm dark:bg-zinc-800">
      {label}: {new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka" })}
    </p>
  );
}
