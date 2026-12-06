const site = process.env.GOATCOUNTER_SITE;

if (site && /^[a-z0-9][a-z0-9-]*$/.test(site)) {
  try {
    const response = await fetch(`https://${site}.goatcounter.com/counter/TOTAL.json`, {
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { count } = await response.json();
    if (typeof count !== "string" || !/^[0-9][0-9,.\s]*$/.test(count)) {
      throw new Error("Unrecognized visit count");
    }

    process.stdout.write(`NEXT_PUBLIC_VISIT_COUNT_SNAPSHOT=${count.replace(/[^0-9]/g, "")}\n`);
  } catch (error) {
    console.warn("Public visit count unavailable:", error.message);
  }
}
