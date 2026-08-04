# public/audio/

放置 13 段配音文件，命名规范：

```
s00.mp3 ~ s12.mp3
```

每段时长参考 `src/timeline.json`。

## 推荐生成方式

```bash
# Edge TTS（rate=-15% 让语音更稳重）
for sid in s00 s01 s02 ... s12; do
  edge-tts --voice zh-CN-YunyangNeural \
    --rate=-15% \
    --text "$text" \
    --write-media ${sid}.mp3
done
```

## 注意

音频文件不进 git（项目所有方各自的配音资产）。
每个用本项目的人需要自己准备 13 段配音。