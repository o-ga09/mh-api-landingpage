// filepath: /Users/taichi/OSS/mh-api-landingpage/src/components/contents/en/acknowledgement.tsx
export default function Acknowledgement() {
  return (
    <section id="acknowledgement" className="py-10">
      <div className="container max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
          Acknowledgements
        </h2>

        <div className="bg-sheet rounded-card shadow-ds p-6 sm:p-8 space-y-6 text-sm sm:text-base border border-line-200">
          <p className="leading-relaxed">
            This project exists thanks to
            <strong className="text-sky">
              {" "}
              open source contributors{" "}
            </strong>
            and <strong className="text-sky">MH-API users</strong>. We
            express our gratitude to many people.
          </p>

          <hr className="border-line-200" />

          <p className="leading-relaxed">
            Monster, weapon, armor and other game data in MH-API is sourced
            from{" "}
            <a
              href="https://github.com/LartTyler/mhdb-wilds-data"
              className="text-brand-ink hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              mhdb-wilds-data
            </a>{" "}
            by LartTyler, licensed under the GNU General Public License v3.0.
            We are grateful to the author and contributors for publishing this
            data.
          </p>

          <hr className="border-line-200" />

          <p className="leading-relaxed">
            This project uses
            <strong className="text-sky"> Monster Hunter Series™ </strong>
            which is a trademark and registered trademark of Capcom Co., Ltd.
            The Monster Hunter Series™ is the intellectual property of Capcom
            Co., Ltd. We express our gratitude to Capcom.
          </p>

          <p className="italic text-ink-3 bg-alt p-4 rounded-xl border-l-4 border-line-300 text-sm">
            This project is unofficial and not affiliated with Capcom Co., Ltd.
          </p>
        </div>
      </div>
    </section>
  );
}
