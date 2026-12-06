export default function ChangelogStatic() {
  return (
    <div className="flex justify-center">
      <div className="container max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center text-ink border-b-4 border-brand pb-4">
          Changelog
        </h1>

        <div className="space-y-10">
          {/* 2024 Updates */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-brand-ink">2024</h2>

            <div className="space-y-6">
              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.2.1</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    June 4, 2024
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">New Features</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Added BGM search functionality</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.2.0</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    April 14, 2024
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Beta Release</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Implemented monster search (multiple results)</li>
                      <li>Implemented monster search (single result)</li>
                      <li>Added monster popularity ranking search</li>
                      <li>Added DB health check functionality</li>
                      <li>
                        Code refactoring and directory structure optimization
                      </li>
                      <li>API specification organization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2023 Updates */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-brand-ink">2023</h2>

            <div className="space-y-6">
              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.7</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    November 11, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Fixes</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Fixed issues with Terraform apply</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.6</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    November 11, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Fixes</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Fixed API response issues</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.3</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    November 6, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">New Features</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Implemented Auth0 authentication</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-ink">Improvements</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Organized and improved API definitions</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.2</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    November 5, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Improvements</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Infrastructure managed with Terraform</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.1</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    October 14, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Improvements</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Implemented log/slog</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-ink">Fixes</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Fixed billing issues with Secret Manager</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.1.0</h3>
                  <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                    June 8, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">Release</h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>Published source code</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-sheet rounded-card shadow-ds p-6 border border-line-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">v1.0.0</h3>
                  <span className="bg-teal-soft text-teal text-xs px-3 py-1 rounded-full">
                    May 27, 2023
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-ink">
                      Initial Release
                    </h4>
                    <ul className="list-disc pl-5 space-y-1 text-ink-2">
                      <li>First release of Monster Hunter API</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Note */}
          <div className="bg-brand-soft p-4 rounded-card border border-brand-soft-2 text-sm text-ink-2">
            <p className="font-medium mb-1">Note:</p>
            <p>
              This page records major version updates and changes to the Monster
              Hunter API.
            </p>
            <p>
              For detailed change history, please visit our{" "}
              <a
                href="https://github.com/o-ga09/MH-API"
                className="text-sky hover:underline"
              >
                GitHub
              </a>{" "}
              repository.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
