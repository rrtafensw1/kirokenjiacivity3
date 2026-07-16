const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    });

    const page = await browser.newPage();

    // Set viewport to full desktop width
    await page.setViewport({ width: 1400, height: 900 });

    // Load the local HTML file
    const filePath = 'file://' + path.resolve(__dirname, 'index.html');
    await page.goto(filePath, { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait a moment for fonts and animations to settle
    await new Promise(r => setTimeout(r, 2000));

    // Generate PDF
    await page.pdf({
        path: 'EduPro_Academy_Website.pdf',
        format: 'A4',
        printBackground: true,
        margin: {
            top: '10mm',
            bottom: '10mm',
            left: '10mm',
            right: '10mm'
        },
        preferCSSPageSize: false
    });

    console.log('PDF generated successfully: EduPro_Academy_Website.pdf');
    await browser.close();
})();
