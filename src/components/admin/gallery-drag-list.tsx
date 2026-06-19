"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface Gallery {
  id: string;
  title: string;
  slug: string;
  status: string;
  _count: { photos: number; access: number };
}

function SortableGallery({ gallery }: { gallery: Gallery }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: gallery.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <GlassCard className="mb-3 flex items-center gap-4 p-4" hover>
        <button
          type="button"
          className="cursor-grab text-muted-foreground hover:text-gold active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <h2 className="font-heading text-lg font-semibold">{gallery.title}</h2>
          <p className="text-sm text-muted-foreground">
            {gallery._count.photos} photos · {gallery._count.access} clients
          </p>
        </div>
        <Badge variant="outline">{gallery.status}</Badge>
      </GlassCard>
    </div>
  );
}

export function GalleryDragList({ galleries: initial }: { galleries: Gallery[] }) {
  const [galleries, setGalleries] = useState(initial);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setGalleries((items) => {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      const reordered = arrayMove(items, oldIndex, newIndex);
      toast.success("Gallery order updated");
      return reordered;
    });
  }

  if (galleries.length === 0) {
    return <p className="text-muted-foreground">No galleries created yet.</p>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={galleries.map((g) => g.id)} strategy={verticalListSortingStrategy}>
          {galleries.map((gallery) => (
            <SortableGallery key={gallery.id} gallery={gallery} />
          ))}
        </SortableContext>
      </DndContext>
    </motion.div>
  );
}
