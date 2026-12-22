import { spawnSync } from 'node:child_process';

const endpoint = 'repos/jeroenhut/Klimkaart/pages';
const settings = 'https://github.com/jeroenhut/Klimkaart/settings/pages';

function gh(args, input) {
  const cmd = spawnSync('gh', args, { input, encoding: 'utf8', timeout: 30000 });
  if (cmd.error) {
    throw new Error(cmd.error.code === 'ENOENT'
      ? 'Installeer eerst de GitHub CLI (gh).'
      : 'De GitHub CLI kon het verzoek niet afronden.');
  }
  return cmd;
}

function pages(method, data) {
  const args = ['api', '--hostname', 'github.com', '--method', method, endpoint];
  if (data) args.push('--input', '-');
  const response = gh(args, JSON.stringify(data));
  if (response.status === 0) return JSON.parse(response.stdout);
  if (method === 'GET' && /HTTP 404\b/.test(response.stderr)) return null;
  const code = response.stderr.match(/HTTP \d{3}/)?.[0] ?? 'geen antwoord';
  throw new Error('GitHub Pages is niet bereikbaar (' + code + '). Controleer je rechten via ' + settings);
}

try {
  if (gh(['auth','status','--hostname','github.com']).status !== 0) {
    throw new Error('Meld je eerst aan met gh auth login --hostname github.com.');
  }
  const current = pages('GET');
  const site = current ?? pages('POST', {source: {branch: 'main', path: '/'}});
  console.log(current ? 'Bestaande Pages-instellingen behouden.' : 'Publicatie vanaf main / (root) aangevraagd.');
  console.log(site.html_url || settings, site.status || 'Controleer de publicatiestatus in GitHub.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
