// A review fixture only: every signup response is simulated, never sent.
import fs from 'node:fs';
const dir = 'assets/waitlist-preview/';
const script = `<script src="assets/waitlist-preview/fixture.js"></script>`;
const fixture = html => html.replace('<head>', '<head><base href="/">').replace('<script src="assets/launch.js', script + '\n<script src="assets/launch.js');
fs.writeFileSync(dir + 'revised.html', fixture(fs.readFileSync('launch.html', 'utf8')));
let original = fs.readFileSync(dir + 'original.html', 'utf8');
if (!original.includes('<base')) {
  original = fixture(original).replace('styles.css?v=129', dir + 'original.css').replace('assets/launch.js?v=3', dir + 'original.js').replace('assets/nivo.js?v=weather-20261208', dir + 'original-nivo.js').replace('assets/nivo.css?v=5', dir + 'original-nivo.css');
  fs.writeFileSync(dir + 'original.html', original);
  const nivo = fs.readFileSync(dir + 'original-nivo.js', 'utf8').replaceAll("'./nivo-", "'../nivo-");
  fs.writeFileSync(dir + 'original-nivo.js', nivo);
}
