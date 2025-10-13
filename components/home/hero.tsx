import Link from "next/link";

export default function Hero() {
  const skills = [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "TailwindCSS",
    "Notion API",
  ];

  return (
    <section className="flex flex-col items-center justify-center text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* 인사말 */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            안녕하세요,{" "}
            <span className="text-blue-600 dark:text-blue-400">장효성</span>
            입니다! 👋
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 sm:text-2xl">
            개발하며 배운 것들을 기록합니다
          </p>
        </div>

        {/* 소개 */}
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          웹 개발에 관심이 많은 개발자입니다.
          <br className="hidden sm:block" />
          새로운 기술을 학습하고, 문제를 해결하는 과정을 즐깁니다.
        </p>

        {/* 기술 스택 */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
            주로 사용하는 기술
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm font-medium transition-colors rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-blue-900/30"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* CTA 버튼 */}
        <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
          <Link href="/contents">
            <button className="px-8 py-3 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
              📚 글 보러가기
            </button>
          </Link>
          <a
            href="https://github.com/prove-ability"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 transition-colors border-2 border-gray-300 rounded-lg dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400"
          >
            💻 GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
