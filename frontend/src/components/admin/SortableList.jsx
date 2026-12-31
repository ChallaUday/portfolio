import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove, } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Eye, EyeOff, Pencil, Trash2 } from 'lucide-react';
function SortableRow({ item, renderContent, onEdit, onDelete, onToggleVisibility, }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: item.id,
    });
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.6 : item.isVisible ? 1 : 0.55,
    };
    return (<div ref={setNodeRef} style={style} className="glass rounded-2xl p-4 flex items-center gap-3 hover:border-[rgba(var(--accent-rgb)/0.4)] transition-colors">
      <button type="button" {...attributes} {...listeners} className="p-1.5 text-[var(--text-soft)] hover:text-[var(--text)] cursor-grab active:cursor-grabbing shrink-0" aria-label="Drag to reorder">
        <GripVertical className="w-4 h-4"/>
      </button>

      <div className="flex-1 min-w-0">{renderContent(item)}</div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button type="button" onClick={() => onToggleVisibility(item)} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10" title={item.isVisible ? 'Hide on public site' : 'Show on public site'} aria-label="Toggle visibility">
          {item.isVisible ? <Eye className="w-4 h-4 accent-text"/> : <EyeOff className="w-4 h-4 text-[var(--text-soft)]"/>}
        </button>
        <button type="button" onClick={() => onEdit(item)} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10" title="Edit" aria-label="Edit item">
          <Pencil className="w-4 h-4"/>
        </button>
        <button type="button" onClick={() => onDelete(item)} className="p-2 rounded-xl border border-[var(--border)] text-rose-400 hover:bg-rose-500/10" title="Delete" aria-label="Delete item">
          <Trash2 className="w-4 h-4"/>
        </button>
      </div>
    </div>);
}
export function SortableList({ items, onReorder, renderContent, onEdit, onDelete, onToggleVisibility, }) {
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over || active.id === over.id)
            return;
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        if (oldIndex < 0 || newIndex < 0)
            return;
        onReorder(arrayMove(items, oldIndex, newIndex));
    };
    return (<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {items.map((item) => (<SortableRow key={item.id} item={item} renderContent={renderContent} onEdit={onEdit} onDelete={onDelete} onToggleVisibility={onToggleVisibility}/>))}
        </div>
      </SortableContext>
    </DndContext>);
}
