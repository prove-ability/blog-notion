import Head from "next/head";
import { Inter } from "@next/font/google";
import Layout from "../components/layout";
import Hero from "../components/home/hero";
import RecentPosts from "../components/home/recentPosts";
import { fetchContents } from "@/utils/notionClient";
import { InferGetStaticPropsType } from "next";
import {
  PageObjectResponse,
  PartialPageObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";

const inter = Inter({ subsets: ["latin"] });

export default function Home({
  recentPosts,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>Prove&apos;s blog</title>
        <meta
          name="description"
          content="개발 관련 경험과 학습 내용을 공유하는 블로그입니다."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <div className="flex flex-col gap-16 py-12">
          <Hero />
          <RecentPosts posts={recentPosts} />
        </div>
      </Layout>
    </>
  );
}

export async function getStaticProps() {
  const contents = await fetchContents();

  // 최근 게시글 3개만 가져오기
  const recentPosts = contents.results
    .filter(
      (content): content is PageObjectResponse | PartialPageObjectResponse =>
        content.object === "page"
    )
    .slice(0, 3);

  return {
    props: { recentPosts },
    revalidate: 600,
  };
}
