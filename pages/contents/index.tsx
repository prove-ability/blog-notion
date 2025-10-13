import React from "react";
import Layout from "@/components/layout";
import { fetchContents } from "@/utils/notionClient";
import { InferGetStaticPropsType } from "next";
import ProjectItem from "@/components/projectItem";

export default function contents({
  contents,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const filteredContents = contents.results.filter(
    (content) => content.object === "page" && (content as any).public_url
  );

  return (
    <>
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Contents
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
              개발 관련해서 작성한 글들을 모아놓은 공간입니다.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>{filteredContents.length}개의 글</span>
            </div>
          </header>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContents.map((content) => (
              <ProjectItem key={content.id} data={content as any} />
            ))}
          </section>
        </div>
      </Layout>
    </>
  );
}

export async function getStaticProps() {
  const contents = await fetchContents();

  return {
    props: { contents }, // will be passed to the page component as props
    revalidate: 600,
  };
}
