"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioCard, PortfolioFilter } from "@/components/portfolio/portfolio-card";
import { SelectedWorks } from "@/components/portfolio/selected-works";

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  location?: string | null;
  category: { name: string; slug: string };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export function PortfolioGrid({
  items,
  categories,
  showInfinite = false,
}: {
  items: PortfolioItem[];
  categories: Category[];
  showInfinite?: boolean;
}) {
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () =>
      active === "all" ? items : items.filter((i) => i.category.slug === active),
    [active, items]
  );

  return (
    <>
      <PortfolioFilter categories={categories} active={active} onChange={setActive} />

      <AnimatePresence mode="popLayout">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {filtered.map((item, i) => (
            <PortfolioCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {showInfinite && items.length > 0 && <SelectedWorks items={items} />}
    </>
  );
}
