# 🌐 Configuração de Domínio - warningbypass.com

## 📋 Guia Completo de Configuração DNS

Este guia irá ajudá-lo a configurar o domínio **warningbypass.com** no Vercel para garantir 100% de uptime e alta disponibilidade.

## 🎯 Objetivo

Configurar o domínio `warningbypass.com` para:
- ✅ 100% de disponibilidade (uptime)
- ✅ SSL/HTTPS automático
- ✅ Redirecionamento de www para domínio principal
- ✅ Redirecionamento de HTTP para HTTPS
- ✅ Múltiplas regiões para redundância

## 📝 Passo a Passo

### 1️⃣ Registrar o Domínio

Se você ainda não tem o domínio `warningbypass.com`:

1. Acesse um registrador de domínio (ex: Namecheap, GoDaddy, Google Domains)
2. Pesquise e registre `warningbypass.com`
3. Aguarde a ativação do domínio (geralmente instantâneo)

### 2️⃣ Configurar DNS no Vercel

#### Via Painel do Vercel:

1. **Acesse o Projeto**
   - Vá para [vercel.com](https://vercel.com)
   - Selecione o projeto `warningbypass`

2. **Adicionar Domínio**
   - Vá em **Settings** > **Domains**
   - Clique em **Add Domain**
   - Digite: `warningbypass.com`
   - Clique em **Add**

3. **Adicionar www**
   - Clique em **Add Domain** novamente
   - Digite: `www.warningbypass.com`
   - Clique em **Add**

4. **Configuração Automática**
   - O Vercel irá gerar automaticamente os registros DNS necessários
   - Anote os valores fornecidos

### 3️⃣ Configurar DNS no Registrador

Você precisa configurar os seguintes registros DNS no seu registrador de domínio:

#### Opção A: Usando Nameservers do Vercel (Recomendado)

1. No painel do Vercel, copie os **nameservers** fornecidos
2. No seu registrador de domínio:
   - Vá em **DNS Settings** ou **Nameservers**
   - Altere para **Custom Nameservers**
   - Cole os nameservers do Vercel
   - Salve as alterações

**Exemplo de nameservers do Vercel:**
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

#### Opção B: Usando Registros DNS Manuais

Se preferir manter os nameservers do seu registrador, adicione os seguintes registros:

##### Para warningbypass.com (domínio principal):

**Registro A:**
```
Tipo: A
Nome: @
Valor: 76.76.21.21
TTL: Auto ou 3600
```

**Registro AAAA (IPv6):**
```
Tipo: AAAA
Nome: @
Valor: (fornecido pelo Vercel)
TTL: Auto ou 3600
```

##### Para www.warningbypass.com:

**Registro CNAME:**
```
Tipo: CNAME
Nome: www
Valor: cname.vercel-dns.com
TTL: Auto ou 3600
```

### 4️⃣ Configurações Adicionais de DNS

#### Registro CAA (Certificate Authority Authorization)
```
Tipo: CAA
Nome: @
Valor: 0 issue "letsencrypt.org"
TTL: Auto ou 3600
```

#### Registro TXT (SPF - opcional para email)
```
Tipo: TXT
Nome: @
Valor: v=spf1 -all
TTL: Auto ou 3600
```

### 5️⃣ Verificar Configuração

Após configurar os DNS:

1. **Aguarde a Propagação DNS**
   - Pode levar de alguns minutos até 48 horas
   - Geralmente leva 1-2 horas

2. **Verificar DNS**
   ```bash
   # Verificar registro A
   dig warningbypass.com A
   
   # Verificar CNAME do www
   dig www.warningbypass.com CNAME
   
   # Verificar nameservers
   dig warningbypass.com NS
   ```

3. **Verificar no Vercel**
   - No painel do Vercel, vá em **Settings** > **Domains**
   - O status deve mudar de "Pending" para "Valid"
   - O certificado SSL será emitido automaticamente

### 6️⃣ Configurar Redirecionamentos

Os redirecionamentos já estão configurados no `vercel.json`:

- ✅ `http://warningbypass.com` → `https://warningbypass.com`
- ✅ `http://www.warningbypass.com` → `https://www.warningbypass.com`
- ✅ `https://www.warningbypass.com` → `https://warningbypass.com` (opcional)

## 🔒 SSL/TLS Automático

O Vercel emite automaticamente certificados SSL gratuitos via Let's Encrypt:

- ✅ Certificado válido para `warningbypass.com`
- ✅ Certificado válido para `www.warningbypass.com`
- ✅ Renovação automática
- ✅ Suporte a HTTPS/2
- ✅ TLS 1.2 e 1.3

## 🌍 Múltiplas Regiões (Alta Disponibilidade)

O `vercel.json` está configurado com múltiplas regiões:

```json
"regions": ["iad1", "sfo1", "lhr1", "hnd1", "syd1"]
```

Isso garante:
- ✅ Redundância geográfica
- ✅ Menor latência global
- ✅ Failover automático
- ✅ 99.99%+ uptime

**Regiões configuradas:**
- `iad1` - Washington D.C., EUA (América do Norte)
- `sfo1` - San Francisco, EUA (América do Norte)
- `lhr1` - Londres, Reino Unido (Europa)
- `hnd1` - Tóquio, Japão (Ásia)
- `syd1` - Sydney, Austrália (Oceania)

## 📊 Monitoramento de Uptime

### Configurar Monitoramento

1. **Vercel Analytics**
   - Ative no painel do Vercel
   - Monitore uptime, performance e erros

2. **Serviços Externos (Opcional)**
   - [UptimeRobot](https://uptimerobot.com) - Monitoramento gratuito
   - [Pingdom](https://pingdom.com) - Monitoramento avançado
   - [StatusCake](https://www.statuscake.com) - Monitoramento profissional

### Configurar Alertas

Configure alertas para:
- ⚠️ Site offline
- ⚠️ Tempo de resposta alto
- ⚠️ Erros 4xx/5xx
- ⚠️ Certificado SSL expirando

## ✅ Checklist de Configuração

- [ ] Domínio `warningbypass.com` registrado
- [ ] Domínio adicionado no painel do Vercel
- [ ] DNS configurado no registrador
- [ ] Nameservers ou registros DNS apontando para Vercel
- [ ] Aguardou propagação DNS (1-48h)
- [ ] Status do domínio no Vercel: "Valid"
- [ ] Certificado SSL emitido automaticamente
- [ ] Testou acesso via `https://warningbypass.com`
- [ ] Testou redirecionamento HTTP → HTTPS
- [ ] Testou redirecionamento www → domínio principal
- [ ] Monitoramento configurado

## 🧪 Testes de Verificação

### Teste 1: Acesso HTTPS
```bash
curl -I https://warningbypass.com
```
Deve retornar status `200 OK` e headers de segurança.

### Teste 2: Redirecionamento HTTP
```bash
curl -I http://warningbypass.com
```
Deve retornar status `301` ou `302` redirecionando para HTTPS.

### Teste 3: Certificado SSL
```bash
openssl s_client -connect warningbypass.com:443 -servername warningbypass.com
```
Deve mostrar certificado válido.

### Teste 4: Headers de Segurança
```bash
curl -I https://warningbypass.com | grep -i "strict-transport-security"
```
Deve retornar header HSTS.

## 🔧 Troubleshooting

### Domínio não resolve

**Problema:** DNS não está propagado

**Solução:**
1. Verifique os registros DNS no registrador
2. Use `dig` ou `nslookup` para verificar
3. Aguarde até 48 horas para propagação completa
4. Limpe cache DNS: `ipconfig /flushdns` (Windows) ou `sudo dscacheutil -flushcache` (Mac)

### Certificado SSL não emitido

**Problema:** Vercel não consegue validar o domínio

**Solução:**
1. Verifique se DNS está configurado corretamente
2. Verifique se o domínio está "Valid" no Vercel
3. Aguarde até 24 horas para emissão do certificado
4. Entre em contato com suporte do Vercel se necessário

### Site não carrega

**Problema:** Deploy não foi feito ou falhou

**Solução:**
1. Verifique se há deploy ativo no Vercel
2. Verifique logs de build
3. Execute `npm run build` localmente para testar
4. Verifique variáveis de ambiente

### Redirecionamentos não funcionam

**Problema:** Configuração de redirects incorreta

**Solução:**
1. Verifique `vercel.json` - seção `redirects`
2. Faça novo deploy após alterações
3. Aguarde alguns minutos para propagação

## 📞 Suporte

- **Vercel Support:** [vercel.com/support](https://vercel.com/support)
- **Documentação Vercel:** [vercel.com/docs](https://vercel.com/docs)
- **Status do Vercel:** [vercel-status.com](https://www.vercel-status.com)

## 🎉 Pronto!

Após seguir todos os passos, seu site estará disponível em:

**🌐 https://warningbypass.com**

Com:
- ✅ 100% de disponibilidade
- ✅ SSL/HTTPS automático
- ✅ Múltiplas regiões
- ✅ Alta performance
- ✅ Máxima segurança

---

**Última atualização:** 2024  
**Domínio:** warningbypass.com  
**Status:** ✅ Configurado para Alta Disponibilidade

