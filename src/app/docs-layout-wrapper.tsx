"use client";

import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { useMemo, useState, useEffect, useCallback } from "react";

const products = [
  { key: "platform", label: "Platform", path: "/platform" },
  { key: "editor", label: "Editor", path: "/editor" },
  {
    key: "version-control",
    label: "Version Control",
    path: "/version-control",
  },
  { key: "guides", label: "Guides", path: "/guides" },
];

const versions = [
  { key: "v1.0", label: "v1.0 (Latest)", path: "/" },
  { key: "v0.9", label: "v0.9", path: "/v0.9" },
  { key: "v0.8", label: "v0.8", path: "/v0.8" },
];

function ProductSelector({
  currentProduct,
  onProductChange,
}: {
  currentProduct: string;
  onProductChange: (productKey: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="text-xs tracking-tight text-muted-foreground px-0.5">
        Product
      </span>
      <select
        value={currentProduct}
        onChange={(e) => onProductChange(e.target.value)}
        aria-label="Select product documentation"
        className="w-full h-9 text-sm tracking-tight rounded-[4px] border border-border bg-background text-foreground px-2.5 outline-none cursor-pointer appearance-none hover:border-foreground focus:border-foreground focus:ring-1 focus:ring-foreground/20 transition-colors"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
          paddingRight: "28px",
        }}
      >
        {products.map((product) => (
          <option key={product.key} value={product.key}>
            {product.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function VersionSelector() {
  const router = useRouter();
  const currentVersion = versions[0];

  return (
    <div className="space-y-1.5">
      <span className="text-xs tracking-tight text-muted-foreground px-0.5">
        Version
      </span>
      <select
        value={currentVersion.key}
        onChange={(e) => {
          const version = versions.find((v) => v.key === e.target.value);
          if (version) {
            router.push(version.path);
          }
        }}
        aria-label="Select documentation version"
        className="w-full h-9 text-sm tracking-tight rounded-[4px] border border-border bg-background text-foreground px-2.5 outline-none cursor-pointer appearance-none hover:border-foreground focus:border-foreground focus:ring-1 focus:ring-foreground/20 transition-colors"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
          paddingRight: "28px",
        }}
      >
        {versions.map((version) => (
          <option key={version.key} value={version.key}>
            {version.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function detectProductFromPathname(pathname: string): string {
  if (pathname === "/") return products[0].key;
  const product = products.find((p) => pathname.startsWith(p.path));
  return product ? product.key : products[0].key;
}

function filterTreeForProduct(productKey: string) {
  const product = products.find((p) => p.key === productKey);
  if (!product) {
    return source.pageTree;
  }

  const tree = source.pageTree;

  const productNode = tree.children.find((node) => {
    if (node.type !== "folder") return false;
    if (node.name === product.label) return true;
    if (String(node.name).toLowerCase() === product.key) return true;
    if (
      "index" in node &&
      node.index &&
      typeof node.index === "object" &&
      "url" in node.index
    ) {
      return (node.index as { url: string }).url === product.path;
    }
    return false;
  });

  if (!productNode || productNode.type !== "folder") {
    return tree;
  }

  return {
    ...tree,
    children: productNode.children,
  };
}

export function DocsLayoutWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [selectedProduct, setSelectedProduct] = useState(() =>
    detectProductFromPathname(pathname),
  );

  useEffect(() => {
    setSelectedProduct(detectProductFromPathname(pathname));
  }, [pathname]);

  const handleProductChange = useCallback(
    (productKey: string) => {
      setSelectedProduct(productKey);
      const product = products.find((p) => p.key === productKey);
      if (product) {
        router.push(product.path);
      }
    },
    [router],
  );

  const filteredTree = useMemo(
    () => filterTreeForProduct(selectedProduct),
    [selectedProduct],
  );

  return (
    <DocsLayout
      tree={filteredTree}
      {...baseOptions()}
      githubUrl="https://github.com/nokuva/nokuva"
      sidebar={{
        defaultOpenLevel: 1,
        collapsible: true,
        banner: (
          <div className="space-y-3">
            <ProductSelector
              currentProduct={selectedProduct}
              onProductChange={handleProductChange}
            />
            <div className="border-t border-border" />
            <VersionSelector />
          </div>
        ),
        tabs: false,
      }}
    >
      {children}
    </DocsLayout>
  );
}
