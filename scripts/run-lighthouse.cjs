const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ARTIFACT_DIR = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\8ed93e4a-86ec-45d7-acae-3061420a9848';
const REPORT_PATH = path.join(ARTIFACT_DIR, 'lighthouse-report');

async function run() {
  console.log('Running Lighthouse Audit against Production Preview...');
  const cmd = `npx lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless=new --no-sandbox --disable-gpu" --output=json,html --output-path="${REPORT_PATH}" --only-categories=performance,accessibility,best-practices,seo --form-factor=mobile --throttling-method=simulate --quiet`;
  
  try {
    execSync(cmd, { stdio: 'inherit', env: { ...process.env, CHROME_PATH: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' } });
    
    const jsonReportPath = `${REPORT_PATH}.report.json`;
    if (fs.existsSync(jsonReportPath)) {
      const data = JSON.parse(fs.readFileSync(jsonReportPath, 'utf8'));
      const scores = {
        performance: Math.round(data.categories.performance.score * 100),
        accessibility: Math.round(data.categories.accessibility.score * 100),
        bestPractices: Math.round(data.categories['best-practices'].score * 100),
        seo: Math.round(data.categories.seo.score * 100),
      };
      console.log('\n=== LIGHTHOUSE AUDIT SCORES ===');
      console.log(`⚡ Performance:   ${scores.performance}/100`);
      console.log(`♿ Accessibility: ${scores.accessibility}/100`);
      console.log(`🛡️  Best Practices: ${scores.bestPractices}/100`);
      console.log(`🔍 SEO:            ${scores.seo}/100`);
      console.log('===============================\n');
    }
  } catch (err) {
    console.error('Lighthouse execution error:', err);
    process.exit(1);
  }
}

run();
