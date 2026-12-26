"""대본 lines.json 을 이 PC 안의 무료 목소리(Supertonic)로 읽어 out/<영상>/NN.wav 로 만든다. 글이 같으면 건너뛴다."""
import json, sys, hashlib, wave
from pathlib import Path
from supertonic import TTS
R = Path(__file__).resolve().parent; L = json.loads((R / 'lines.json').read_text(encoding='utf-8')); V = {'student': 'F1', 'teacher': 'F3'}
tts = TTS(auto_download=True); only = sys.argv[1:] or list(L)
for k in only:
    st = tts.get_voice_style(voice_name=V[k]); D = R / 'out' / k; D.mkdir(parents=True, exist_ok=True); durs = []
    for i, x in enumerate(L[k]):
        f, h = D / f'{i:02d}.wav', D / f'{i:02d}.txt'; key = V[k] + x[1]
        if not (f.exists() and h.exists() and h.read_text(encoding='utf-8') == key):
            w, _ = tts.synthesize(x[1], voice_style=st, lang='ko'); tts.save_audio(w, str(f)); h.write_text(key, encoding='utf-8')
        with wave.open(str(f)) as a: durs.append(round(a.getnframes() / a.getframerate(), 2))
    (D / 'durs.json').write_text(json.dumps(durs)); print(k, len(durs), '줄', round(sum(durs)), '초')
