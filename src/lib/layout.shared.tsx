import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { NokuvaLogo, GithubIcon } from "@/components/icons";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <NokuvaLogo width={90} height={18} />,
      url: "https://nokuva.com",
    },
    links: [
      {
        type: "icon",
        label: "GitHub",
        text: "GitHub",
        url: "https://github.com/nokuva",
        external: true,
        icon: <GithubIcon className="w-5 h-5" />,
      },
    ],
  };
}
