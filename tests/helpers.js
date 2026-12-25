const fs = require('fs');
const path = require('path');

/** The pages link to each other as /ai/…, their address on the live site: serve them there. */
async function openCourse(page, at = '/ai/') {
  const root = path.join(__dirname, '..');
  await page.route('**/ai/**', (route) => {
    const { pathname } = new URL(route.request().url());
    const file = path.join(root, decodeURIComponent(pathname.replace(/^\/ai\//, '')), pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({ path: file.replace(/\/$/, '') }) : route.fulfill({ status: 404, body: 'Not found' });
  });
  await page.goto(at);
}
const nav = (page) => page.getByRole('navigation', { name: 'Course' });

module.exports = { openCourse, nav };
