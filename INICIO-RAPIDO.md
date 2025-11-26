# ⚡ Início Rápido - Configurar Vercel em 5 Minutos

## 🎯 Objetivo

Configurar o Vercel e fazer deploy do **warningbypass.com** o mais rápido possível.

## 📋 Pré-requisitos Rápidos

- ✅ Conta no Vercel (crie em: https://vercel.com)
- ✅ Node.js instalado
- ✅ Projeto na pasta atual

## 🚀 Passos Rápidos

### 1. Instalar Vercel CLI (1 minuto)

```bash
npm install -g vercel
```

### 2. Fazer Login (1 minuto)

```bash
vercel login
```

Uma janela do navegador abrirá. Clique em **Authorize**.

### 3. Deploy (2 minutos)

```bash
# Navegue até a pasta do projeto
cd C:\Users\user\Downloads\warningwebsite-main

# Faça o deploy
vercel --prod
```

Responda as perguntas:
- **Project name:** `warningbypass` (pressione Enter)
- **Directory:** `./` (pressione Enter)
- **Override settings:** `n` (pressione Enter)

### 4. Configurar Variáveis (1 minuto)

1. Acesse: https://vercel.com/dashboard
2. Clique no projeto **warningbypass**
3. Vá em **Settings** > **Environment Variables**
4. Adicione:

```
VITE_SUPABASE_URL = https://knsuygwxuoqbkdpzdcqd.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtuc3V5Z3d4dW9xYmtkcHpkY3FkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDExNjcsImV4cCI6MjA3MDY3NzE2N30.BoanuIdIIdZJKxunsQfwA9MWCJg6DUYyD_O91QFEqo4
VITE_APP_NAME = WarningBypass
VITE_APP_URL = https://warningbypass.com
VITE_ENVIRONMENT = production
```

5. Marque todas as opções (Production, Preview, Development)
6. Clique em **Save** para cada uma

### 5. Redeploy (30 segundos)

No painel do Vercel:
1. Vá em **Deployments**
2. Clique nos **3 pontinhos** do último deploy
3. Clique em **Redeploy**

## ✅ Pronto!

Seu site estará online em: **https://warningbypass-xxxxx.vercel.app**

## 🌐 Configurar Domínio warningbypass.com

Para usar o domínio personalizado:

1. No Vercel: **Settings** > **Domains**
2. Clique em **Add Domain**
3. Digite: `warningbypass.com`
4. Configure DNS conforme instruções
5. Aguarde 1-48h para propagação

**Guia completo:** [GUIA-VERCEL.md](GUIA-VERCEL.md) seção 7

## 📚 Mais Informações

- **Guia Completo:** [GUIA-VERCEL.md](GUIA-VERCEL.md)
- **Configurar Domínio:** [DOMAIN-SETUP.md](DOMAIN-SETUP.md)
- **Monitoramento:** [MONITORING.md](MONITORING.md)

---

**Tempo total:** ~5 minutos  
**Dificuldade:** ⭐ Fácil

