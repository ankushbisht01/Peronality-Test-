import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import Icon from "../Icon.jsx";

/**
 * Jigsaw-puzzle drop: 4 puzzle-shaped pieces, 4 labelled slots.
 * Every piece fits every slot — the chosen combination is the answer.
 * Supports pointer drag AND tap-to-place (tap a piece, then tap a slot),
 * which doubles as the keyboard-accessible path.
 */

function PieceCard({ piece, selected, onTap, inSlot = false, overlay = false }) {
  // Movement is rendered by the DragOverlay; the source card just dims in place.
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: piece.id,
    disabled: overlay,
  });

  return (
    <button
      ref={overlay ? undefined : setNodeRef}
      type="button"
      onClick={onTap}
      {...(overlay ? {} : attributes)}
      {...(overlay ? {} : listeners)}
      aria-pressed={selected}
      aria-label={`Puzzle piece: ${piece.label}${selected ? " (selected — now tap a slot)" : ""}`}
      className={`puzzle-piece touch-none select-none w-full rounded-xl border-2 px-3 py-2.5 text-left text-sm font-medium leading-snug transition-shadow cursor-grab active:cursor-grabbing ${
        isDragging && !overlay
          ? "opacity-40"
          : selected
            ? "border-accent-500 bg-accent-300/40 text-amber-950 shadow-lg shadow-accent-400/40"
            : inSlot
              ? "border-primary-400 bg-primary-100 text-primary-900 shadow-sm"
              : "border-primary-300 bg-white text-slate-700 shadow-md hover:shadow-lg hover:border-primary-400"
      }`}
    >
      <span className="inline-flex items-start gap-2">
        <Icon name={piece.icon} className="w-4 h-4 mt-0.5 shrink-0 text-primary-500" />
        <span>
          {piece.label}
          {inSlot && (
            <Icon name="X" className="inline w-3.5 h-3.5 ml-1.5 -mt-0.5 text-primary-400" />
          )}
        </span>
      </span>
    </button>
  );
}

function Slot({ slot, piece, onTapSlot, onTapPiece, selectedPieceId, highlight }) {
  const { setNodeRef, isOver } = useDroppable({ id: slot.id });

  return (
    <div
      ref={setNodeRef}
      className={`relative rounded-2xl border-2 p-2 pt-3 min-h-24 flex flex-col transition-colors ${
        isOver
          ? "border-primary-500 bg-primary-100/70"
          : piece
            ? "border-primary-200 bg-primary-50/60"
            : highlight
              ? "border-accent-400 border-dashed bg-accent-300/10"
              : "border-dashed border-primary-200 bg-white/60"
      } ${piece ? "" : "puzzle-slot-dimple"}`}
    >
      <span className="flex items-center justify-center gap-1.5 text-center text-xs sm:text-sm font-bold text-slate-600 mb-2 px-1">
        <Icon name={slot.icon} className="w-4 h-4 shrink-0 text-primary-400" />
        {slot.label}
      </span>
      {piece ? (
        <PieceCard
          piece={piece}
          inSlot
          selected={selectedPieceId === piece.id}
          onTap={() => onTapPiece(piece.id)}
        />
      ) : (
        <button
          type="button"
          onClick={() => onTapSlot(slot.id)}
          aria-label={`Empty slot: ${slot.label}. ${
            selectedPieceId ? "Tap to place the selected piece here." : "Select a piece first, then tap here."
          }`}
          className="flex-1 min-h-10 rounded-xl text-xs text-slate-300 hover:bg-primary-50 transition-colors cursor-pointer"
        >
          drop here
        </button>
      )}
    </div>
  );
}

function TrayZone({ pieces, selected, onTapPiece }) {
  const { setNodeRef, isOver } = useDroppable({ id: "tray" });
  return (
    <div
      ref={setNodeRef}
      className={`mt-4 rounded-2xl border-2 p-3 transition-colors ${
        isOver ? "border-primary-400 bg-primary-50" : "border-slate-200 bg-slate-50/80"
      }`}
    >
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">
        {pieces.length ? (
          "Your pieces"
        ) : (
          <>
            <Icon name="CircleCheck" className="w-4 h-4 text-emerald-500" />
            All pieces placed!
          </>
        )}
      </span>
      <div className="grid gap-2 sm:grid-cols-2">
        {pieces.map((p) => (
          <PieceCard
            key={p.id}
            piece={p}
            selected={selected === p.id}
            onTap={() => onTapPiece(p.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default function JigsawQuestion({ q, answer, onAnswer }) {
  const [placed, setPlaced] = useState(() => answer ?? {}); // { slotId: pieceId }
  const [selected, setSelected] = useState(null); // pieceId chosen via tap
  const [dragging, setDragging] = useState(null); // pieceId being dragged

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const pieceById = (id) => q.pieces.find((p) => p.id === id);
  const slotOf = (pieceId) =>
    Object.keys(placed).find((slotId) => placed[slotId] === pieceId);
  const trayPieces = q.pieces.filter((p) => !slotOf(p.id));

  const commit = (next) => {
    setPlaced(next);
    onAnswer(Object.keys(next).length === q.slots.length ? next : null);
  };

  /** Place a piece into a slot; swap with any occupant. */
  const place = (pieceId, slotId) => {
    const next = { ...placed };
    const from = slotOf(pieceId);
    const occupant = next[slotId];
    if (from) delete next[from];
    next[slotId] = pieceId;
    if (occupant && occupant !== pieceId) {
      if (from) next[from] = occupant; // swap
      // otherwise occupant returns to the tray
    }
    commit(next);
    setSelected(null);
  };

  const removeFromSlot = (pieceId) => {
    const from = slotOf(pieceId);
    if (!from) return;
    const next = { ...placed };
    delete next[from];
    commit(next);
  };

  const handleTapPiece = (pieceId) => {
    if (slotOf(pieceId)) {
      // Tapping a placed piece returns it to the tray.
      removeFromSlot(pieceId);
      setSelected(null);
    } else {
      setSelected((cur) => (cur === pieceId ? null : pieceId));
    }
  };

  const handleTapSlot = (slotId) => {
    if (selected) place(selected, slotId);
  };

  const handleDragEnd = ({ active, over }) => {
    setDragging(null);
    if (!over) return;
    if (over.id === "tray") {
      removeFromSlot(active.id);
    } else {
      place(active.id, over.id);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => {
        setDragging(active.id);
        setSelected(null);
      }}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setDragging(null)}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Drag each piece into a slot — or tap a piece, then tap its slot
      </p>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {q.slots.map((slot) => (
          <Slot
            key={slot.id}
            slot={slot}
            piece={placed[slot.id] ? pieceById(placed[slot.id]) : null}
            onTapSlot={handleTapSlot}
            onTapPiece={handleTapPiece}
            selectedPieceId={selected}
            highlight={!!selected}
          />
        ))}
      </div>

      <TrayZone pieces={trayPieces} selected={selected} onTapPiece={handleTapPiece} />

      <DragOverlay dropAnimation={{ duration: 180 }}>
        {dragging ? <PieceCard piece={pieceById(dragging)} overlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
