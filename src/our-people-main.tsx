import { useState, useEffect, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'motion/react';
import OurPeoplePage from './OurPeoplePage';
import TeamDetailPage from './TeamDetailPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { resolveTeamFromLocation, navigateToOurPeopleIndex } from './components/Teams/teamRouting';
import './index.css';

// Monkey-patch DOM Node methods to prevent Google Translate (and WordPress / browser extensions)
// from crashing the React application when they mutate or replace text nodes behind React's back.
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

function getLocationSnapshot() {
  return {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  };
}

function OurPeopleApp() {
  const [locationState, setLocationState] = useState(getLocationSnapshot);

  useEffect(() => {
    const handleLocationChange = () => {
      setLocationState(getLocationSnapshot());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const activeTeam = resolveTeamFromLocation(
    locationState.pathname,
    locationState.search,
    locationState.hash
  );

  return (
    <div className="font-sans">
      <Navbar forceSolid={true} />
      <main>
        <AnimatePresence mode="wait">
          {activeTeam ? (
            <motion.div
              key={`team-detail-${activeTeam.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <TeamDetailPage
                slug={activeTeam.slug}
                onNavigateBack={navigateToOurPeopleIndex}
              />
            </motion.div>
          ) : (
            <motion.div
              key="our-people"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <OurPeoplePage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function mountOurPeopleApp() {
  const mountElement =
    document.getElementById('root') ||
    document.getElementById('our-people-root') ||
    document.getElementById('cg-our-people-root');

  if (!mountElement) {
    console.warn('[OurPeoplePage] Element with id="root" not found in the DOM.');
    return;
  }

  if (mountElement.dataset.cgOurPeopleInitialized === 'true') {
    return;
  }
  mountElement.dataset.cgOurPeopleInitialized = 'true';

  createRoot(mountElement).render(
    <StrictMode>
      <OurPeopleApp />
    </StrictMode>,
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountOurPeopleApp);
} else {
  mountOurPeopleApp();
}
