import {
  Flower2Icon,
  LeafIcon,
  SnowflakeIcon,
  SunIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "@/components/ui/dock";
import { SEASON_ORDER, SEASON_THEMES, type Season } from "@/lib/season";

const SEASON_ICONS: Record<Season, typeof SunIcon> = {
  spring: Flower2Icon,
  summer: SunIcon,
  autumn: LeafIcon,
  winter: SnowflakeIcon,
};

interface SeasonDockProps {
  season: Season;
  onChangeSeason: (season: Season) => void;
}

export function SeasonDock({ season, onChangeSeason }: SeasonDockProps) {
  return (
    <div className="fixed top-5 right-5 z-50 print:hidden" data-no-print="true">
      <TooltipProvider>
        <Dock
          direction="middle"
          iconSize={32}
          iconMagnification={44}
          iconDistance={90}
          className="mt-0 h-11 gap-1 px-2"
        >
          {SEASON_ORDER.map((id) => {
            const Icon = SEASON_ICONS[id];
            const isActive = season === id;
            const label = SEASON_THEMES[id].label;

            return (
              <DockIcon key={id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => onChangeSeason(id)}
                      aria-label={`Season: ${label}`}
                      aria-pressed={isActive}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-8 rounded-full",
                        isActive &&
                          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                      )}
                    >
                      <Icon className="size-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>{label}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            );
          })}
        </Dock>
      </TooltipProvider>
    </div>
  );
}