# 🚀 Como Hospedar no Vercel com Domínio Próprio

Guia passo a passo para hospedar seu site no Vercel e usar seu próprio domínio.

## 📋 Pré-requisitos

- ✅ Conta no [Vercel](https://vercel.com) (gratuita)
- ✅ Domínio registrado (ex: `seudominio.com`)
- ✅ Projeto pronto para deploy
- ✅ Node.js instalado (para usar CLI)

---

## 🎯 Passo 1: Fazer Deploy no Vercel

### Opção A: Via GitHub (Mais Fácil) ⭐

1. **Conecte seu repositório**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em **Add New** > **Project**
   - Conecte seu repositório GitHub
   - Selecione o projeto

2. **Configure o projeto**
   - **Project Name:** escolha um nome (ex: `warningbypass`)
   - **Framework Preset:** Vite (detecta automaticamente)
   - **Root Directory:** `./` (deixe padrão)
   - Clique em **Deploy**

3. **Aguarde o deploy**
   - O Vercel fará o build automaticamente
   - Você receberá uma URL: `https://seu-projeto.vercel.app`

### Opção B: Via CLI

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Fazer login
vercel login

# 3. Deploy
vercel

# 4. Deploy para produção
vercel --prod
```

---

## 🌐 Passo 2: Adicionar Domínio no Vercel

1. **Acesse o projeto no Vercel**
   - Vá para [vercel.com/dashboard](https://vercel.com/dashboard)
   - Clique no seu projeto

2. **Adicione o domínio**
   - Vá em **Settings** > **Domains**
   - Clique em **Add Domain**
   - Digite seu domínio: `seudominio.com`
   - Clique em **Add**

3. **Adicione www (opcional)**
   - Clique em **Add Domain** novamente
   - Digite: `www.seudominio.com`
   - Clique em **Add**

---

## ⚙️ Passo 3: Configurar DNS

O Vercel mostrará instruções de DNS. Você tem 2 opções:

### Opção A: Nameservers (Mais Fácil) ⭐ RECOMENDADO

1. **Copie os nameservers do Vercel**
   - Eles aparecerão no painel, algo como:
     ```
     ns1.vercel-dns.com
     ns2.vercel-dns.com
     ```

2. **Configure no seu registrador de domínio**
   - Acesse onde você comprou o domínio (Namecheap, GoDaddy, etc.)
   - Vá em **DNS Settings** ou **Nameservers**
   - Altere para **Custom Nameservers**
   - Cole os nameservers do Vercel
   - Salve

3. **Pronto!** ✅
   - O Vercel gerencia tudo automaticamente
   - Não precisa configurar registros DNS manualmente

### Opção B: Registros DNS Manuais

Se preferir manter os nameservers do seu registrador:

1. **No painel do Vercel**, copie os registros DNS fornecidos

2. **No seu registrador**, adicione:

   **Para o domínio principal:**
   ```
   Tipo: A
   Nome: @
   Valor: 76.76.21.21
   TTL: Auto
   ```

   **Para www:**
   ```
   Tipo: CNAME
   Nome: www
   Valor: cname.vercel-dns.com
   TTL: Auto
   ```

3. **Salve** as alterações

---

## ⏳ Passo 4: Aguardar Propagação DNS

- ⏱️ **Tempo:** 1 hora a 48 horas
- ✅ **Normalmente:** 1-2 horas
- 🔍 **Verifique:** No painel do Vercel, o status mudará de "Pending" para "Valid"

**Dica:** Você pode verificar a propagação em:
- [whatsmydns.net](https://www.whatsmydns.net)
- Digite seu domínio e veja se já está propagado

---

## 🔒 Passo 5: SSL Automático

O Vercel emite certificados SSL **automaticamente** e **gratuitamente**:

- ✅ Certificado válido para seu domínio
- ✅ HTTPS funcionando automaticamente
- ✅ Renovação automática
- ✅ Não precisa fazer nada!

Aguarde até 24 horas após o DNS estar "Valid" para o certificado ser emitido.

---

## ⚙️ Passo 6: Configurar Variáveis de Ambiente

Se seu projeto precisa de variáveis de ambiente (como Supabase):

1. No painel do Vercel: **Settings** > **Environment Variables**

2. Adicione as variáveis necessárias:
   ```
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua_chave_aqui
   VITE_APP_URL=https://seudominio.com
   ```

3. **IMPORTANTE:** Após adicionar variáveis, faça um novo deploy:
   - Vá em **Deployments**
   - Clique nos **3 pontinhos** do último deploy
   - Clique em **Redeploy**

---

## ✅ Passo 7: Verificar se Está Funcionando

1. **Acesse seu domínio**
   - Abra: `https://seudominio.com`
   - Deve carregar seu site

2. **Verifique HTTPS**
   - Deve ter um **cadeado verde** na barra de endereço
   - Clique no cadeado para ver o certificado

3. **Teste redirecionamentos**
   - `http://seudominio.com` → deve redirecionar para `https://seudominio.com`
   - `http://www.seudominio.com` → deve redirecionar para HTTPS

---

## 🎉 Pronto!

Seu site está online em: **https://seudominio.com**

### O que você tem agora:

- ✅ Site hospedado no Vercel
- ✅ Domínio próprio funcionando
- ✅ SSL/HTTPS automático e gratuito
- ✅ Deploy automático (a cada push no GitHub)
- ✅ CDN global (site rápido no mundo todo)
- ✅ Escala automática

---

## 🔄 Deploy Automático

Se conectou via GitHub, cada vez que você fizer `git push`:

1. O Vercel detecta automaticamente
2. Faz o build
3. Faz deploy automaticamente
4. Seu site atualiza sozinho! 🚀

---

## 🆘 Problemas Comuns

### ❌ Domínio não funciona

**Solução:**
1. Verifique se DNS está configurado corretamente
2. Aguarde propagação (pode levar até 48h)
3. Limpe cache DNS: `ipconfig /flushdns` (Windows)

### ❌ SSL não funciona

**Solução:**
1. Aguarde até 24h após DNS estar "Valid"
2. Verifique se DNS está correto
3. Entre em contato com suporte Vercel se necessário

### ❌ Site não atualiza

**Solução:**
1. Verifique se fez push para o GitHub
2. Verifique logs de deploy no Vercel
3. Faça deploy manual: `vercel --prod`

---

## 📞 Precisa de Ajuda?

- **Documentação Vercel:** [vercel.com/docs](https://vercel.com/docs)
- **Suporte Vercel:** [vercel.com/support](https://vercel.com/support)
- **Status do Vercel:** [vercel-status.com](https://www.vercel-status.com)

---

## 📚 Documentação Adicional

Para mais detalhes, consulte:
- [GUIA-VERCEL.md](GUIA-VERCEL.md) - Guia completo passo a passo
- [DOMAIN-SETUP.md](DOMAIN-SETUP.md) - Configuração detalhada de DNS
- [SETUP-COMPLETO.md](SETUP-COMPLETO.md) - Setup completo do zero

---

**Última atualização:** 2024  
**Plataforma:** Vercel  
**Status:** ✅ Pronto para Produção

