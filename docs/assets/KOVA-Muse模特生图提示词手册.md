# KOVA 棚拍参考模特生图提示词手册（Muse / GPT / ComfyUI 通用交付版）

> 本文档可直接交付给执行方（`dot` / GPT / Muse / ComfyUI 操作员），用于批量生成 KOVA 虚拟试衣间的标准参考模特全身棚拍图。所有命名与参数与项目代码 `src/data/modelPresets.ts` 100% 对齐。

---

## 一、交付规格与硬性要求（务必先看）

1. **存放路径与文件命名（严格小写 + 连字符）**：
   - 存放目录：`public/images/models/`
   - 命名规则：`<body-hair-color>.jpg`（例如 `slim-slick-black.jpg`）
   - 接入方式：验收通过后，把文件名去掉 `.jpg` 的 key 加入 `src/data/modelPresets.ts` 中的 `AVAILABLE_MODEL_ASSETS` 集合即可自动生效。
2. **画幅与画质**：
   - 比例：**严格 `3:4` 竖图**（推荐分辨率 `1200×1600` 或 `1536×2048`）。
   - 格式：`JPG`（高质量 `88%–92%`，无明显涂抹与压缩块，单张建议 `250KB–700KB`）。
3. **虚拟试衣（Clothsy VTON）分割友好铁律**：
   - **全身完整入画**：单人成年女性、正正面平视（50mm 镜头无广角畸变），头顶留白约 `8%–10%`，脚底鞋底完整可见并留白约 `6%–8%`。
   - **自然放松站姿（A-Pose）**：双臂自然垂于身体两侧，**手臂与腰/躯干之间必须留出清晰缝隙**；双腿自然微开直立。严禁插兜、叉腰、抱臂、侧身、扭胯。
   - **统一贴身素色打底衣（关键）**：哑光纯白修身无 Logo 圆领短袖 T 恤 + 哑光深炭灰/纯黑高腰修身基础九分打底裤/紧身裤 + 极简黑色平底乐福鞋；**严禁穿宽松外套、裙子、围巾、首饰、包或墨镜**，确保 AI 试穿换装时干净识别体型轮廓与四肢边界。
   - **锁定影棚背景与光影**：统一纯浅冷白无缝影棚背景（接近 `#F4F4F4`），柔和均匀漫射顶光，仅脚底轻微自然柔影，无硬阴影、无胶片颗粒、无道具、无滤镜，高奢极简 Lookbook 质感（Lemaire / COS / Toteme 风格）。

---

## 二、推荐执行顺序：两步防换脸 / 防构图漂移 SOP

> **切勿盲目用纯文生图单独跑 27 次！** 那样每张图的脸、身高、脚底位置都会跳动，用户在网页里切换发色或发型时画面会明显抖动。请严格按以下两步推进：

### 第一步（P0 · 先出 3 张基准身材底图）
先分别生成 3 种身材的 `slick + black` 基准图，发回验收（并可直接先拿去测试 Clothsy 试衣贴合度）：
1. `slim-slick-black.jpg`
2. `athletic-slick-black.jpg`
3. `curvy-slick-black.jpg`

### 第二步（P1 · 同身材锁底图，只换发型与发色，扩出其余 24 张）
将对应身材的基准图作为**图生图参考底图 / 局部重绘底图**（GPT 图像编辑或 Muse 局部重绘头发区域）：
- **严格锁定**：原图人物五官脸型、身材比例、身高机位、站姿、打底衣、鞋子、背景色与影棚光影 **100% 保持不变**；
- **仅替换**：头发的发型与发色；
- 这样同身材的 9 张图在网页切换时，身体与机位纹丝不动，只有头发丝滑切换。

---

## 三、三维度变量词库（3 身材 × 3 发型 × 3 发色 = 27 组）

### 1. 身材维度 `[BODY]`
| Key | 页面标签 | 参考身高 / 尺码 | 英文 Prompt 替换词 |
| :--- | :--- | :--- | :--- |
| `slim` | `SLIM` | 176 CM / XS (EU 34) | `tall slender column silhouette, 176cm proportion, narrow delicate shoulders, lean straight waist and slim hips, EU 34 sample size` |
| `athletic` | `ATHLETIC` | 178 CM / M (EU 38) | `tall athletic structured silhouette, 178cm proportion, balanced broad straight shoulders, toned straight torso and defined upright posture, EU 38 size` |
| `curvy` | `CURVY` | 172 CM / L (EU 42) | `curvy hourglass silhouette, 172cm proportion, proportional shoulders, clearly defined natural waist and fuller rounded hips and thighs, EU 42 size` |

### 2. 发型维度 `[HAIRSTYLE]`
| Key | 页面标签 | 造型要点（不遮挡领口肩线） | 英文 Prompt 替换词 |
| :--- | :--- | :--- | :--- |
| `slick` | `SLICK` | 光洁贴头皮低发髻/大背头，完全露出脸庞与肩颈 | `sleek slicked-back hair pulled neatly into a tight low bun, completely off the face, neck, and collarbones` |
| `wavy` | `WAVY` | 中分自然法式微卷及肩/锁骨长发，发尾收在肩后不盖住胸前衣服 | `effortless natural loose soft waves shoulder-length hair parted in the middle, neatly tucked behind shoulders so the neckline and chest stay fully visible` |
| `short` | `SHORT` | 利落耳下齐剪短发（Minimalist Blunt Bob），露出脖颈与锁骨 | `sharp minimalist chin-length blunt bob haircut with clean straight ends, neatly exposing the neck and collarbones` |

### 3. 发色维度 `[HAIR_COLOR]`
| Key | 页面标签 | 色彩方向 | 英文 Prompt 替换词 |
| :--- | :--- | :--- | :--- |
| `black` | `JET BLACK` | 深邃纯乌黑 | `jet black` |
| `espresso` | `ESPRESSO` | 深浓缩咖啡棕（低饱和冷棕） | `deep dark espresso brown` |
| `blonde` | `ASH BLONDE` | 冷调亚麻灰金（不发黄） | `cool ash blonde` |

---

## 四、通用母版提示词（可直接复制）

### 模板 A：首次生成 3 张基准身材图（Text-to-Image 母版）

**Positive Prompt（将 `[BODY]` / `[HAIR_COLOR]` / `[HAIRSTYLE]` 按上表替换）：**
```text
Full-body studio fashion editorial portrait of a single adult female fashion model standing straight facing directly forward, full head-to-toe framing with feet completely visible and clean breathing margin above head and below shoes, [BODY], [HAIR_COLOR] [HAIRSTYLE], calm neutral minimalist editorial expression looking straight at the camera.
Wearing minimal fitted base layers: a plain matte white fitted crewneck short-sleeve t-shirt and matte dark charcoal fitted high-waist ankle-length leggings, minimalist flat black leather loafers, strictly no logos, no jewelry, no accessories.
Relaxed natural symmetrical A-pose with both arms hanging loosely at sides leaving a clear visible gap between arms and torso, hands relaxed, legs straight and slightly apart.
Shot on 50mm prime lens at waist eye-level height, zero wide-angle or perspective distortion, 3:4 vertical aspect ratio. Seamless uniform light cool-white cyclorama studio background (#F4F4F4), soft even diffused overhead studio lighting, subtle soft contact shadow under shoes only, crisp natural skin texture, high-fashion minimalist lookbook photography in the style of Lemaire, COS, and Toteme, ultra clean, photorealistic.
```

**Negative Prompt（Muse / ComfyUI / SDXL / Flux 适用）：**
```text
cropped feet, cropped head, cut off shoes, hands in pockets, hands on hips, crossed arms, arms touching waist tightly, side profile, angled body, twisted pose, walking pose, oversized coat, baggy clothes, jacket, skirt, dress, scarf, bag, sunglasses, earrings, necklace, watch, heavy shadows, dramatic rim light, dark background, studio props, chair, mirror, tripod, motion blur, wide angle distortion, 3D render, CGI, plastic skin, airbrushed skin, multiple people, text, watermark, logo
```

### 模板 B：基于同身材基准图「只换发型与发色」（GPT 图像编辑 / Muse 图生图专用）

> 使用方法：上传对应身材的基准图（如 `slim-slick-black.jpg`），发送以下指令（替换 `[HAIR_COLOR]` 与 `[HAIRSTYLE]`）：

```text
Edit ONLY the hair of the model in this reference studio photograph.
Change her hair to: [HAIR_COLOR] [HAIRSTYLE].
STRICT LOCK RULES:
1. Keep the model's exact face, identity, expression, skin tone, body silhouette, height, posture, arm gap, hands, fitted white crewneck t-shirt, charcoal fitted leggings, and black flat loafers 100% identical to the input image.
2. Keep the exact 3:4 framing, camera angle, head/feet margin, uniform #F4F4F4 studio background, and soft diffused lighting 100% unchanged (zero zoom, zero crop shift, zero color cast shift).
3. Ensure the new hairstyle does not cover the t-shirt neckline or chest area so garment boundaries remain completely clean.
Photorealistic luxury editorial photography matching Lemaire / COS studio quality.
```

---

## 五、27 组完整执行清单（供 `dot` / 执行方逐张勾选）

### 批次 1（P0 基准图 · 3 张，先出图验收）
| 序号 | 目标文件名 | 身材 / 发型 / 发色 | 方式 |
| :---: | :--- | :--- | :--- |
| 01 | `slim-slick-black.jpg` | Slim · Slick · Jet Black | 模板 A 文生图（基准底图 1） |
| 02 | `athletic-slick-black.jpg` | Athletic · Slick · Jet Black | 模板 A 文生图（基准底图 2） |
| 03 | `curvy-slick-black.jpg` | Curvy · Slick · Jet Black | 模板 A 文生图（基准底图 3） |

#### P0 三张直接可复制完整 Prompt

**01 · `slim-slick-black.jpg`**
```text
Full-body studio fashion editorial portrait of a single adult female fashion model standing straight facing directly forward, full head-to-toe framing with feet completely visible and clean breathing margin above head and below shoes, tall slender column silhouette, 176cm proportion, narrow delicate shoulders, lean straight waist and slim hips, EU 34 sample size, jet black sleek slicked-back hair pulled neatly into a tight low bun, completely off the face, neck, and collarbones, calm neutral minimalist editorial expression looking straight at the camera. Wearing minimal fitted base layers: a plain matte white fitted crewneck short-sleeve t-shirt and matte dark charcoal fitted high-waist ankle-length leggings, minimalist flat black leather loafers, strictly no logos, no jewelry, no accessories. Relaxed natural symmetrical A-pose with both arms hanging loosely at sides leaving a clear visible gap between arms and torso, hands relaxed, legs straight and slightly apart. Shot on 50mm prime lens at waist eye-level height, zero wide-angle or perspective distortion, 3:4 vertical aspect ratio. Seamless uniform light cool-white cyclorama studio background (#F4F4F4), soft even diffused overhead studio lighting, subtle soft contact shadow under shoes only, crisp natural skin texture, high-fashion minimalist lookbook photography in the style of Lemaire, COS, and Toteme, ultra clean, photorealistic.
```

**02 · `athletic-slick-black.jpg`**
```text
Full-body studio fashion editorial portrait of a single adult female fashion model standing straight facing directly forward, full head-to-toe framing with feet completely visible and clean breathing margin above head and below shoes, tall athletic structured silhouette, 178cm proportion, balanced broad straight shoulders, toned straight torso and defined upright posture, EU 38 size, jet black sleek slicked-back hair pulled neatly into a tight low bun, completely off the face, neck, and collarbones, calm neutral minimalist editorial expression looking straight at the camera. Wearing minimal fitted base layers: a plain matte white fitted crewneck short-sleeve t-shirt and matte dark charcoal fitted high-waist ankle-length leggings, minimalist flat black leather loafers, strictly no logos, no jewelry, no accessories. Relaxed natural symmetrical A-pose with both arms hanging loosely at sides leaving a clear visible gap between arms and torso, hands relaxed, legs straight and slightly apart. Shot on 50mm prime lens at waist eye-level height, zero wide-angle or perspective distortion, 3:4 vertical aspect ratio. Seamless uniform light cool-white cyclorama studio background (#F4F4F4), soft even diffused overhead studio lighting, subtle soft contact shadow under shoes only, crisp natural skin texture, high-fashion minimalist lookbook photography in the style of Lemaire, COS, and Toteme, ultra clean, photorealistic.
```

**03 · `curvy-slick-black.jpg`**
```text
Full-body studio fashion editorial portrait of a single adult female fashion model standing straight facing directly forward, full head-to-toe framing with feet completely visible and clean breathing margin above head and below shoes, curvy hourglass silhouette, 172cm proportion, proportional shoulders, clearly defined natural waist and fuller rounded hips and thighs, EU 42 size, jet black sleek slicked-back hair pulled neatly into a tight low bun, completely off the face, neck, and collarbones, calm neutral minimalist editorial expression looking straight at the camera. Wearing minimal fitted base layers: a plain matte white fitted crewneck short-sleeve t-shirt and matte dark charcoal fitted high-waist ankle-length leggings, minimalist flat black leather loafers, strictly no logos, no jewelry, no accessories. Relaxed natural symmetrical A-pose with both arms hanging loosely at sides leaving a clear visible gap between arms and torso, hands relaxed, legs straight and slightly apart. Shot on 50mm prime lens at waist eye-level height, zero wide-angle or perspective distortion, 3:4 vertical aspect ratio. Seamless uniform light cool-white cyclorama studio background (#F4F4F4), soft even diffused overhead studio lighting, subtle soft contact shadow under shoes only, crisp natural skin texture, high-fashion minimalist lookbook photography in the style of Lemaire, COS, and Toteme, ultra clean, photorealistic.
```

---

### 批次 2（P1 扩充图 · 24 张，用模板 B 基于同身材基准图换发）

| 序号 | 目标文件名 | 参考底图 | 替换 `[HAIR_COLOR]` | 替换 `[HAIRSTYLE]` | 状态 |
| :---: | :--- | :--- | :--- | :--- | :---: |
| 04 | `slim-slick-espresso.jpg` | `slim-slick-black.jpg` | `deep dark espresso brown` | `slick` 词条 | [ ] |
| 05 | `slim-slick-blonde.jpg` | `slim-slick-black.jpg` | `cool ash blonde` | `slick` 词条 | [ ] |
| 06 | `slim-wavy-black.jpg` | `slim-slick-black.jpg` | `jet black` | `wavy` 词条 | [ ] |
| 07 | `slim-wavy-espresso.jpg` | `slim-slick-black.jpg` | `deep dark espresso brown` | `wavy` 词条 | [ ] |
| 08 | `slim-wavy-blonde.jpg` | `slim-slick-black.jpg` | `cool ash blonde` | `wavy` 词条 | [ ] |
| 09 | `slim-short-black.jpg` | `slim-slick-black.jpg` | `jet black` | `short` 词条 | [ ] |
| 10 | `slim-short-espresso.jpg` | `slim-slick-black.jpg` | `deep dark espresso brown` | `short` 词条 | [ ] |
| 11 | `slim-short-blonde.jpg` | `slim-slick-black.jpg` | `cool ash blonde` | `short` 词条 | [ ] |
| 12 | `athletic-slick-espresso.jpg` | `athletic-slick-black.jpg` | `deep dark espresso brown` | `slick` 词条 | [ ] |
| 13 | `athletic-slick-blonde.jpg` | `athletic-slick-black.jpg` | `cool ash blonde` | `slick` 词条 | [ ] |
| 14 | `athletic-wavy-black.jpg` | `athletic-slick-black.jpg` | `jet black` | `wavy` 词条 | [ ] |
| 15 | `athletic-wavy-espresso.jpg` | `athletic-slick-black.jpg` | `deep dark espresso brown` | `wavy` 词条 | [ ] |
| 16 | `athletic-wavy-blonde.jpg` | `athletic-slick-black.jpg` | `cool ash blonde` | `wavy` 词条 | [ ] |
| 17 | `athletic-short-black.jpg` | `athletic-slick-black.jpg` | `jet black` | `short` 词条 | [ ] |
| 18 | `athletic-short-espresso.jpg` | `athletic-slick-black.jpg` | `deep dark espresso brown` | `short` 词条 | [ ] |
| 19 | `athletic-short-blonde.jpg` | `athletic-slick-black.jpg` | `cool ash blonde` | `short` 词条 | [ ] |
| 20 | `curvy-slick-espresso.jpg` | `curvy-slick-black.jpg` | `deep dark espresso brown` | `slick` 词条 | [ ] |
| 21 | `curvy-slick-blonde.jpg` | `curvy-slick-black.jpg` | `cool ash blonde` | `slick` 词条 | [ ] |
| 22 | `curvy-wavy-black.jpg` | `curvy-slick-black.jpg` | `jet black` | `wavy` 词条 | [ ] |
| 23 | `curvy-wavy-espresso.jpg` | `curvy-slick-black.jpg` | `deep dark espresso brown` | `wavy` 词条 | [ ] |
| 24 | `curvy-wavy-blonde.jpg` | `curvy-slick-black.jpg` | `cool ash blonde` | `wavy` 词条 | [ ] |
| 25 | `curvy-short-black.jpg` | `curvy-slick-black.jpg` | `jet black` | `short` 词条 | [ ] |
| 26 | `curvy-short-espresso.jpg` | `curvy-slick-black.jpg` | `deep dark espresso brown` | `short` 词条 | [ ] |
| 27 | `curvy-short-blonde.jpg` | `curvy-slick-black.jpg` | `cool ash blonde` | `short` 词条 | [ ] |

---

## 六、交付前逐张自检清单（QA Checklist）

- [ ] **比例与裁切**：全部严格 `3:4` 竖图，头顶与鞋底均完整未裁切；
- [ ] **同身材零抖动**：同一身材的 9 张图快速轮切时，人眼水平线、肩线、脚底位置基本重合（无缩放漂移、无换脸、无换衣服）；
- [ ] **身材一眼可辨**：3 张基准图并排时，`slim`（窄肩修长）、`athletic`（立体平直肩）、`curvy`（收腰丰胯）轮廓差异清晰自然；
- [ ] **试衣分割安全**：双臂与腰部之间有清晰空隙，手指自然无畸形，长发未盖住 T 恤圆领与胸前区域；
- [ ] **影棚色温一致**：27 张背景均为统一极浅冷白（接近 `#F4F4F4`），无偏黄、偏粉或明暗跳变；
- [ ] **文件命名准确**：全部为小写 `<body-hair-color>.jpg` 并放入 `public/images/models/`。
