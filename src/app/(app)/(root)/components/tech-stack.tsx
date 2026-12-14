"use client";

import { Filter } from "@/components/ui/filter";
import { TechStackBadges } from "@/components/ui/tech-stack";
import { useTechStackStore } from "@/lib/zustand/useTechStack";
import { useState } from "react";
import {
    categoryFilterOptions,
    getTechStackSection,
    techStackSections,
    type TechStackSectionTitle,
} from "./techStackConfig";
import { Skeleton } from "@/components/ui/skeleton";

export default function TechStack() {
    const { techStack, loading } = useTechStackStore();
    const [selectedCategory, setSelectedCategory] = useState<TechStackSectionTitle | null>(
        techStackSections[0].title,
    );
    const skeletonArray = Array.from({ length: 12 });

    const selectedSection = techStackSections.find((section) => section.title === selectedCategory);
    const filteredTechStack = (techStack ?? [])
        .filter((tech) =>
            !selectedSection || getTechStackSection(tech.name, tech.category_name) === selectedSection.id
        )
        .sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <p className="text-primary leading-tighter max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    My Tech Stack
                </p>
                <Filter
                    items={categoryFilterOptions}
                    selected={selectedCategory}
                    onChange={setSelectedCategory}
                    showAll={false}
                />
            </div>

            <div className="container-wrapper section-soft pb-6">
                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3">
                        {skeletonArray.map((_, i) => (
                            <Skeleton key={i} className="w-full h-24 rounded-lg" />
                        ))}
                    </div>
                ) : (
                    <TechStackBadges
                        iconItemClassName="w-full h-24 bg-accent rounded-lg justify-center"
                        iconWrapperClassName="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 items-center gap-3"
                        techStack={filteredTechStack}
                        addSeparators={false}
                        showNames
                    />
                )}
            </div>
        </div>
    );
}
