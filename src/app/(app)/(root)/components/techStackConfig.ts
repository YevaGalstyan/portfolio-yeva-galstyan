import { TechStackCategory } from "@/types/techStack";

export const techStackSections = [
    { id: "projectManagement", title: "Project Management" },
    { id: "methodologies", title: "Methodologies" },
    { id: "automationCiCd", title: "Automation & CI/CD" },
    { id: "frontend", title: "Frontend" },
    { id: "tools", title: "Tools" },
] as const;

export type TechStackSectionId = (typeof techStackSections)[number]["id"];
export type TechStackSectionTitle = (typeof techStackSections)[number]["title"];

export const categoryFilterOptions: readonly TechStackSectionTitle[] =
    techStackSections.map(({ title }) => title);

const projectManagementTools = new Set(["Jira", "YouTrack"]);

export function getTechStackSection(
    name: string,
    category_name: TechStackCategory,
): TechStackSectionId {
    if (projectManagementTools.has(name)) return "projectManagement";

    switch (category_name) {
        case TechStackCategory.projectManagement:
            return "projectManagement";
        case TechStackCategory.methodologies:
            return "methodologies";
        case TechStackCategory.automationCiCd:
            return "automationCiCd";
        case TechStackCategory.frontend:
            return "frontend";
        default:
            return "tools";
    }
}
