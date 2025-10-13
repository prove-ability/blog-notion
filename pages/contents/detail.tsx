import "react-notion-x/src/styles.css";
import "prismjs/themes/prism-tomorrow.css";
import "katex/dist/katex.min.css";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Layout from "@/components/layout";
import { useRouter } from "next/router";
import { NotionRenderer } from "react-notion-x";
import { Code } from "react-notion-x/build/third-party/code";
import { Collection } from "react-notion-x/build/third-party/collection";
import { Equation } from "react-notion-x/build/third-party/equation";
const Modal = dynamic(
  () => import("react-notion-x/build/third-party/modal").then((m) => m.Modal),
  { ssr: false }
);
import { ExtendedRecordMap } from "notion-types";
import { useTheme } from "next-themes";

export default function ContentDetail() {
  const router = useRouter();
  const { theme } = useTheme();
  const [recordMap, setRecordMap] = useState<ExtendedRecordMap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPage = async () => {
      const pageId = router.query.url?.toString().split("/")[3];
      if (!pageId) return;

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/notion-page?pageId=${pageId}`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch page");
        }
        
        const data = await response.json();
        setRecordMap(data);
      } catch (err) {
        console.error("Failed to fetch Notion page:", err);
        setError("페이지를 불러오는데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    loadPage();
  }, [router.query.url]);

  return (
    <Layout>
      {isLoading && <div className="p-8 text-center">로딩 중...</div>}
      {error && <div className="p-8 text-center text-red-500">{error}</div>}
      {recordMap && (
        <div className="notion-frame notion-container">
          <NotionRenderer 
            recordMap={recordMap} 
            fullPage 
            darkMode={theme === "dark"}
            components={{
              Code,
              Collection,
              Equation,
              Modal,
            }}
          />
        </div>
      )}
    </Layout>
  );
}
