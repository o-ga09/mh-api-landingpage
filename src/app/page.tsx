import Link from "next/link";
import { Test } from "@/components/contents/test";
import Acknowledgement from "@/components/contents/acknowledgement";

const Home = () => {
  return (
    <div className="flex flex-col">
      <h1 className="text-3xl font-bold mb-4">クイックスタート</h1>
      <p className="text-lg text-ink-2 mb-2">
        必要なモンスターハンターのデータがすべて一箇所に。
        モダンで無料のオープンソースRESTful
        APIを通じて簡単にアクセスできます。
      </p>
      <p className="text-ink-2">
        認証は不要です。詳しい仕様は
        <Link href="/document" className="text-sky underline">
          ドキュメント
        </Link>
        を参照してください。
      </p>
      <Test />
      <Acknowledgement />
    </div>
  );
};

export default Home;
