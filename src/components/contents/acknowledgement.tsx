export default function Acknowledgement() {
  return (
    <section id="acknowledgement" className="py-10">
      <div className="container max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
          謝辞
        </h2>

        <div className="bg-sheet rounded-card shadow-ds p-6 sm:p-8 space-y-6 text-sm sm:text-base border border-line-200">
          <p className="leading-relaxed">
            このプロジェクトは、
            <strong className="text-sky">
              オープンソースコミュニティの貢献者
            </strong>
            や <strong className="text-sky">MH-API ユーザー</strong>
            のご協力によって成り立っています。多くの人々に感謝の意を表します。
          </p>

          <hr className="border-line-200" />

          <p className="leading-relaxed">
            MH-API のモンスター・武器・防具などのデータは、
            <a
              href="https://github.com/LartTyler/mhdb-wilds-data"
              className="text-brand-ink hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              mhdb-wilds-data
            </a>
            （LartTyler 氏、GNU General Public License v3.0）を出典としています。データを公開してくださっている作者とコントリビューターの皆様に感謝いたします。
          </p>

          <hr className="border-line-200" />

          <p className="leading-relaxed">
            このプロジェクトは、株式会社カプコンの商標および登録商標である
            <strong className="text-sky">
              モンスターハンターシリーズ ™
            </strong>{" "}
            を利用しています。モンスターハンターシリーズ ™
            は株式会社カプコンの知的財産です。ここにカプコン様へ感謝の意を表します。
          </p>

          <p className="italic text-ink-3 bg-alt p-4 rounded-xl border-l-4 border-line-300 text-sm">
            なお、このプロジェクトは非公式のものであり、株式会社カプコンとは関係ありません。
          </p>
        </div>
      </div>
    </section>
  );
}
