"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";

/**
 * 마우스/트랙패드 드래그로 가로 스크롤 되게 해주는 훅
 * (터치는 브라우저 기본 동작으로 이미 스크롤 됨)
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const state = useRef({ dragging: false, startX: 0, scrollLeft: 0, moved: false });

  function onPointerDown(e: PointerEvent<T>) {
    if (e.pointerType === "touch") return; // 터치는 네이티브 스크롤에 맡김
    const el = ref.current;
    if (!el) return;

    state.current.dragging = true;
    state.current.moved = false;
    state.current.startX = e.clientX;
    state.current.scrollLeft = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<T>) {
    const el = ref.current;
    if (!el || !state.current.dragging) return;

    const dx = e.clientX - state.current.startX;
    if (Math.abs(dx) > 3) state.current.moved = true;

    el.scrollLeft = state.current.scrollLeft - dx;
  }

  function onPointerUp(e: PointerEvent<T>) {
    const el = ref.current;
    state.current.dragging = false;
    if (el) el.releasePointerCapture(e.pointerId);
  }

  // 드래그로 살짝 움직인 걸 클릭으로 오인하지 않도록
  function onClickCapture(e: React.MouseEvent<T>) {
    if (state.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return { ref, onPointerDown, onPointerMove, onPointerUp, onClickCapture };
}