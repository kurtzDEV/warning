# 🚀 Deploy WarningBypass - Guia Rápido

> 📖 **Para um guia completo passo a passo, consulte:** [GUIA-VERCEL.md](GUIA-VERCEL.md)

## Deploy no Vercel em 3 Passos

### 1️⃣ Preparação
```bash
npm install
npm run build
```

### 2️⃣ Deploy via CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### 3️⃣ Configurar Variáveis de Ambiente
No painel do Vercel (Settings > Environment Variables), adicione:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_APP_NAME=WarningBypass`
- `VITE_APP_URL=https://warningbypass.com`

## 🔒 Segurança Configurada

✅ Headers de segurança completos
✅ SSL/HTTPS forçado
✅ Rate limiting ativo
✅ Bot protection
✅ DDoS protection
✅ CORS configurado
✅ CSP restritivo

## 📚 Documentação Completa

Para mais detalhes, consulte:
- `DEPLOY.md` - Guia completo de deploy
- `SECURITY.md` - Medidas de segurança
- `vercel-security.json` - Configurações de segurança

## 🌐 URL de Produção

**https://warningbypass.com**

> ⚡ Configure o domínio personalizado seguindo: [GUIA-VERCEL.md](GUIA-VERCEL.md) seção 7

---

**Nome do Projeto:** warningbypass  
**Plataforma:** Vercel  
**Framework:** Vite + React

