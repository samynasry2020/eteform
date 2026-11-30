import { loadConfig } from "../tools/gsc-auto-indexing/src/config.ts";
import { createIndexingClient, pingIndexNow } from "../tools/gsc-auto-indexing/src/google-indexing.ts";

const paths = [
  "/",
  "/en",
  "/packages",
  "/en/packages",
  "/uk-company-formation",
  "/en/uk-company-formation",
  "/uk-company-formation-cost",
  "/en/uk-company-formation-cost",
  "/uk-ltd-for-arabs",
  "/en/uk-ltd-for-arabs",
  "/services/uk",
  "/en/services/uk",
  "/egypt",
  "/en/egypt",
  "/saudi",
  "/en/saudi",
  "/uae",
  "/en/uae",
  "/kuwait",
  "/bahrain",
  "/lebanon",
  "/faq",
  "/guide",
  "/stripe-path",
  "/en/stripe-path",
  "/uk-banking",
  "/en/uk-banking",
];

async function main() {
  const config = loadConfig();
  const urls = paths.map((p) =>
    p === "/" ? config.siteUrl : `${config.siteUrl}${p}`,
  );
  console.log(`Publishing ${urls.length} money URLs`);

  const client = await createIndexingClient(config.credentialsPath);
  let ok = 0;
  let fail = 0;
  let quota = false;
  for (const url of urls) {
    const r = await client.publishOne(url);
    if (r.ok) {
      ok++;
      console.log("OK", r.url);
    } else {
      fail++;
      if (r.quota) quota = true;
      console.log(
        "FAIL",
        r.status,
        r.url,
        String(r.response || "").slice(0, 200),
      );
      if (quota) break;
    }
  }

  try {
    const host = new URL(config.siteUrl).host;
    await pingIndexNow({
      urls,
      key: config.indexNowKey,
      host,
    });
    console.log("IndexNow pinged", urls.length);
  } catch (e) {
    console.log("IndexNow error", e instanceof Error ? e.message : e);
  }

  console.log(JSON.stringify({ ok, fail, quota }));
  if (quota) process.exitCode = 2;
  else if (fail > 0 && ok === 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
