import Link from "next/link";
import { Button } from "../ui/button";

export const Description = () => {
  return (
    <section className="bg-brand-soft rounded-card my-8 py-8">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <p className="text-lg mb-6">
          必要なモンスターハンターのデータがすべて一箇所に。
          <br />
          モダンで無料のオープンソースRESTful
          APIを通じて簡単にアクセスできます。
        </p>
        <Button className="bg-brand text-brand-fg hover:bg-brand-dark">
          <Link href="/document">ドキュメントを確認する</Link>
        </Button>
      </div>
    </section>
  );
};
