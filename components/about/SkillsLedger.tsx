"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { groupSkillsByCategory, type SkillItem } from "@/lib/data/about";
import { StatePanel } from "@/components/ui/StatePanel";

interface SkillsLedgerProps {
  skills: readonly SkillItem[];
}

export function SkillsLedger({ skills }: SkillsLedgerProps) {
  const categories = useMemo(
    () => Array.from(new Set(skills.map((s) => s.category))),
    [skills]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  const grouped = useMemo(() => groupSkillsByCategory(filtered), [filtered]);

  if (skills.length === 0) {
    return (
      <StatePanel
        kind="empty"
        title="No skills listed yet"
        description="Verified skills, categories, and optional labels added through the admin dashboard will appear here — without arbitrary proficiency percentages."
      />
    );
  }

  return (
    <div className="space-y-8">
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
              selectedCategory === "All"
                ? "bg-ink font-medium text-plate"
                : "bg-plate text-ink-secondary hairline-border hover:bg-raised hover:text-ink"
            }`}
          >
            <span>All</span>
            <span className="font-mono text-[12px] tabular opacity-75">
              {skills.length}
            </span>
          </button>

          {categories.map((cat) => {
            const count = skills.filter((s) => s.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
                  active
                    ? "bg-ink font-medium text-plate"
                    : "bg-plate text-ink-secondary hairline-border hover:bg-raised hover:text-ink"
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[12px] tabular opacity-75">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-8">
        {grouped.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-4 hairline-t pt-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[12px] text-ink-muted">
                {group.category}
              </h3>
            </div>

            <div className="divide-y divide-[var(--hairline)] hairline-b lg:col-span-8">
              {group.items.map((skill) => (
                <div
                  key={skill.id}
                  className="flex flex-wrap items-baseline justify-between gap-3 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Cpu
                      size={16}
                      strokeWidth={1.5}
                      className="shrink-0 text-ink-muted"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-medium text-ink">
                      {skill.name}
                    </span>
                    {skill.description && (
                      <span className="text-[14px] text-ink-secondary">
                        — {skill.description}
                      </span>
                    )}
                  </div>

                  {skill.proficiencyLabel && (
                    <span className="rounded-[4px] bg-raised px-2 py-0.5 font-mono text-[12px] text-ink-secondary">
                      {skill.proficiencyLabel}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
