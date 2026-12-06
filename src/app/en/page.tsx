import Link from "next/link";
import { Test } from "@/components/contents/en/test";
import Acknowledgement from "@/components/contents/en/acknowledgement";

const Home = () => {
  return (
    <div className="flex flex-col">
      <h1 className="text-3xl font-bold mb-4">Quick start</h1>
      <p className="text-lg text-ink-2 mb-2">
        All the Monster Hunter data you&apos;ll ever need in one place, easily
        accessible through a modern, free, open-source RESTful API.
      </p>
      <p className="text-ink-2">
        No authentication is required. See the{" "}
        <Link href="/en/document" className="text-sky underline">
          documentation
        </Link>{" "}
        for the full specification.
      </p>
      <Test />
      <Acknowledgement />
    </div>
  );
};

export default Home;
