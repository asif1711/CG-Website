import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import postcss, { type ChildNode, type Container, type Rule } from 'postcss';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const GALLERY_SCOPE = '#cg-gallery-root.cg-gallery-app';
const CSS_VAR_PREFIX = '--cg-gal-';
const LAYER_ORDER = ['properties', 'theme', 'base', 'components', 'utilities'] as const;

function namespaceCssVarName(name: string): string {
  const trimmed = name.trim();
  if (trimmed.startsWith('--cg-gal-') || trimmed.startsWith('--cg-gallery-')) {
    return trimmed;
  }
  if (trimmed.startsWith('--')) {
    return `${CSS_VAR_PREFIX}${trimmed.slice(2)}`;
  }
  return trimmed;
}

function namespaceCssVarReferences(value: string): string {
  return value.replace(
    /(^|[\s,(])--(?!cg-gal-|cg-gallery-)([a-zA-Z0-9_-]+)/g,
    `$1${CSS_VAR_PREFIX}$2`,
  );
}

function isInsideKeyframes(node: ChildNode): boolean {
  let current = node.parent;
  while (current) {
    if (
      current.type === 'atrule' &&
      /^(?:-[a-z]+-)?keyframes$/i.test(current.name)
    ) {
      return true;
    }
    current = current.parent;
  }
  return false;
}

function scopeSingleSelector(rawSelector: string): string[] {
  const sel = rawSelector.trim();
  if (!sel) return [];

  if (sel === ':root' || sel === ':host') {
    return [GALLERY_SCOPE];
  }
  if (sel === '*') {
    return [GALLERY_SCOPE, `${GALLERY_SCOPE} *`];
  }
  if (sel === ':before' || sel === '::before') {
    return [`${GALLERY_SCOPE}::before`, `${GALLERY_SCOPE} *::before`];
  }
  if (sel === ':after' || sel === '::after') {
    return [`${GALLERY_SCOPE}::after`, `${GALLERY_SCOPE} *::after`];
  }
  if (sel === '::backdrop') {
    return [`${GALLERY_SCOPE}::backdrop`, `${GALLERY_SCOPE} *::backdrop`];
  }
  if (
    sel.startsWith('#cg-gallery-root') ||
    sel.startsWith('.cg-gallery-app')
  ) {
    return [sel];
  }

  // Ensure group-hover selectors only match .group elements inside the gallery scope
  const scopedInner = sel.replace(
    /:where\(\.group\)/g,
    `:where(${GALLERY_SCOPE} .group)`,
  );

  return [`${GALLERY_SCOPE} ${scopedInner}`];
}

function transformRule(rule: Rule): void {
  if (isInsideKeyframes(rule)) return;

  const nextSelectors: string[] = [];
  const seen = new Set<string>();

  for (const selector of rule.selectors) {
    for (const scoped of scopeSingleSelector(selector)) {
      if (!seen.has(scoped)) {
        seen.add(scoped);
        nextSelectors.push(scoped);
      }
    }
  }

  if (nextSelectors.length > 0) {
    rule.selectors = nextSelectors;
  }
}

function isolateGalleryCss(rawCss: string): string {
  const sourceRoot = postcss.parse(rawCss);

  // Unwrap @layer blocks into exact Tailwind cascade order (properties -> theme -> base -> components -> utilities)
  // so unlayered WordPress/Elementor CSS cannot override gallery utilities via CSS Cascade Layers.
  const buckets: Record<string, ChildNode[]> = {
    atImport: [],
    properties: [],
    theme: [],
    base: [],
    components: [],
    utilities: [],
    unlayered: [],
    atProperty: [],
  };

  sourceRoot.each((node) => {
    if (node.type === 'comment') {
      return;
    }

    if (node.type === 'atrule' && node.name === 'import') {
      buckets.atImport.push(node.clone());
      return;
    }

    if (node.type === 'atrule' && node.name === 'layer') {
      // Drop statement-only `@layer properties, theme, base, ...;` declarations
      if (!node.nodes || node.nodes.length === 0) {
        return;
      }
      const layerName = node.params.trim();
      const targetBucket =
        layerName in buckets ? buckets[layerName] : buckets.unlayered;
      node.each((child) => {
        targetBucket.push(child.clone());
      });
      return;
    }

    if (node.type === 'atrule' && node.name === 'property') {
      buckets.atProperty.push(node.clone());
      return;
    }

    buckets.unlayered.push(node.clone());
  });

  const outputRoot = postcss.root();
  const appendNodes = (nodes: ChildNode[]) => {
    for (const n of nodes) {
      outputRoot.append(n);
    }
  };

  // @import rules (e.g., Google Fonts) MUST come first per CSS spec
  appendNodes(buckets.atImport);
  for (const layerName of LAYER_ORDER) {
    appendNodes(buckets[layerName]);
  }
  appendNodes(buckets.unlayered);
  appendNodes(buckets.atProperty);

  // Scope every selector and namespace every CSS custom property
  const walkContainer = (container: Container) => {
    container.walkAtRules('property', (atRule) => {
      atRule.params = namespaceCssVarName(atRule.params);
    });

    container.walkDecls((decl) => {
      if (decl.prop.startsWith('--')) {
        decl.prop = namespaceCssVarName(decl.prop);
      }
      if (decl.value.includes('--')) {
        decl.value = namespaceCssVarReferences(decl.value);
      }
    });

    container.walkRules((rule) => {
      transformRule(rule);
    });
  };

  walkContainer(outputRoot);

  return outputRoot.toString();
}

function cgGalleryCssIsolationPlugin(): Plugin {
  return {
    name: 'cg-gallery-css-isolation',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (asset.type === 'asset' && fileName.endsWith('.css')) {
          const cssSource =
            typeof asset.source === 'string'
              ? asset.source
              : Buffer.from(asset.source).toString('utf8');
          asset.source = isolateGalleryCss(cssSource);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cgGalleryCssIsolationPlugin(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  esbuild: {
    drop: ['console', 'debugger'],
    legalComments: 'none',
  },
  build: {
    outDir: 'dist-gallery',
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: false,
    assetsInlineLimit: 256 * 1024,
    lib: {
      entry: resolve(__dirname, 'src/gallery-main.tsx'),
      name: 'CgGalleryApp',
      fileName: () => 'cg-gallery.js',
      formats: ['iife'],
    },
    rollupOptions: {
      output: {
        exports: 'named',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'cg-gallery.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
