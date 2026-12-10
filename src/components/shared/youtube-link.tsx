import { youtube } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Pending } from "@/components/shared/pending";
import { SocialIcon } from "@/components/shared/social-icons";

/**
 * "Watch on YouTube" (content guide §8.4). Until the official channel URL is
 * supplied (youtube.url in site.ts) this renders a visible placeholder line
 * instead of a button that leads nowhere.
 */
export function YouTubeLink({
  label = youtube.label,
  variant = "gold",
  className,
}: {
  label?: string;
  variant?: "gold" | "light" | "outline" | "primary";
  className?: string;
}) {
  if (!youtube.url) {
    return <Pending value="[Official YouTube channel link to be supplied]" className={className} />;
  }
  return (
    <Button asChild variant={variant} size="lg" className={className}>
      <a href={youtube.url} target="_blank" rel="noopener noreferrer">
        <SocialIcon platform="youtube" className="size-5" />
        {label}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Button>
  );
}
