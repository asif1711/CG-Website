import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GalleryPage from './components/Gallery/GalleryPage';
import './components/Gallery/gallery.css';

// Prevent WordPress plugins / Google Translate DOM text-node mutations from crashing React
if (typeof Node !== 'undefined' && Node.prototype) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(newNode: T, referenceNode: Node | null): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };

  const originalReplaceChild = Node.prototype.replaceChild;
  Node.prototype.replaceChild = function <T extends Node>(newChild: Node, oldChild: T): T {
    if (oldChild.parentNode !== this) {
      return oldChild;
    }
    return originalReplaceChild.call(this, newChild, oldChild) as T;
  };
}

export function initCgGallery(): boolean {
  const targetSelectors = [
    '#cg-gallery-page',
    '#cg-gallery-root',
    '#gallery-root',
    '#root',
  ];

  let mountElement: HTMLElement | null = null;
  for (const selector of targetSelectors) {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (el) {
      mountElement = el;
      break;
    }
  }

  if (!mountElement) {
    return false;
  }

  if (mountElement.dataset.cgGalleryInitialized === 'true') {
    return true;
  }

  mountElement.dataset.cgGalleryInitialized = 'true';

  const hasExternalRootId = mountElement.id === 'cg-gallery-root';
  if (hasExternalRootId) {
    mountElement.classList.add('cg-gallery-app');
  }

  createRoot(mountElement).render(
    <StrictMode>
      <GalleryPage hasExternalRootId={hasExternalRootId} />
    </StrictMode>,
  );

  return true;
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).initCgGallery = initCgGallery;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCgGallery);
} else {
  initCgGallery();
}

export default initCgGallery;
