# 🔧 Solução: Erro ao Conectar com Discord

## ❌ Problema

Ao tentar fazer login com Discord, aparece o erro:
```
DNS_PROBE_POSSIBLE
knsuygwxuoqbkdpzdcqd.supabase.co's DNS address could not be found
```

## 🔍 Causa

O projeto Supabase configurado no código pode ter sido:
- ❌ Deletado ou pausado
- ❌ URL incorreto
- ❌ Projeto não existe mais

## ✅ Solução

### Passo 1: Verificar/Criar Projeto no Supabase

1. Acesse [https://supabase.com](https://supabase.com)
2. Faça login na sua conta
3. Verifique se o projeto `knsuygwxuoqbkdpzdcqd` ainda existe
   - Se **NÃO existir**, crie um novo projeto
   - Se **existir**, verifique se está ativo (não pausado)

### Passo 2: Obter Credenciais do Supabase

1. No painel do Supabase, vá em **Settings** > **API**
2. Copie:
   - **Project URL** (exemplo: `https://xxxxx.supabase.co`)
   - **anon/public key** (chave pública)

### Passo 3: Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://seu-projeto-novo.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_aqui

# Application Configuration
VITE_APP_NAME=WarningBypass
VITE_APP_URL=http://localhost:8080

# Discord OAuth
VITE_DISCORD_REDIRECT_URI=http://localhost:8080/auth/callback
```

**⚠️ IMPORTANTE:** Substitua `seu-projeto-novo` e `sua_chave_anonima_aqui` pelos valores reais do seu projeto Supabase.

### Passo 4: Configurar Discord OAuth no Supabase

1. No painel do Supabase, vá em **Authentication** > **Providers**
2. Encontre **Discord** e clique para configurar
3. Você precisará:
   - **Client ID** do Discord (obtenha em [Discord Developer Portal](https://discord.com/developers/applications))
   - **Client Secret** do Discord
4. Configure a **Redirect URL** no Discord Developer Portal:
   ```
   https://seu-projeto.supabase.co/auth/v1/callback
   ```
5. Salve as configurações

### Passo 5: Reiniciar o Servidor de Desenvolvimento

```bash
# Pare o servidor (Ctrl+C)
# Inicie novamente
npm run dev
```

### Passo 6: Testar

1. Acesse `http://localhost:8080`
2. Tente fazer login com Discord
3. Deve funcionar agora! ✅

## 🆘 Problemas Comuns

### Erro: "Discord provider not enabled"
- **Solução:** Habilite o provider Discord em Authentication > Providers no Supabase

### Erro: "Invalid redirect URI"
- **Solução:** Verifique se a URL de redirecionamento no Discord Developer Portal está correta:
  - Deve ser: `https://seu-projeto.supabase.co/auth/v1/callback`

### Erro: "Project not found"
- **Solução:** Verifique se o URL do Supabase no `.env.local` está correto

### Erro: "DNS_PROBE_POSSIBLE"
- **Solução:** O projeto Supabase foi deletado ou pausado. Crie um novo projeto.

## 📝 Checklist

- [ ] Projeto Supabase criado e ativo
- [ ] Credenciais copiadas (URL e ANON KEY)
- [ ] Arquivo `.env.local` criado com credenciais corretas
- [ ] Discord OAuth configurado no Supabase
- [ ] Redirect URL configurada no Discord Developer Portal
- [ ] Servidor reiniciado
- [ ] Teste de login realizado

## 🔗 Links Úteis

- [Supabase Dashboard](https://supabase.com/dashboard)
- [Discord Developer Portal](https://discord.com/developers/applications)
- [Documentação Supabase Auth](https://supabase.com/docs/guides/auth)

---

**Última atualização:** 2024

