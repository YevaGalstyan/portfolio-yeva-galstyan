import * as React from "react"
import Link from "next/link"
import { Linkedin } from "lucide-react"

import { siteConfig } from "@/lib/siteconfig"
import { Button } from "./button"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

export function LinkedInLink() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button asChild size="sm" variant="ghost" className="h-8 shadow-none">
          <Link href={siteConfig.links.linkedIn} target="_blank" rel="noreferrer">
            <Linkedin />
          </Link>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Link to LinkedIn</p>
      </TooltipContent>
    </Tooltip>
  )
}
