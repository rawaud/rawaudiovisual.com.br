# Identidade visual: Dr. Kleber Kurimori (YouTube)

Base: feed do Instagram **@censk.dourados** (CENSK, Centro de Especialidades Nélio Shigueru Kurimori). Prints em `referencias/prints/` (feed e perfil).

**Sobre a clínica:** Centro de Especialidades Nelio Shigueru Kurimori, em Dourados (MS) e região desde 1992. Áreas: cirurgia plástica, ginecologia e obstetrícia, oftalmologia e psicologia. Site: www.censk.com.br.
Nome completo usado na marca: **Dr. Kleber Tetsuo Kurimori**, cirurgião plástico (estética, reparadora e reconstrução craniomaxilofacial).

## 1. Paleta (tirada do feed)
- **Azul-marinho:** `#072052` (fundo principal dos cards)
- **Azul profundo:** `#020D21` (degradê e sombras)
- **Dourado/areia:** `#D9AE7C` (destaques, nome do médico, arcos)
- **Branco:** `#FFFFFF` (textos sobre o azul)

## 2. Fontes
- **Provisória: Poppins** (Google Fonts, parecida) até chegarem os arquivos da Mont.
- **Mont** (Fontfabric), a mesma dos vídeos da CENSK. Não é do Google Fonts: usar os arquivos da fonte enviados pela clínica, em `assets/fontes/` (a receber).
- Hierarquia pelo peso: palavras-chave em Mont Bold/Heavy; textos de apoio em Mont Regular/Light.

## 3. Texto na tela
- **Sem legenda** (vídeo de YouTube).
- **Mais palavras-chave na tela:** termos importantes da fala aparecem como destaque no momento em que ele fala, sempre dentro da área segura e sem tapar o rosto.
- Cores: branco sobre o vídeo, dourado `#D9AE7C` para o destaque; azul-marinho `#072052` como apoio (tarjas/fundos).

### Estilo de palavra-chave escolhido: opção A (editorial)
- Frase de apoio fina (peso 300) em azul-marinho `#072052` + palavra-chave grande (peso 800) em dourado `#D9AE7C`, com linha dourada fina embaixo.
- Direto sobre o vídeo, no lado livre do quadro (o médico fica do outro lado), dentro da área segura.
- Entra com fade e leve subida; a linha dourada cresce em seguida.
- Atenção: sobre fundo escuro, trocar o apoio azul por branco (testar no quadro parado com o vídeo real).
- Código: `src/clientes/kleber/PreviaPalavraChave.tsx` (opção A).

## 4. Ritmo: a definir
## 5. Som: a definir
## 6. Tom de voz: a definir
## 7. Logo / assinatura
- Logo CENSK: letras serifadas finas com "CENTRO DE ESPECIALIDADES / NELIO SHIGUERU KURIMORI" embaixo. No perfil aparece preto sobre branco; nos posts, claro (branco/dourado) sobre o azul.
- Arquivo em alta (PNG transparente): a receber. Não recriar o logo à mão.
