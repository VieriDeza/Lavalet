import { createIcons, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MapPin, Menu, Search, Trash2, X } from 'lucide';

// Solo se importan los iconos usados (tree-shaking).
export function renderIcons(root = document) {
  createIcons({
    icons: { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MapPin, Menu, Search, Trash2, X },
    attrs: { 'aria-hidden': 'true', focusable: 'false' },
    root,
  });
}
