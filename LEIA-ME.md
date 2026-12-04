# Lab Digital · site

Site estático do Lab Digital (Next.js com exportação estática). Não tem banco nem login: o progresso de cada pessoa fica salvo no próprio celular, e o formulário de entrada grava numa planilha do Google.

## Antes de publicar: 4 trocas em `lib/config.ts`

| Campo | O que colocar |
| --- | --- |
| `GRUPO_URL` | Link de convite do grupo do WhatsApp do Lab |
| `FORM_ENDPOINT` | URL do Apps Script (veja `apps-script/LEIA-ME.md`). Vazio = formulário em modo de teste, não envia nada |
| `PERFIL_ARROBA` | O @ do perfil do Afropin no Instagram |
| `RODA_QUANDO` | Dia e horário da Roda de Produção, ex.: `Quinta, 20h` |

## Gerar o site

Precisa do Node.js 20 ou mais novo instalado.

```
npm install
npm run build
```

O site pronto fica na pasta `out`.

## Publicar na Cloudflare (sem Git)

1. Entre em dash.cloudflare.com.
2. Vá em **Workers & Pages > Create application > Pages > Upload assets** (ou "Fazer upload de ativos").
3. Dê o nome do projeto (ex.: `lab-digital`). Ele vira o endereço `lab-digital.pages.dev`.
4. Arraste a pasta `out` (ou o arquivo `site-para-publicar.zip`) e clique em **Deploy**.

Para atualizar depois: abra o projeto > **Create deployment** e arraste a nova pasta `out`.

## Escrever o conteúdo de uma aula

As aulas ficam em `lib/curriculo.ts`. Cada aula aceita um campo `conteudo` com os blocos do molde:

```ts
a('r1-1', 'roteiro', 1, 'O gancho: os 3 primeiros segundos', '…resumo…'),
```

vira

```ts
{
  ...a('r1-1', 'roteiro', 1, 'O gancho: os 3 primeiros segundos', '…resumo…'),
  conteudo: {
    gancho: 'Frase de abertura com um exemplo real.',
    passos: ['Primeiro passo', 'Segundo passo', 'Terceiro passo'],
    errado: 'Exemplo do jeito errado.',
    certo: 'Exemplo do jeito certo.',
    ferramenta: { nome: 'Canva', url: 'https://www.canva.com', prompt: 'Prompt opcional para copiar' },
    videoYoutubeId: 'ID do vídeo não listado (opcional)',
    treino: 'Exercício rápido (opcional)',
  },
},
```

Aula sem `conteudo` aparece como "em produção", com o resumo.

## Mapa dos arquivos

- `app/`: as páginas (entrada, boas-vindas, mapa, aula, missão, kit de bolso, progresso, álbum)
- `components/`: as telas e os cards colecionáveis
- `lib/curriculo.ts`: aulas, missões e trilhas
- `lib/progresso.ts`: progresso salvo no aparelho e link de progresso
- `apps-script/`: código e passo a passo da planilha de inscrições
