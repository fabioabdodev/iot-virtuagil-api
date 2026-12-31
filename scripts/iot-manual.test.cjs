const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const yaml = require('js-yaml');
const read = (path) => fs.readFileSync(path, 'utf8');

test('um push do IoT não publica o site, não aplica migrations e não sobe a stack', () => {
  const workflow = read('.github/workflows/deploy.yml');
  assert.deepEqual(Object.keys(yaml.load(workflow).on), ['workflow_dispatch']);
  assert.doesNotMatch(workflow, /prisma migrate deploy|iot-monitor|deploy\/swarm|API_IMAGE_NAME|WEB_IMAGE_NAME/);
  assert.doesNotMatch(read('scripts/deploy-safe.sh'), /docker stack deploy|docker service update/);
});

test('API privada com painel acessível, automação e acionamentos desligados', () => {
  const stack = yaml.load(read('deploy/swarm/stack.prod.yml'));
  const api = stack.services.api;
  assert.equal(api.deploy.replicas, 1);
  assert.equal(api.environment.IOT_PAUSED, 'false');
  assert.equal(api.environment.IOT_AUTOMATIONS_ENABLED, 'false');
  assert.ok(api.environment.DATABASE_URL_FILE.startsWith('/run/secrets/'));
  assert.ok(api.networks.includes('iot_pg'));
  assert.deepEqual(Object.keys(stack.services).sort(), ['api','web']);
  assert.ok(!Object.keys(api.environment).some(k => /^(JADE_|N8N_|DATABASE_URL$|DIRECT_DATABASE_URL$)/.test(k)));
  assert.equal(fs.existsSync('scripts/check-n8n-alerts.mjs'), false);
});

test('o laboratório manual não usa integrações nem grava informações', () => {
  const lab = read('apps/web/components/manual-lab.tsx');
  assert.doesNotMatch(lab, /fetch\s*\(|axios|localStorage|setInterval|setTimeout|WEBHOOK|\/ingest/);
  for (const page of ['apps/web/app/page.tsx', 'apps/web/app/lab/page.tsx']) {
    assert.match(read(page), /<ManualLab/);
    assert.doesNotMatch(read(page), /<SimulationLabPanel/);
  }
});
