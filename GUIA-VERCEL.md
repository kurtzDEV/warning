# 🚀 Guia Completo: Como Configurar o Vercel

## 📋 Índice

1. [Criar Conta no Vercel](#1-criar-conta-no-vercel)
2. [Instalar Vercel CLI](#2-instalar-vercel-cli)
3. [Fazer Login](#3-fazer-login)
4. [Conectar Projeto](#4-conectar-projeto)
5. [Configurar Variáveis de Ambiente](#5-configurar-variáveis-de-ambiente)
6. [Fazer Deploy](#6-fazer-deploy)
7. [Configurar Domínio warningbypass.com](#7-configurar-domínio-warningbypasscom)
8. [Verificar Deploy](#8-verificar-deploy)

---

## 1. Criar Conta no Vercel

### Passo 1.1: Acessar o Vercel

1. Abra seu navegador
2. Acesse: **https://vercel.com**
3. Clique em **Sign Up** (Cadastrar)

### Passo 1.2: Escolher Método de Cadastro

Você pode se cadastrar com:

**Opção A: GitHub (Recomendado)**
- ✅ Mais fácil para deploy automático
- ✅ Integração direta com repositórios
- Clique em **Continue with GitHub**

**Opção B: GitLab**
- Clique em **Continue with GitLab**

**Opção C: Bitbucket**
- Clique em **Continue with Bitbucket**

**Opção D: Email**
- Clique em **Sign Up with Email**
- Digite seu email e senha

### Passo 1.3: Completar Cadastro

1. Preencha os dados solicitados
2. Aceite os termos de uso
3. Clique em **Create Account**
4. Verifique seu email (se necessário)

### Passo 1.4: Acessar Dashboard

Após criar a conta, você será redirecionado para o **Dashboard do Vercel**.

---

## 2. Instalar Vercel CLI

### Passo 2.1: Abrir Terminal

- **Windows:** PowerShell ou CMD
- **Mac/Linux:** Terminal

### Passo 2.2: Instalar Vercel CLI

```bash
npm install -g vercel
```

**Ou usando yarn:**
```bash
yarn global add vercel
```

### Passo 2.3: Verificar Instalação

```bash
vercel --version
```

Deve mostrar algo como: `vercel/28.x.x`

---

## 3. Fazer Login

### Passo 3.1: Login via CLI

No terminal, execute:

```bash
vercel login
```

### Passo 3.2: Escolher Método de Login

Você verá opções:

```
? Set up and deploy "~/warningwebsite-main"? [Y/n] y
? Which scope do you want to deploy to? 
  > Seu Nome (seu-email@exemplo.com)
```

1. Pressione **Enter** para continuar
2. Escolha sua conta
3. Uma janela do navegador abrirá automaticamente
4. Clique em **Authorize** (Autorizar)

### Passo 3.3: Verificar Login

```bash
vercel whoami
```

Deve mostrar seu email cadastrado.

---

## 4. Conectar Projeto

### Passo 4.1: Navegar até o Projeto

No terminal, vá até a pasta do projeto:

```bash
cd C:\Users\user\Downloads\warningwebsite-main
```

### Passo 4.2: Inicializar Projeto no Vercel

```bash
vercel
```

### Passo 4.3: Responder Perguntas

O Vercel fará algumas perguntas:

```
? Set up and deploy "~/warningwebsite-main"? [Y/n] y
```
**Resposta:** Pressione **Enter** (Y)

```
? Which scope do you want to deploy to?
  > Seu Nome (seu-email@exemplo.com)
```
**Resposta:** Pressione **Enter** (sua conta)

```
? Link to existing project? [y/N] n
```
**Resposta:** Digite `n` e pressione **Enter**

```
? What's your project's name? warningwebsite-main
```
**Resposta:** Digite `warningbypass` e pressione **Enter**

```
? In which directory is your code located? ./
```
**Resposta:** Pressione **Enter** (./ significa pasta atual)

```
? Want to override the settings? [y/N] n
```
**Resposta:** Digite `n` e pressione **Enter**

### Passo 4.4: Aguardar Deploy

O Vercel irá:
1. ✅ Detectar configurações (Vite, React)
2. ✅ Instalar dependências
3. ✅ Fazer build do projeto
4. ✅ Fazer deploy

Isso pode levar 1-3 minutos.

### Passo 4.5: Ver URL do Deploy

Ao final, você verá algo como:

```
✅ Production: https://warningbypass-xxxxx.vercel.app
```

**Anote esta URL!**

---

## 5. Configurar Variáveis de Ambiente

### Passo 5.1: Acessar Painel do Vercel

1. Acesse: **https://vercel.com/dashboard**
2. Clique no projeto **warningbypass**

### Passo 5.2: Ir em Settings

1. No menu superior, clique em **Settings**
2. No menu lateral, clique em **Environment Variables**

### Passo 5.3: Adicionar Variáveis

Clique em **Add New** e adicione uma por uma:

#### Variável 1:
```
Name: VITE_SUPABASE_URL
Value: https://knsuygwxuoqbkdpzdcqd.supabase.co
Environment: Production, Preview, Development (marque todas)
```

#### Variável 2:
```
Name: VITE_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtuc3V5Z3d4dW9xYmtkcHpkY3FkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDExNjcsImV4cCI6MjA3MDY3NzE2N30.BoanuIdIIdZJKxunsQfwA9MWCJg6DUYyD_O91QFEqo4
Environment: Production, Preview, Development (marque todas)
```

#### Variável 3:
```
Name: VITE_APP_NAME
Value: WarningBypass
Environment: Production, Preview, Development (marque todas)
```

#### Variável 4:
```
Name: VITE_APP_URL
Value: https://warningbypass.com
Environment: Production, Preview, Development (marque todas)
```

#### Variável 5:
```
Name: VITE_ENVIRONMENT
Value: production
Environment: Production (apenas Production)
```

#### Variável 6 (se usar Discord OAuth):
```
Name: VITE_DISCORD_REDIRECT_URI
Value: https://warningbypass.com/auth/callback
Environment: Production, Preview, Development (marque todas)
```

### Passo 5.4: Salvar Variáveis

1. Clique em **Save** após cada variável
2. Verifique se todas foram adicionadas

### Passo 5.5: Fazer Novo Deploy

Após adicionar variáveis, faça um novo deploy:

```bash
vercel --prod
```

**OU** no painel do Vercel:
1. Vá em **Deployments**
2. Clique nos **3 pontinhos** do último deploy
3. Clique em **Redeploy**

---

## 6. Fazer Deploy

### Opção A: Deploy via CLI (Recomendado)

```bash
# Deploy para produção
vercel --prod
```

### Opção B: Deploy via GitHub (Automático)

#### Passo 6.1: Conectar GitHub

1. No painel do Vercel, clique em **Add New** > **Project**
2. Clique em **Import Git Repository**
3. Escolha **GitHub**
4. Autorize o Vercel a acessar seus repositórios
5. Selecione o repositório do projeto

#### Passo 6.2: Configurar Projeto

1. **Project Name:** `warningbypass`
2. **Framework Preset:** Vite (deve detectar automaticamente)
3. **Root Directory:** `./` (deixe padrão)
4. **Build Command:** `npm run build` (já configurado)
5. **Output Directory:** `dist` (já configurado)

#### Passo 6.3: Adicionar Variáveis de Ambiente

Adicione as mesmas variáveis da seção 5.

#### Passo 6.4: Deploy Automático

1. Clique em **Deploy**
2. O Vercel fará deploy automaticamente
3. Cada push para `main` fará deploy automático

---

## 7. Configurar Domínio warningbypass.com

### Passo 7.1: Adicionar Domínio no Vercel

1. No painel do Vercel, vá em **Settings** > **Domains**
2. Clique em **Add Domain**
3. Digite: `warningbypass.com`
4. Clique em **Add**
5. Repita para `www.warningbypass.com`

### Passo 7.2: Ver Instruções DNS

O Vercel mostrará instruções de DNS. Você verá algo como:

**Opção A: Nameservers (Recomendado)**
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

**Opção B: Registros DNS**
```
Tipo: A
Nome: @
Valor: 76.76.21.21

Tipo: CNAME
Nome: www
Valor: cname.vercel-dns.com
```

### Passo 7.3: Configurar DNS no Registrador

#### Se usar Nameservers (Mais Fácil):

1. Acesse seu registrador de domínio (onde comprou o domínio)
2. Vá em **DNS Settings** ou **Nameservers**
3. Altere para **Custom Nameservers**
4. Cole os nameservers do Vercel:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
5. Salve

#### Se usar Registros DNS:

1. Acesse seu registrador de domínio
2. Vá em **DNS Management** ou **DNS Records**
3. Adicione os registros fornecidos pelo Vercel
4. Salve

### Passo 7.4: Aguardar Propagação DNS

- ⏱️ Pode levar de **1 hora até 48 horas**
- ✅ Geralmente leva **1-2 horas**
- 🔍 Verifique status no painel do Vercel

### Passo 7.5: Verificar Status

No painel do Vercel:
- Status mudará de **Pending** para **Valid**
- Certificado SSL será emitido automaticamente
- Site estará acessível em `https://warningbypass.com`

**Para instruções detalhadas:** Consulte [DOMAIN-SETUP.md](DOMAIN-SETUP.md)

---

## 8. Verificar Deploy

### Passo 8.1: Acessar Site

1. Abra navegador
2. Acesse: **https://warningbypass.com**
3. Verifique se o site carrega corretamente

### Passo 8.2: Verificar HTTPS

1. Verifique se há **cadeado verde** na barra de endereço
2. Clique no cadeado
3. Verifique se certificado é válido

### Passo 8.3: Verificar Redirecionamentos

Teste:
- ✅ `http://warningbypass.com` → redireciona para `https://warningbypass.com`
- ✅ `http://www.warningbypass.com` → redireciona para `https://warningbypass.com`
- ✅ `https://www.warningbypass.com` → funciona (ou redireciona)

### Passo 8.4: Verificar Headers de Segurança

No terminal:

```bash
curl -I https://warningbypass.com
```

Deve mostrar headers como:
- ✅ `Strict-Transport-Security`
- ✅ `Content-Security-Policy`
- ✅ `X-Frame-Options: DENY`

### Passo 8.5: Verificar no Painel

No painel do Vercel:
1. Vá em **Deployments**
2. Verifique se último deploy está **Ready**
3. Clique no deploy para ver logs
4. Verifique se não há erros

---

## 🎯 Comandos Úteis do Vercel CLI

```bash
# Ver informações do projeto
vercel ls

# Ver logs de um deploy
vercel logs

# Remover deploy
vercel remove

# Ver informações da conta
vercel whoami

# Fazer logout
vercel logout

# Deploy para preview
vercel

# Deploy para produção
vercel --prod

# Ver variáveis de ambiente
vercel env ls

# Adicionar variável via CLI
vercel env add VITE_APP_NAME production
```

---

## 🆘 Problemas Comuns e Soluções

### ❌ Erro: "Command not found: vercel"

**Solução:**
```bash
npm install -g vercel
```

### ❌ Erro: "Not authenticated"

**Solução:**
```bash
vercel login
```

### ❌ Erro: "Build failed"

**Solução:**
1. Teste build localmente:
   ```bash
   npm run build
   ```
2. Verifique erros
3. Corrija e tente novamente

### ❌ Domínio não funciona

**Solução:**
1. Verifique DNS no registrador
2. Aguarde propagação (até 48h)
3. Verifique status no Vercel
4. Limpe cache DNS: `ipconfig /flushdns` (Windows)

### ❌ SSL não funciona

**Solução:**
1. Aguarde até 24h para emissão automática
2. Verifique se DNS está correto
3. Entre em contato com suporte Vercel

---

## ✅ Checklist Final

- [ ] Conta no Vercel criada
- [ ] Vercel CLI instalado
- [ ] Login realizado
- [ ] Projeto conectado
- [ ] Variáveis de ambiente configuradas
- [ ] Deploy realizado com sucesso
- [ ] Domínio warningbypass.com adicionado
- [ ] DNS configurado
- [ ] Site acessível em https://warningbypass.com
- [ ] SSL funcionando
- [ ] Redirecionamentos funcionando

---

## 📞 Suporte

- **Documentação Vercel:** https://vercel.com/docs
- **Suporte Vercel:** https://vercel.com/support
- **Status Vercel:** https://www.vercel-status.com
- **Comunidade:** https://github.com/vercel/vercel/discussions

---

**Última atualização:** 2024  
**Versão do Vercel CLI:** 28.x+

