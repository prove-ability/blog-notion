import {
  PageObjectResponse,
  PartialPageObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";

type StringRequest = string;
type SelectColor =
  | "default"
  | "gray"
  | "brown"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "pink"
  | "red";

type SelectPropertyResponse = {
  id: StringRequest;
  name: StringRequest;
  color: SelectColor;
};

interface Props {
  data: PageObjectResponse | PartialPageObjectResponse;
}

export default function ProjectItem({ data }: Props) {
  let title = "";
  let description = "";
  let imgSrc = "";
  let tags: SelectPropertyResponse[] = [];

  const createdTime =
    "created_time" in data ? dayjs(data.created_time).format("YYYY-MM-DD") : "";
  const lastEditedTime =
    "last_edited_time" in data
      ? dayjs(data.last_edited_time).format("YYYY-MM-DD")
      : "";

  if ("cover" in data) {
    if (data.cover && "external" in data.cover) {
      imgSrc = data.cover.external.url;
    }
  }
  if ("properties" in data) {
    if ("title" in data.properties.s) {
      title =
        data.properties.s.title.map((t) => t.plain_text).join("") ||
        "제목을 입력해주세요";
    }
    if ("rich_text" in data.properties["description"]) {
      description =
        data.properties["description"].rich_text
          .map((t) => t.plain_text)
          .join("") || "";
    }
    if ("multi_select" in data.properties["tags"]) {
      tags = data.properties["tags"].multi_select;
    }
  }

  return (
    <Link
      href={{
        pathname: "/contents/detail",
        query: {
          url: (data as any).public_url,
        },
      }}
    >
      <article className="group overflow-hidden transition-all duration-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-xl hover:border-blue-400 dark:hover:border-blue-500 hover:-translate-y-1">
        {imgSrc && (
          <div className="overflow-hidden">
            <Image
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              src={imgSrc}
              alt={`cover-${title}`}
              placeholder="blur"
              blurDataURL={
                "https://avatars.githubusercontent.com/u/44238060?s=48&v=4"
              }
              width={400}
              height={192}
              quality={100}
            />
          </div>
        )}
        <div className="flex flex-col p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h2>
          {description && (
            <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
              {description}
            </p>
          )}
          <div className="flex flex-col gap-1 text-sm text-gray-500 dark:text-gray-500 pt-2 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{createdTime}</span>
            </div>
            {lastEditedTime !== createdTime && (
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                <span>수정: {lastEditedTime}</span>
              </div>
            )}
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
