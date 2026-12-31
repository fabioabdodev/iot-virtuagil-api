---
description: regras de versionamento, CI/CD e deploy com GitHub Actions
applyTo: '**'
---

# CI_CD_RULES.md - Regras de CI/CD e versionamento

## Monitor em modo manual

O painel e a API do IoT ficam acessíveis. O laboratório usa dados fictícios
somente no navegador. Os fluxos de notificação, comandos automáticos e tarefas
de detecção de indisponibilidade continuam desligados. A ativação individual
dessas funções exige autorização posterior. Não existe deploy do monitor por push.

## Versionamento

- O codigo fonte deve ficar no GitHub
- Nunca versionar `.env`
- Nunca versionar chaves privadas, tokens ou credenciais
- Mudancas grandes devem ser separadas em commits coesos quando fizer sentido

Arquivos sensiveis devem ser configurados via:

- GitHub Secrets
- `.env.prod` na VPS
- variaveis de ambiente do Docker Swarm

## Entrega do IoT

1. Em checkout limpo: npm ci, npx prisma generate, npm run build, testes unitários e e2e.
2. Gerar dist para Dockerfile.iot com API_BASE fixado na imagem de dependências
   anterior compatível com package-lock.json. Conferir os 16 modelos do monitor,
   a ausência de migrações comerciais e os testes do laboratório local.
3. Validar a configuração da stack com imagem imutável, segredo Swarm do IoT e
   rede interna iot-monitor_pg. Nunca imprimir a configuração resolvida com segredos.
4. Atualizar apenas os serviços do monitor e verificar saúde, autenticação e flags.
   Conferir a ausência de filas e tarefas automáticas. Não implantar a Jade, o site
   ou fluxos n8n como efeito de uma mudança no monitor.

## Regras de seguranca

Nunca colocar no repositorio:

- `DATABASE_URL`
- `DEVICE_API_KEY`
- `GHCR_TOKEN`
- tokens do Supabase
- webhooks sensiveis
- credenciais da VPS

Sempre usar:

- GitHub Secrets
- `.env.prod` fora do Git
- environment variables no Swarm

## Regras para agentes

Ao sugerir automacao, deploy ou pipeline:

- considerar GitHub Actions como padrao
- considerar Docker Swarm como ambiente de producao
- considerar `api` e `web` como servicos independentes
- nao sugerir segredos hardcoded
