import { RootProvider } from "fumadocs-ui/provider/next";
import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";

const DocsRootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex- flex-col min-h-screen">
      <RootProvider>
        <DocsLayout
          tree={source.getPageTree()}
          sidebar={{
            enabled: true,
            className: "pl-0",
          }}
          {...baseOptions()}
        >
          {children}
        </DocsLayout>
      </RootProvider>
    </div>
  );
};

export default DocsRootLayout;
