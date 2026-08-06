import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Icon from "../Icon.jsx";

const ORDINALS = ["1st", "2nd", "3rd", "4th"];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function SortableCard({ id, index, text, onMove, count }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`touch-none select-none flex items-center gap-3 rounded-2xl border-2 bg-white px-3 py-3 sm:px-4 shadow-sm ${
        isDragging
          ? "border-primary-400 shadow-xl shadow-primary-200/70 z-10 relative opacity-95"
          : "border-slate-200"
      }`}
    >
      <span
        aria-hidden="true"
        className={`shrink-0 grid place-items-center w-9 h-9 rounded-xl font-display font-bold text-sm ${
          index === 0
            ? "bg-accent-400 text-amber-950"
            : "bg-primary-100 text-primary-700"
        }`}
      >
        {ORDINALS[index]}
      </span>

      <button
        type="button"
        {...attributes}
        {...listeners}
        className="flex-1 inline-flex items-center text-left font-medium text-slate-700 leading-snug cursor-grab active:cursor-grabbing py-1"
        aria-label={`${text} — currently ranked ${ORDINALS[index]}. Drag or use the arrow buttons to reorder.`}
      >
        <Icon name="GripVertical" className="w-4 h-4 mr-2 shrink-0 text-slate-300" />
        <span>{text}</span>
      </button>

      <span className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => onMove(index, -1)}
          disabled={index === 0}
          aria-label={`Move "${text}" up`}
          className="grid place-items-center w-7 h-7 rounded-lg bg-slate-100 text-slate-500 disabled:opacity-30 hover:bg-primary-100 hover:text-primary-700 cursor-pointer disabled:cursor-default"
        >
          <Icon name="ChevronUp" className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onMove(index, 1)}
          disabled={index === count - 1}
          aria-label={`Move "${text}" down`}
          className="grid place-items-center w-7 h-7 rounded-lg bg-slate-100 text-slate-500 disabled:opacity-30 hover:bg-primary-100 hover:text-primary-700 cursor-pointer disabled:cursor-default"
        >
          <Icon name="ChevronDown" className="w-4 h-4" />
        </button>
      </span>
    </li>
  );
}

export default function RankingQuestion({ q, answer, onAnswer }) {
  // Start from a shuffled order so the default carries no bias;
  // restore the saved order if the student navigates back.
  const [order, setOrder] = useState(() => answer ?? shuffle(q.options.map((o) => o.id)));

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const commit = (next) => {
    setOrder(next);
    onAnswer(next);
  };

  const handleDragEnd = ({ active, over }) => {
    if (over && active.id !== over.id) {
      commit(arrayMove(order, order.indexOf(active.id), order.indexOf(over.id)));
    }
  };

  const handleMove = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= order.length) return;
    commit(arrayMove(order, index, target));
  };

  const textOf = (id) => q.options.find((o) => o.id === id)?.text ?? "";

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Drag to reorder · top = most you
      </p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ol className="grid gap-2.5">
            {order.map((id, i) => (
              <SortableCard
                key={id}
                id={id}
                index={i}
                count={order.length}
                text={textOf(id)}
                onMove={handleMove}
              />
            ))}
          </ol>
        </SortableContext>
      </DndContext>

      {!answer && (
        <button
          type="button"
          onClick={() => onAnswer(order)}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary-300 bg-primary-50/50 px-4 py-3 font-semibold text-primary-700 hover:bg-primary-100 transition-colors cursor-pointer"
        >
          <Icon name="Check" className="w-4 h-4" />
          This order is already me
        </button>
      )}
    </div>
  );
}
