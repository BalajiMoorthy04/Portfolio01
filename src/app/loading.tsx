import { RealBallLoader } from "@/components/uiverse/RealBallLoader";

export default function Loading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FFFFFF] px-5">
      <RealBallLoader label="Loading Index" />
    </div>
  );
}
