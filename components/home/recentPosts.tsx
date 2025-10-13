import Link from "next/link";
import {
  PageObjectResponse,
  PartialPageObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";
import dayjs from "dayjs";

interface Props {
  posts: (PageObjectResponse | PartialPageObjectResponse)[];
}

export default function RecentPosts({ posts }: Props) {
  if (!posts || posts.length === 0) {
    return null;
  }

  console.log("posts", posts);

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">최근 게시글</h2>
        <Link
          href="/contents"
          className="text-blue-600 transition-colors dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
        >
          전체보기 →
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          if (!("properties" in post)) return null;

          let title = "제목 없음";
          let description = "";
          let createdTime = "";

          if ("created_time" in post) {
            createdTime = dayjs(post.created_time).format("YYYY년 MM월 DD일");
          }

          if ("title" in post.properties.s) {
            title =
              post.properties.s.title.map((t) => t.plain_text).join("") ||
              "제목을 입력해주세요";
          }

          if ("rich_text" in post.properties["description"]) {
            description =
              post.properties["description"].rich_text[0]?.plain_text ?? "";
          }

          const publicUrl = (post as any).public_url;

          return (
            <Link
              key={post.id}
              href={{
                pathname: "/contents/detail",
                query: { url: publicUrl },
              }}
              className="block p-6 transition-all border border-gray-200 rounded-lg dark:border-gray-700 hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-500"
            >
              <article className="space-y-3">
                <h3 className="text-xl font-semibold line-clamp-2">{title}</h3>
                {description && (
                  <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                    {description}
                  </p>
                )}
                <time className="block text-sm text-gray-500 dark:text-gray-500">
                  {createdTime}
                </time>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
