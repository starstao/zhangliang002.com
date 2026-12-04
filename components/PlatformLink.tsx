import type { PlatformDestination } from "@/data/site";

type Props = {
  destination: PlatformDestination;
  accessibleLabel?: string;
  className?: string;
};

export function PlatformLink({ destination, accessibleLabel, className }: Props) {
  return (
    <a
      className={className ? "platform-link " + className : "platform-link"}
      href={destination.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleLabel ?? destination.label}
    >
      <span className={"platform-icon platform-icon--" + destination.platform} aria-hidden="true" />
      <span className="platform-label">{destination.label}</span>
    </a>
  );
}
