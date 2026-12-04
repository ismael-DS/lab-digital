# Ligar o formulário do site à planilha

Leva uns 10 minutos e é feito uma vez só, com a conta Google do coletivo.

1. No Google Drive, crie uma planilha nova chamada **Lab Digital · Inscrições**.
2. Na planilha, abra **Extensões > Apps Script**.
3. Apague o que estiver no editor, cole todo o conteúdo do arquivo `Codigo.gs` e salve (ícone de disquete).
4. Clique em **Implantar > Nova implantação**.
   - Em "Selecionar tipo", escolha **App da Web**.
   - Executar como: **Eu**.
   - Quem pode acessar: **Qualquer pessoa**.
   - Clique em **Implantar** e autorize com a conta do coletivo. O Google vai avisar que o app não é verificado: clique em "Avançado" e continue, porque o app é de vocês.
5. Copie o **URL do app da Web** (termina em `/exec`).
6. No site, abra `lib/config.ts` e cole esse URL em `FORM_ENDPOINT`, entre as aspas. Depois gere o site de novo (`npm run build`) e suba a pasta `out` na Cloudflare.

Cada inscrição vira uma linha na aba **Inscrições**. Essa planilha pode ser a mesma que o Pedro usa para o acompanhamento, numa aba separada.

Sobre os dados: o formulário pede só o necessário (faixa de idade em vez de data de nascimento) e exige consentimento. Restrinja o acesso à planilha a quem cuida da operação.
