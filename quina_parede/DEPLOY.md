# Deploy no Vercel

## Passos para Deploy

1. **Conecte seu repositório GitHub/GitLab/Bitbucket à Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe seu repositório

2. **Configurações do Projeto**
   - Framework Preset: **Next.js**
   - Build Command: `npm run build` (já configurado)
   - Output Directory: `.next` (padrão do Next.js)
   - Install Command: `npm install` (já configurado)

3. **Variáveis de Ambiente**
   - Não são necessárias variáveis de ambiente para este projeto MVP

4. **Deploy**
   - Clique em "Deploy"
   - A Vercel fará o build automaticamente
   - O projeto estará disponível em uma URL única

## Comandos Locais

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar build de produção localmente
npm start
```

## Estrutura do Projeto

- `/app` - Páginas e rotas do Next.js
- `/components` - Componentes reutilizáveis (se necessário)
- `/data` - Base de dados de filmes
- `/lib` - Lógica de negócio (matching de filmes)
- `/public` - Arquivos estáticos

## Notas

- O projeto está configurado para usar TypeScript
- Tailwind CSS está configurado para estilização
- Framer Motion está incluído para animações
- Todas as imagens de pôsteres usam URLs do TMDB (podem não carregar offline)


