import DrainTracker from "./DrainTracker";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-[#f5f2eb] font-sans">
      <main className="flex flex-1 w-5/6 mx-auto flex-col items-center justify-center text-center">
        <DrainTracker />

        <div>
        </div>
      </main>
    </div>
  );
}