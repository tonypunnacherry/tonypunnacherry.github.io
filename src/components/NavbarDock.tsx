import { BriefcaseIcon, CompassIcon, FolderGit2Icon, HomeIcon, MailIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "@/components/ui/dock";

export type TabId = "overview" | "projects" | "experience" | "adventures";

const DATA = {
  navbar: [
    { id: "overview" as TabId, icon: HomeIcon, label: "About Me" },
    { id: "projects" as TabId, icon: FolderGit2Icon, label: "Coding Projects" },
    { id: "experience" as TabId, icon: BriefcaseIcon, label: "Professional Experience" },
    { id: "adventures" as TabId, icon: CompassIcon, label: "Adventures" },
  ],
  contact: {
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/tonypunnacherry", icon: FaGithub },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/tony-punnacherry/", icon: FaLinkedin },
      email: { name: "Send Email", url: "mailto:punnacherry.tony@gmail.com", icon: MailIcon },
    },
  },
};

interface NavbarDockProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export function NavbarDock({ activeTab, onSelectTab }: NavbarDockProps) {
  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6 sm:px-4 print:hidden" data-no-print="true">
      <TooltipProvider>
        <Dock
          direction="middle"
          iconSize={36}
          iconMagnification={48}
          iconDistance={100}
          className="h-12 max-w-full gap-0.5 px-2 sm:h-14 sm:gap-1 sm:px-3"
        >
          {DATA.navbar.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <DockIcon key={item.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => onSelectTab(item.id)}
                      aria-label={item.label}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-9 rounded-full sm:size-12",
                        isActive &&
                        "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                      )}
                    >
                      <item.icon className="size-3.5 sm:size-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            );
          })}

          <Separator orientation="vertical" className="mx-0.5 h-7 sm:mx-1 sm:h-full" />

          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-9 rounded-full sm:size-12"
                    )}
                  >
                    <social.icon className="size-3.5 sm:size-4" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{social.name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  );
}