const { chromium } = require('playwright');

async function getSumFromPage(url) {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });

    // Wait for tables to load
    await page.waitForSelector("table");

    const numbers = await page.$$eval("table td", cells =>
        cells.map(td => parseFloat(td.innerText)).filter(n => !isNaN(n))
    );

    await browser.close();

    return numbers.reduce((a, b) => a + b, 0);
}

(async () => {
    const seeds = [81,82,83,84,85,86,87,88,89,90];
    let totalSum = 0;

    for (let seed of seeds) {
        const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
        console.log(`Processing ${url}`);
        const sum = await getSumFromPage(url);
        console.log(`Sum for seed ${seed}: ${sum}`);
        totalSum += sum;
    }

    console.log("FINAL TOTAL:", totalSum);
})();