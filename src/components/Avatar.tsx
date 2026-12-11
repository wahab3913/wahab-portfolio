import { profile } from "@/data/profile";

export default function Avatar({ size = 96, spin = true }: { size?: number; spin?: boolean }) {
  return (
    <div className="relative shrink-0 rounded-full" style={{ width: size, height: size }}>
      <div className={`ring-gradient absolute inset-0 rounded-full ${spin ? "spin-slow" : ""}`} />
      <div className="absolute inset-[3px] overflow-hidden rounded-full border-2 border-[var(--surface)] bg-[var(--surface-2)]">
        {profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
        ) : (
          <div
            className="grid h-full w-full place-items-center bg-gradient-to-br from-indigo-500 to-fuchsia-500 font-semibold text-white"
            style={{ fontSize: size * 0.34 }}
            aria-label={profile.name}
          >
            WN
          </div>
        )}
      </div>
    </div>
  );
}
