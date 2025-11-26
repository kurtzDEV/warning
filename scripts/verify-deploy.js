#!/usr/bin/env node

/**
 * Script de Verificação de Deploy - WarningBypass
 * Verifica se todas as configurações de segurança estão corretas antes do deploy
 */

const fs = require('fs');
const path = require('path');

console.log('🔒 Verificação de Deploy - WarningBypass\n');

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`),
  header: (msg) => console.log(`\n${colors.bold}${colors.blue}${msg}${colors.reset}`)
};

let errors = 0;
let warnings = 0;

// Verificações
const checks = {
  vercelConfig: () => {
    log.header('Verificando vercel.json...');
    
    try {
      const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
      
      if (vercelConfig.name === 'warningbypass') {
        log.success('Nome do projeto configurado corretamente');
      } else {
        log.error('Nome do projeto não está configurado como "warningbypass"');
        errors++;
      }
      
      if (vercelConfig.headers && vercelConfig.headers.length > 0) {
        const headers = vercelConfig.headers[0].headers;
        const requiredHeaders = [
          'X-Frame-Options',
          'X-Content-Type-Options',
          'Strict-Transport-Security',
          'Content-Security-Policy'
        ];
        
        requiredHeaders.forEach(header => {
          if (headers.find(h => h.key === header)) {
            log.success(`${header} configurado`);
          } else {
            log.error(`${header} não encontrado`);
            errors++;
          }
        });
      } else {
        log.error('Headers de segurança não configurados');
        errors++;
      }
    } catch (error) {
      log.error(`Erro ao ler vercel.json: ${error.message}`);
      errors++;
    }
  },

  packageJson: () => {
    log.header('Verificando package.json...');
    
    try {
      const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
      
      if (packageJson.name === 'warningbypass') {
        log.success('Nome do projeto no package.json correto');
      } else {
        log.warning('Nome do projeto no package.json diferente de "warningbypass"');
        warnings++;
      }
      
      if (packageJson.scripts && packageJson.scripts.build) {
        log.success('Script de build configurado');
      } else {
        log.error('Script de build não encontrado');
        errors++;
      }
    } catch (error) {
      log.error(`Erro ao ler package.json: ${error.message}`);
      errors++;
    }
  },

  securityFiles: () => {
    log.header('Verificando arquivos de segurança...');
    
    const requiredFiles = [
      'vercel.json',
      'vercel-security.json',
      'SECURITY.md',
      'DEPLOY.md',
      'src/lib/security.ts'
    ];
    
    requiredFiles.forEach(file => {
      if (fs.existsSync(file)) {
        log.success(`${file} encontrado`);
      } else {
        log.error(`${file} não encontrado`);
        errors++;
      }
    });
  },

  buildCheck: () => {
    log.header('Verificando se o build funciona...');
    
    try {
      const distExists = fs.existsSync('dist');
      if (distExists) {
        log.info('Diretório dist encontrado (build anterior)');
      } else {
        log.warning('Diretório dist não encontrado - execute "npm run build" antes do deploy');
        warnings++;
      }
    } catch (error) {
      log.warning('Não foi possível verificar o diretório dist');
      warnings++;
    }
  },

  envCheck: () => {
    log.header('Verificando variáveis de ambiente...');
    
    if (fs.existsSync('env.example')) {
      log.success('Arquivo env.example encontrado');
    } else {
      log.warning('Arquivo env.example não encontrado');
      warnings++;
    }
    
    log.info('Lembre-se de configurar as variáveis de ambiente no Vercel');
  }
};

// Executar todas as verificações
async function runDeployChecks() {
  try {
    Object.values(checks).forEach(check => {
      try {
        check();
      } catch (error) {
        log.error(`Erro na verificação: ${error.message}`);
        errors++;
      }
    });
    
    log.header('\n📊 Resumo da Verificação');
    console.log(`${colors.green}✅ Sucessos: ${Object.keys(checks).length - errors - warnings}${colors.reset}`);
    if (warnings > 0) {
      console.log(`${colors.yellow}⚠️  Avisos: ${warnings}${colors.reset}`);
    }
    if (errors > 0) {
      console.log(`${colors.red}❌ Erros: ${errors}${colors.reset}`);
      console.log(`\n${colors.red}Por favor, corrija os erros antes de fazer o deploy.${colors.reset}`);
      process.exit(1);
    } else {
      console.log(`\n${colors.green}${colors.bold}✅ Todas as verificações passaram! Pronto para deploy.${colors.reset}`);
      console.log(`\n${colors.blue}Próximos passos:${colors.reset}`);
      console.log('1. Configure as variáveis de ambiente no Vercel');
      console.log('2. Execute: vercel --prod');
      console.log('3. Verifique o deploy em: https://warningbypass.vercel.app');
    }
    
  } catch (error) {
    log.error(`Erro geral na verificação: ${error.message}`);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  runDeployChecks();
}

module.exports = { checks, runDeployChecks };

