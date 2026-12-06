import {
  apiInfo,
  endpoints,
  errorStatuses,
  labels,
  schemas,
  type Locale,
} from "./api-spec";

const th = "border border-line-300 px-4 py-2 text-left whitespace-nowrap";
const td = "border border-line-300 px-4 py-2";

export default function ApiDocument({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof labels) => labels[key][locale];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        {apiInfo.title} {apiInfo.version}
      </h1>
      <p className="mb-6 text-ink-2">{apiInfo.description[locale]}</p>

      <div id="section-api-info" className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">{l("apiInfo")}</h2>
        <div className="bg-line-100 p-4 rounded-xl">
          <p>
            <span className="font-medium">{l("version")}:</span>{" "}
            {apiInfo.version}
          </p>
          <p>
            <span className="font-medium">{l("license")}:</span>{" "}
            {apiInfo.license.name}
          </p>
          <p>
            <span className="font-medium">{l("licenseUrl")}:</span>{" "}
            <a
              href={apiInfo.license.url}
              className="text-sky hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {apiInfo.license.url}
            </a>
          </p>
          <p className="mt-2 text-sm text-ink-3">
            {l("baseUrl")}: {apiInfo.baseUrl}
          </p>
        </div>
      </div>

      <div id="section-endpoints" className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">{l("endpoints")}</h2>
        {endpoints.map((endpoint) => (
          <div
            key={endpoint.path}
            className="mb-6 border border-line-200 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-teal-soft text-teal font-mono px-2 py-1 rounded text-sm">
                {endpoint.method}
              </span>
              <code className="font-mono text-md break-all">
                {endpoint.path}
              </code>
            </div>
            <h3 className="font-medium mb-1">{endpoint.summary[locale]}</h3>
            <p className="text-ink-2 mb-4">{endpoint.description[locale]}</p>

            {endpoint.parameters.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">{l("parameters")}:</h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full border-collapse">
                    <thead>
                      <tr className="bg-line-100">
                        <th className={th}>{l("name")}</th>
                        <th className={th}>{l("location")}</th>
                        <th className={th}>{l("type")}</th>
                        <th className={th}>{l("required")}</th>
                        <th className={th}>{l("defaultValue")}</th>
                        <th className={th}>{l("description")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {endpoint.parameters.map((param) => (
                        <tr key={param.name}>
                          <td className={td}>{param.name}</td>
                          <td className={`${td} whitespace-nowrap`}>
                            {param.in}
                          </td>
                          <td className={`${td} whitespace-nowrap`}>
                            {param.type}
                          </td>
                          <td className={`${td} whitespace-nowrap`}>
                            {param.required ? l("yes") : l("no")}
                          </td>
                          <td className={`${td} whitespace-nowrap`}>
                            {param.defaultValue ?? "-"}
                          </td>
                          <td className={td}>{param.description[locale]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {endpoint.errors.length > 0 && (
              <p className="mt-4 text-sm text-ink-3">
                {l("errorsLabel")}: {endpoint.errors.join(", ")}
              </p>
            )}
          </div>
        ))}
      </div>

      <div id="section-schemas" className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">{l("schemas")}</h2>

        {Object.entries(schemas).map(([key, properties]) => (
          <div key={key} className="mb-6 border border-line-200 rounded-xl p-4">
            <h3 className="font-medium mb-2">{key}</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-line-100">
                    <th className={th}>{l("property")}</th>
                    <th className={th}>{l("type")}</th>
                    <th className={th}>{l("description")}</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((prop) => (
                    <tr key={prop.name}>
                      <td className={td}>{prop.name}</td>
                      <td className={td}>{prop.type}</td>
                      <td className={td}>{prop.description[locale]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div id="section-errors" className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">{l("errorSection")}</h2>
        <p className="mb-4 text-ink-2">{l("errorBody")}</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-line-100">
                <th className={th}>{l("statusCode")}</th>
                <th className={th}>{l("description")}</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(errorStatuses).map(([code, description]) => (
                <tr key={code}>
                  <td className={td}>{code}</td>
                  <td className={td}>{description[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
