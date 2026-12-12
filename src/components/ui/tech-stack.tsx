"use client";

import React from "react";
import Image from "next/image";
import { TechStack, TechStackEnum } from "@/types/techStack";
import { useTechStackStore } from "@/lib/zustand/useTechStack";

type TechStackItem =
  | TechStackEnum
  | TechStack;

interface TechStackBadgesProps {
  techStack: TechStackItem[];
  addSeparators?: boolean;
  iconWrapperClassName?: string;
  iconItemClassName?: string;
  showNames?: boolean;
}

export const TechStackBadges: React.FC<TechStackBadgesProps> = ({
  techStack,
  addSeparators = true,
  iconWrapperClassName = "gap-1",
  iconItemClassName = "",
  showNames = false,
}) => {
  const techStackData = useTechStackStore((state) => state.techStack);
  const iconUrlsByName = new Map(
    techStackData.flatMap(({ name, icon_url }) => icon_url ? [[name, icon_url] as const] : []),
  );
  const visibleTechStack = techStack.flatMap((item) => {
    const name = typeof item === "string" ? item : item.name;
    const iconUrl = typeof item === "string" ? iconUrlsByName.get(item) : item.icon_url;

    return iconUrl
      ? [{
          name,
          iconUrl,
          width: typeof item === "string" ? undefined : item.width,
          height: typeof item === "string" ? undefined : item.height,
        }]
      : [];
  });

  return (
    <div className={`flex items-center  ${iconWrapperClassName}`}>
      {visibleTechStack.map(({ name, iconUrl, width, height }, index) => {
        return (
          <div
            className={`flex ${showNames ? "flex-col items-center gap-3" : "gap-1"} ${iconItemClassName}`}
            key={name}
          >
            <Image
              src={iconUrl}
              alt={`${name} icon`}
              width={width ?? 24}
              height={height ?? 24}
              unoptimized
            />

            {showNames && (
              <span className="max-w-full truncate text-center text-xs font-medium leading-tight text-muted-foreground" title={name}>
                {name}
              </span>
            )}

            {index < visibleTechStack.length - 1 && addSeparators && <span className="mx-1">|</span>}
          </div>
        );
      })}
    </div>
  );
};
