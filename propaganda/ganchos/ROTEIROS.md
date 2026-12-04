# Vídeos com ganchos virais: AZOR Optimization

Quatro vídeos 9:16 (1080×1920). Cada um copia a estrutura de gancho de um reel de referência e usa as gravações reais do app (a versão nova com Boost Extremo).

| Vídeo | Gancho copiado | O que acontece | Duração |
|---|---|---|---|
| `videos/1_mergulho.mp4` | Drone mergulhando na chaminé: começa com uma imagem impressionante, escurece, vem a luz e aparece o produto | "Fui ver por que meu PC tava lento". A câmera mergulha dentro do PC ilustrado, até a bomba do water cooler; tudo fica escuro e um ponto de luz vira o botão BOOST de verdade. Depois vêm o tour rápido (Raio-X, Modo Turbo, Jogos, Mouse, BIOS), o clique, o progresso e "108 ajustes em 19 segundos". | 18,6 s |
| `videos/2_o_que_e_isso.mp4` | "WHAT IS THIS 😳": legenda curiosa no estilo Snapchat, fumaça cobrindo a tela e revelação | A animação do Boost em andamento, filmada "na mão", com a faixa "O QUE É ISSO 😳". A fumaça sobe, cobre tudo e abre em "PC otimizado": "É o AZOR. 108 ajustes em 19 segundos". | 15,8 s |
| `videos/3_ainda_bem_que_pausei.mp4` | "Thank god I paused 😮‍💨": gravação de tela de um vídeo tenso; a pessoa sai para a troca de apps e abre outra coisa | Um reel de jogo travando (FPS caindo de 144 para 31, ping subindo, inimigo chegando). A pessoa pausa, vai para a troca de apps, passa pela Calculadora e pelo Navegador e abre o AZOR. Depois vêm o Boost Extremo e "Agora sim. Pode dar play." | 16,6 s |
| `videos/4_pergunta.mp4` | "Every great hook creates a question": o gancho é uma pergunta que só se responde no final, com palavras aparecendo uma a uma e vídeos pequenos em cima | Narração (voz Alex): "Por que o seu PC trava no meio do jogo, mesmo com peça boa?". A pergunta fica no topo até a resposta, passando pela nota 47/100 do Raio-X. A resposta mostra o que o AZOR faz e termina em "108 ajustes em 19 segundos. Link na bio." | 28,7 s |

## Legendas sugeridas

1. **Mergulho:** "Fui atrás do motivo do meu PC estar lento 👀 #pcgamer #fps #otimizacao #windows"
2. **O que é isso:** "O que é isso? 😳 (é o meu PC sendo otimizado) #pcgamer #fps #setup"
3. **Ainda bem que pausei:** "Ainda bem que eu pausei 😮‍💨 #pcgamer #fps #delay #fortnite"
4. **Pergunta:** "Por que o PC trava mesmo com peça boa? A resposta está no final 👇 #pcgamer #fps #windows11"

## Dicas para postar

- **Áudio:** os vídeos 1 a 3 têm só som leve, como os reels de referência. Se quiser, coloque um áudio em alta pelo próprio TikTok ou Instagram com o volume baixo, para ganhar alcance. No 4, a narração precisa ficar alta.
- **Capa:** escolha um quadro da primeira metade (o mergulho, a faixa "O QUE É ISSO" ou o FPS caindo), não o final.
- **Ordem:** comece pelo 3 ou pelo 1, que têm os ganchos mais fortes nos primeiros 2 segundos.

## Cuidados

- **Os números de resultado** (108 ajustes, 19 s, 93 aplicados, 228 MB liberados, nota 47/100) são da sua própria gravação e aparecem como "Gravação real do AZOR · neste PC".
- **O jogo do vídeo 3 é uma ilustração.** O rodapé avisa "jogo ilustrativo", e o vídeo não mostra FPS depois do Boost, para não prometer um número.
- **Dos reels de referência**, usei só a estrutura do gancho. Nenhuma imagem nem áudio deles entra nos vídeos.

## Fontes

`fonte/` tem os arquivos dos 4 vídeos:

- `h1.html` a `h4.html`: as páginas dos vídeos.
- `hooks.js`: as gravações reais, as legendas no estilo nativo e a faixa do Snapchat.
- `make_vo2.py` e `h4_script.json`: a narração do vídeo 4.

As gravações do app são lidas como quadros, a 30 por segundo, de `foot/A/` (o vídeo de 20 s) e `foot/B/` (o de 6 s), recortados em 1080×1090 a partir de y = 410.
