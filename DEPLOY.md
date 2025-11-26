# Guia de Deploy - WarningBypass

## 🚀 Deploy no Vercel

### Pré-requisitos

1. Conta no [Vercel](https://vercel.com)
2. Conta no [Supabase](https://supabase.com)
3. Node.js 18+ instalado localmente
4. Git configurado

### Passo a Passo

#### 1. Preparação do Projeto

```bash
# Clone o repositório (se ainda não tiver)
git clone <seu-repositorio>
cd warningwebsite-main

# Instale as dependências
npm install

# Execute o build localmente para testar
npm run build
```

#### 2. Configuração de Variáveis de Ambiente

1. Acesse o painel do Vercel
2. Vá em **Settings** > **Environment Variables**
3. Adicione as seguintes variáveis:

```
VITE_SUPABASE_URL=https://knsuygwxuoqbkdpzdcqd.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_aqui
VITE_APP_NAME=WarningBypass
VITE_APP_URL=https://warningbypass.com
VITE_ENVIRONMENT=production
```

#### 3. Deploy via Vercel CLI

```bash
# Instale o Vercel CLI globalmente
npm i -g vercel

# Faça login no Vercel
vercel login

# Deploy para produção
vercel --prod

# Ou configure o projeto
vercel
```

#### 4. Deploy via GitHub (Recomendado)

1. Conecte seu repositório GitHub ao Vercel
2. Configure o nome do projeto como `warningbypass`
3. O Vercel detectará automaticamente as configurações do `vercel.json`
4. Cada push para `main` fará deploy automático

#### 5. Configuração de Domínio Personalizado - warningbypass.com

**IMPORTANTE:** Para garantir 100% de uptime, configure o domínio `warningbypass.com`

1. No painel do Vercel, vá em **Settings** > **Domains**
2. Adicione o domínio: `warningbypass.com`
3. Adicione também: `www.warningbypass.com`
4. Configure os registros DNS conforme instruções do Vercel
5. Aguarde a propagação DNS (pode levar até 48h, geralmente 1-2h)

**Para instruções detalhadas, consulte:** [DOMAIN-SETUP.md](DOMAIN-SETUP.md)

### 🔒 Configurações de Segurança

#### Headers de Segurança

Os headers de segurança já estão configurados no `vercel.json`:
- ✅ X-Frame-Options: DENY
- ✅ X-Content-Type-Options: nosniff
- ✅ Strict-Transport-Security
- ✅ Content-Security-Policy
- ✅ Cross-Origin Policies

#### Rate Limiting

Configure rate limiting no Vercel:
1. Vá em **Settings** > **Security**
2. Ative **Rate Limiting**
3. Configure limites apropriados

#### Proteção de Deploy

1. Vá em **Settings** > **Deployment Protection**
2. Ative proteção por senha (opcional)
3. Configure branch protection

### 📊 Monitoramento

#### Vercel Analytics

1. Ative Vercel Analytics no painel
2. Configure alertas para:
   - Erros 4xx/5xx
   - Tempo de resposta lento
   - Taxa de erro alta

#### Logs

Acesse logs em tempo real:
```bash
vercel logs warningbypass
```

### 🔄 Atualizações

#### Deploy Manual

```bash
# Build e deploy
npm run build
vercel --prod
```

#### Deploy Automático

Configure webhooks ou use GitHub Actions para deploy automático.

### 🛠️ Troubleshooting

#### Build Fails

1. Verifique logs: `vercel logs`
2. Teste build local: `npm run build`
3. Verifique variáveis de ambiente

#### Erros de CORS

1. Verifique configurações CORS no `vercel.json`
2. Confirme URLs permitidas no Supabase

#### Problemas de Autenticação

1. Verifique credenciais do Supabase
2. Confirme URLs de redirect configuradas
3. Verifique configurações de OAuth

### 📝 Checklist de Deploy

- [ ] Variáveis de ambiente configuradas
- [ ] Build local funciona sem erros
- [ ] Headers de segurança ativos
- [ ] SSL/HTTPS habilitado
- [ ] Rate limiting configurado
- [ ] Monitoramento ativo
- [ ] Logs configurados
- [ ] Backup configurado
- [ ] **Domínio warningbypass.com configurado** (OBRIGATÓRIO para 100% uptime)
- [ ] DNS propagado e validado
- [ ] Certificado SSL emitido
- [ ] Múltiplas regiões ativas
- [ ] Testes de segurança executados
- [ ] Monitoramento externo configurado

### 🔐 Segurança Pós-Deploy

1. Execute verificação de segurança:
   ```bash
   npm run security:check
   ```

2. Teste headers de segurança:
   ```bash
   curl -I https://warningbypass.vercel.app
   ```

3. Verifique SSL:
   - Use [SSL Labs](https://www.ssllabs.com/ssltest/)
   - Verifique certificado válido

4. Teste CSP:
   - Use [CSP Evaluator](https://csp-evaluator.withgoogle.com/)

### 📞 Suporte

Para problemas ou dúvidas:
- Documentação Vercel: https://vercel.com/docs
- Documentação Supabase: https://supabase.com/docs
- Issues do projeto: [GitHub Issues]

---

**Última atualização:** 2024
**Versão:** 1.0.0


