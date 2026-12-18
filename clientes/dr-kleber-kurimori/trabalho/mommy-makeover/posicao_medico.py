"""Mede onde o Dr. está (centro horizontal do rosto, pelo tom de pele) em vários pontos de cada
palavra-chave e salva posicoes.json. Rodar de novo se mudar o vídeo ou as chaves."""
import json, subprocess, sys
import numpy as np
VIDEO = "clientes/dr-kleber-kurimori/originais/mommy-makeover.mp4"
inicios = json.loads(sys.argv[1])
W, H = 480, 270
def centro(t):
    raw = subprocess.run(["ffmpeg","-v","error","-ss",str(t),"-i",VIDEO,"-frames:v","1","-vf",f"scale={W}:{H}","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True,check=True).stdout
    img = np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(int)
    faixa = img[int(H*0.12):int(H*0.40)]            # altura do rosto
    r, g, b = faixa[:, :, 0], faixa[:, :, 1], faixa[:, :, 2]
    pele = (r > 110) & (r > g + 15) & (r > b + 25)   # tom de pele (o fundo é verde e escuro)
    col = pele.mean(axis=0) > 0.25
    # maior trecho contínuo de colunas "camisa"
    melhor, ini = (0, 0, 0), None
    for x, v in enumerate(list(col) + [False]):
        if v and ini is None: ini = x
        if not v and ini is not None:
            if x - ini > melhor[0]: melhor = (x - ini, ini, x)
            ini = None
    xs = np.array([melhor[1], melhor[2]])
    return float((xs.min()+xs.max())/2 / W * 1920)
out = []
for t in inicios:
    cs = [centro(t + d) for d in (0.3, 1.2, 2.4)]
    out.append(round(float(np.median(cs))))
json.dump(out, open("clientes/dr-kleber-kurimori/trabalho/mommy-makeover/posicoes.json","w"))
print(out)
