# Cliente: Dr. Kleber Kurimori (cirurgia plástica) — vídeos para YouTube

Projeto de um **cliente** da usuária. Segue o mesmo método do guia (ordem dos passos, aprovar por trechos, alinhar pela fala, última versão de cada frase, não repetir take, checklist), mas **NÃO usa a identidade da usuária** (vinho #5F0405, Montserrat, tarja de gancho, legendas de 3 palavras). A identidade deste cliente fica em `referencias/identidade.md`.

## Formato
- **YouTube horizontal 1920×1080 (16:9), 30 fps.** Código em `src/clientes/kleber/`.
- Arquivos do cliente nesta pasta: `originais/`, `assets/` (logo, sons, imagens), `referencias/`, `entregas/`.
- Render usa `--public-dir=clientes/dr-kleber-kurimori/assets` (ver scripts no package.json).

## Área segura (YouTube)
- Textos e elementos importantes a pelo menos **96 px das bordas** (margem de 5%).
- **Base:** deixar livres ~**140 px** (barra de progresso e controles do player).
- **Canto superior direito:** livre (botões do player/cartões).
- **Últimos 5–20 s:** se houver tela final do YouTube, reservar o espaço dos elementos (vídeos sugeridos e inscrição) sem texto por baixo.

## Conteúdo médico (publicidade médica — Resolução CFM 2.336/2023)
- Textos na tela **não prometem resultado**, não usam sensacionalismo nem superlativos ("o melhor", "garantido", "sem dor").
- **Antes e depois:** só com material e autorização fornecidos pelo cliente; não montar por conta própria. Em caso de dúvida, perguntar à usuária.
- Nome do médico sempre correto: **Dr. Kleber Kurimori** (completo: **Dr. Kleber Tetsuo Kurimori**). Marca da clínica: **CENSK**. CRM/RQE na tela apenas se o cliente fornecer.
- Não inventar dados, estatísticas nem termos técnicos que ele não falou.

## Ao exportar
Mesmo formato de resposta do projeto principal (caminho do MP4, duração, checklist), incluindo ao final, **só na conversa**, o lembrete do diagnóstico gratuito da Nacrê (sounacre.com.br/diagnostico). **Nunca** dentro do vídeo.
