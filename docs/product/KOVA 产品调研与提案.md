# KOVA 产品调研与提案

2026 年 12 月 1 日 · 内部产品决策稿

用已完成的教程影片作为入口，把它接到首页下方可操作的试衣间。首版优先跑通 `Start fitting` → 默认模特 → 试上衣 → 加下装 → 前后对比 → 保存并重开。连续两步试穿能否稳定保留第一件衣服，决定首版能否公开主打完整穿搭。

## 当前原型与调研依据

首页已有固定导航、静音循环影片和下方留白。桌面导航里的 `STUDIO` 目前是没有点击行为的按钮，在手机断点隐藏。仓库里已有试穿台、选品和 Vault 抽屉的线框组件，当前首页尚未接入。目录卡片的选中和缓存标记、Vault 的样例记录目前都是静态示意。以下建议基于源码和公开资料，验收数字是首轮目标。 [首页入口](../../src/app/page.tsx) · [导航](../../src/components/TopNav.tsx) · [试穿台](../../src/components/ModelStage.tsx) · [目录](../../src/components/CatalogPanel.tsx) · [Vault](../../src/components/VaultDrawer.tsx) · [项目蓝图](../architecture/Project%20Blueprint%20v1_%20KOVA.md)

- **试穿决策与体型。** Google 把试穿动作放到商品旁，早期也支持从不同模特中选择。Zhang 等人的服装摄影研究涵盖 11 项研究，其中第 7 项直接测试让用户选择参考模特。这个证据支持把模特缩略照做成可见选项，KOVA 的使用效果需要单独测。 [Google Shopping](https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/) · [Zhang 等人的研究](https://link.springer.com/article/10.1007/s11747-024-01034-9)
- **上身图和商品资料各有作用。** Baymard 的服装可用性测试发现，用户会用上身图判断比例，也会用原商品图看细节。Google 将试穿图定位为近似的视觉预览，尺码回到商品资料核对。 [Baymard 服装图像研究](https://baymard.com/research-articles/human-model) · [Google 试穿帮助](https://support.google.com/googleshopping/answer/16253678?hl=en)
- **两件试穿和结果留存是首版变量。** Clothsy 的公开创建接口每次接收一人图和一件服装图，返回异步任务，成功图链接可用 24 小时。专门研究多件试穿的 M&M VTO 也公开列出了衬衫配外套、长外套配裙等难例。用 KOVA 自己的组合做实测，再确定可公开的组合。 [Clothsy 创建接口](https://clothsyai.fabricvton.com/docs/api/endpoints/create-try-on) · [Clothsy 结果接口](https://clothsyai.fabricvton.com/docs/api/endpoints/get-try-on) · [M&M VTO](https://mmvto.github.io/)
- **作品可以基于已有首图继续开发。** Devpost 规则允许提交期内显著更新已有项目，并要求说明更新内容。对照本地蓝图较严格的内部假设，建议记录当前首页基线，提交说明重点写试穿流程、结果和保存等实际新增能力。官方日程页列出的截止是 **2027 年 1 月 1 日 06:00（台北时间）**，活动介绍正文另有 1 月 15 日的描述，排期按日程页较早的时间。 [正式规则](https://hackthefashion-global-26.devpost.com/rules) · [官方日程](https://hackthefashion-global-26.devpost.com/details/dates) · [活动介绍](https://hackthefashion-global-26.devpost.com/)

## 实施顺序

| 顺序 | 要完成的结果 | 优先提案 |
| --- | --- | --- |
| 1 | 验证 Clothsy 两步试穿，并确认精选结果在 24 小时后仍可展示 | 18、22 |
| 2 | 从首图进入工作区，手边有可试的单品，能完成一轮真实试穿 | 01、07、19、20、21 |
| 3 | 用户能看出换了什么，并在刷新后找回成果 | 09、12、14、23 |
| 4 | 真机走完一轮再取舍下一批功能 | 27，结合 02–04 处理播控、手机布局和首帧表现 |

固定首页影片和字标作为这一轮的视觉基线。用 2 个模特、2 套风格差异明显的搭配先验收全流程。两步保真不稳定时，以单件试穿为实时主流程，精选完整搭配用已经人工验收的结果展示。用户上传在照片处理和供应商留存说明明确后再启用。

**投入**为相对量级，按当前 Next.js 原型和可用素材估算。**小**是局部改动，**中**涉及多个组件、状态或素材整理，**大**需要供应商接入、存储或数据流程配合。

## 首页入口与手机体验

### 01 把首图接到真实试衣间
**首版 · 小 · 0 点。** 在现有影片下缘、移动端无需先打开导航也能找到的位置，放一个 `Start fitting`，在明暗画面上都保持可读。桌面 `STUDIO` 和它进入同一个工作区，锚点滚动后把键盘焦点移到工作区标题。落地时给一件可试的衣服，用户可以直接开始。

**怎么验证** 手机和桌面都能从首屏到同一个试穿台，5 位新用户至少 4 位能在 30 秒内不经提示找到第一件可试衣服。首屏功能文字按 4.5:1 抽查。 [当前首页](../../src/app/page.tsx) · [Google 商品试穿入口](https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/) · [W3C 文字对比](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### 02 让用户能暂停教程影片
**首版 · 小 · 0 点。** 给当前循环影片加一个可键盘操作的 `Pause` / `Play` 控件。系统启用减少动态效果时，初始停留在同素材静帧，用户可以主动播放。

**怎么验证** 只用 Tab 和 Enter 可暂停和恢复，暂停后滚动页面不会使它自行播放。 [W3C 播放控制](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)

### 03 按手机用户的顺序排试穿台
**首版 · 中 · 0 点。** 手机按 `结果图 → 当前穿搭 → 服装选择` 排列。选衣用可展开的服装区，选好后能收起，方便立即回看结果。桌面可并排显示模特与选品。

**怎么验证** 320 和 390 CSS 像素宽都能完成选衣、查看结果与保存，页面无横向溢出。功能文字按普通文字 4.5:1 对比度抽查。 [W3C 重排](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

### 04 给弱网一个可立即显示的首帧
**紧接首版 · 小 · 0 点。** 当前教程 MP4 约 1.42 MB，且源码未配 `poster`。从同一素材选一帧能看明白动作的图做海报帧。用实际网络记录决定是否需转码或增加移动端轻量版。试穿入口与海报帧无需等待视频解码。

**怎么验证** 固定网络条件对比有无海报帧的冷启动，记录首个有效画面和主按钮可用时间。手动阻断 MP4 后，两者仍可用。 [当前影片](../../public/videos/tutorial.mp4) · [web.dev 视频性能](https://web.dev/learn/performance/video-performance)

### 05 让两套精选穿搭成为可编辑入口
**随后 · 中 · 加载 0 点，需预制已验收的结果。** 在工作区旁用细横线和全身图列两套差异明显的示例，例如府绸方版衬衫加宽腿裤、垂坠罩衫加直筒长裙。每套 `Try this look` 加载同一套模特、选款与结果，让用户只换其中一件就能继续。

**怎么验证** 两个入口都能恢复对应配方。让 5 人任选一套，观察成功换一件的人数与卡住的位置。 [KOVA 现有编辑目录参考](../../references/website/unreality-check-index-layout.jpg) · [Baymard 搭配图入口研究](https://baymard.com/research-articles/inspirational-product-images-links)

## 选衣与搭配

### 06 首批下装用轮廓差异明显的样片
**紧接首版 · 中 · 浏览 0 点。** 首批下装优先做宽腿长裤、直筒长裙、弧形牛仔裤、百慕大短裤。用统一机位、背景和取景比例，让长短、裤腿和裙型直接可比。缩略图下面用平实名称，版型和正式名称可以同屏保留。

**怎么验证** 遮住标题，5 人至少 4 人能从四张缩略图指出宽腿裤和短裤。 [现有四种版型](../../src/data/wireframeData.ts) · [Baymard 缩略图研究](https://baymard.com/research-articles/secondary-hover-information)

### 07 把卡片上的试穿动作做成真动作
**首版 · 小 · 缓存命中 0 点，未命中的成功单件 1 点。** 在卡片上放可聚焦的 `Try on` 按钮，给用户明确的试穿动作。用真实状态标记当前款。已验证且可生成的服装才显示可用的生成动作，未验证款可浏览详情。技术性的 `CACHED` 由面向用户的 `Ready to view` 等可用状态替代。

**怎么验证** 只用键盘从任一可试卡片发起，结果与当前模特和该款一致。刷新后默认卡不会被误标成已试穿。 [现有目录卡片](../../src/components/CatalogPanel.tsx) · [Google 商品试穿徽标](https://blog.google/products-and-platforms/products/shopping/virtual-try-on-dresses/)

### 08 用同条件的全身缩略卡选模特
**紧接首版 · 中 · 切换选择 0 点，生成按实际结果计。** 给至少两个预设拍出同姿势、同画幅、同基础衣着的全身图，默认可直接用其中一个。给图片和读屏用可辨识的中性标识，发型与姿势放入后续选项。

**怎么验证** 5 人至少 4 人能在 10 秒内找到并切换想参考的轮廓。两个预设都能完成同一首套试穿。 [Google 模特选择](https://blog.google/products-and-platforms/products/shopping/ai-virtual-try-on-google-shopping/) · [Zhang 等人的研究](https://link.springer.com/article/10.1007/s11747-024-01034-9)

### 09 让穿搭槽位解释当前结果
**首版 · 中 · 改选和恢复 0 点。** 把目录底部写死的 Recipe 改成实际的上衣、下装和配饰，区分待试、生成中、已出图。用户换新下装时，旧结果保留并明确显示它对应的上一套。提供一次撤销来恢复上一个已有结果。

**怎么验证** 先生成 A，改选 B 再撤回，画面和选款回到 A，且撤销没有新试穿请求。 [现有 Recipe 栏](../../src/components/CatalogPanel.tsx) · [Nielsen 用户控制原则](https://www.nngroup.com/articles/ten-usability-heuristics/)

### 10 上衣出图后只推荐一个下一步
**随后 · 小 · 显示建议 0 点，试穿按实际结果计。** 第一件试好后，给一条策划好的搭配建议，例如 `Add wide-leg trousers`，附一句为什么比例合适。点击填入下装槽，用户可再确认试穿。

**怎么验证** 与普通分类浏览相比，记录单件结果出来后有多少人主动进入第二步，以及他们是否看懂为什么推荐这条下装。 [Baymard 互补商品研究](https://baymard.com/research-articles/product-page-suggestions)

### 11 把配饰做成可辨认的搭配选件
**随后 · 中 · 0 点。** 让头饰、腕表、珠宝和鞋履能加入配方，在结果旁用独立静物图注明 `Styled with`。小件静物难判比例时补一张授权的佩戴尺度参考，例如同一只表上手。

**怎么验证** 选中腕表后配方里能找到它，5 人至少 4 人能区分主试穿图里实际渲染的服装和旁边建议搭配的配饰。 [现有配饰槽](../../src/components/ModelStage.tsx) · [Baymard 佩戴图研究](https://baymard.com/research-articles/human-model)

## 结果可信度与个人照片

### 12 做同一人物的真正前后对比
**首版 · 中 · 对比 0 点。** 把试穿台中央的装饰分隔线变成交互。对齐同一模特、姿势和画幅，同时提供 `Base model` 与 `Try-on` 两个可直接点的切换选项。手机可单点切图，键盘能在两张图之间切换。

**怎么验证** 5 人至少 4 人在 10 秒内指出实际换了哪里。只有存在已成功的结果时才显示前后对比。 [M&M VTO 的前后对照演示](https://mmvto.github.io/) · [W3C 拖动替代操作](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)

### 13 让用户核对原单品
**随后 · 小 · 0 点。** 在选品或试穿结果里提供 `View garment`，就地打开原单品图和真实可核实的信息，如门襟、长度、面料或商品资料页。关掉详情后回到原试穿位置。

**怎么验证** 5 人里至少 4 人能用原图核对一个指定细节，例如衬衫是否为隐藏门襟。带尺码资料的款式可以从同一个入口找到。仅有示例图的款式只描述可见信息。 [Baymard 就地快速查看研究](https://baymard.com/research-articles/mobile-desktop-quick-views)

### 14 把试穿图的承诺写清楚
**首版 · 小 · 0 点。** 结果边标注 `AI styling preview`，并写 `Fit and sizing may vary.`。可用尺码资料见 13。对应图片替代文字同样说明为生成预览。

**怎么验证** 5 人至少 4 人能复述它可用来判断风格与搭配，尺码仍需查资料。 [Clothsy AI 标记规范](https://clothsyai.fabricvton.com/docs/api/ai-label) · [Google 试穿帮助](https://support.google.com/googleshopping/answer/16253678?hl=en)

### 15 收集能定位问题的结果反馈
**封测后 · 小 · 0 点。** 在结果图附近提供 `Report an issue`，选项只放服装细节、模特轮廓、生成瑕疵三类。预设试穿记录对应模特、单品和第一或第二步。私人试穿反馈默认只记录问题类别和必要的会话信息。

**怎么验证** 预先植入 5 个已知问题，检查反馈能否在三步内归入正确类别，团队也能凭预设编号和试穿步骤定位结果。 [Microsoft Research HAX](https://www.microsoft.com/en-us/haxtoolkit/guideline/encourage-granular-feedback/)

### 16 在发送个人照片前做清楚的本地预检
**上传启用时 · 中 · 等到确认试穿才发出生成请求。** 照片先在浏览器内预览，给一张合格示例提示单人、成年、清晰和尽量全身，提供 `Replace photo`、`Use a studio model`。用户确认有权使用照片后才上传。按 JPEG 或 PNG 和 4 MB 限制校验，并在发送前移除原照片的相机与位置元数据。

**怎么验证** 用包括格式错误、文件过大和取消在内的 10 个案例检查。选取、替换和取消本身无第三方上传。合格照片上传后只创建一个试穿任务。公开演示涉及真人照片时，同样核对当事人许可和成年要求。 [Clothsy 上传规范](https://clothsyai.fabricvton.com/docs/api/images) · [Google 照片指引](https://support.google.com/googleshopping/answer/16253678?hl=en) · [Devpost 正式规则](https://hackthefashion-global-26.devpost.com/rules)

### 17 给用户清除个人照片与回到预设的办法
**上传启用前 · 中 · 0 点。** 上传前说明照片发给 Clothsy 处理。供应商的上传 ID 有效 24 小时，原上传文件可能最多保留 35 天。提供 `Remove photo from this session` 和换回预设。清除会话里的原图和任务引用。Clothsy 的结果链接在有效期内可由持有链接的人访问，因此个人结果只在当前私密会话可见，链接不得写入公开缓存或匿名分享。

**怎么验证** 清除后刷新无法重新使用旧照片，新会话无法看到素材或历史。检查公开缓存与日志没有个人原图或结果链接。 [Clothsy 上传与留存](https://clothsyai.fabricvton.com/docs/api/images) · [Clothsy 结果链接的访问条件](https://clothsyai.fabricvton.com/docs/api/endpoints/get-try-on)

## 生成质量、等待与额度

### 18 设定两步试穿的上线门槛
**首版 · 中 · 计划 8 次成功调用，加 2 点机动。** 用两个预设和两套上衣加下装配方，共做四条试穿链。每条用同样的机位，保存原人物、原单品图、第一次结果和第二次结果。两位审查者分别核对脸和体型、衣领与扣位、裤长、遮挡。首版若主打两件连穿，先只开放四条样例中通过的组合，其他款项保留单件试穿。试穿请求带实际款名，便于 Clothsy 判断服装部位。

**怎么验证** 留下通过数、失败原因、每步耗时与实际花费。第二步带歪第一件领口、扣位或轮廓的图不进入精选。外套叠上衣另列为后续用例。 [M&M VTO 难例与局限](https://mmvto.github.io/) · [Clothsy 创建接口](https://clothsyai.fabricvton.com/docs/api/endpoints/create-try-on)

### 19 生成时让试衣间仍可用
**首版 · 中 · 状态查询 0 点。** 使用异步任务，在画布旁写 `Preparing your try-on`。等待期间用户可继续查看单品或整理配饰，结果与配方的归属按第 09 条显示。超过本次等待上限，保留已选配方和任务引用，给重新查看进度或试用精选搭配的入口。

**怎么验证** 模拟生成中、成功、失败和等待超时时，状态与实际任务匹配，键盘焦点未被抢走，用户不会只看到转圈或虚构进度。 [Clothsy 状态接口](https://clothsyai.fabricvton.com/docs/api/endpoints/get-try-on) · [Nielsen 等待反馈](https://www.nngroup.com/articles/response-times-3-important-limits/)

### 20 防止连点、断网重试和切款造成错图
**首版 · 中 · 同一单阶段生成动作最多扣 1 点。** 一次确认对应一次生成任务。相同动作超时重试复用原 `Idempotency-Key`。真正改款才创建新动作，结果回传要核对仍是当前配方，旧任务可以回到自身历史。

**怎么验证** 双击与一次模拟超时后重试均只创建一个任务。先选 A 再选 B，即使 A 后返回也不会盖住 B；上下装各一阶段时分别验收。 [Clothsy 幂等创建接口](https://clothsyai.fabricvton.com/docs/api/endpoints/create-try-on)

### 21 给公开演示预留额度
**首版 · 中 · 总预算 100 点。** 计划分配为质量摸底 10、精选与预热 20、提交前实机复核 10、公开实时试穿 50、异常预留 10。每一步成功生成计 1 点。缓存命中优先读取已有结果，未缓存的实时请求按会话和全局额度限流。额度耗尽时仍可从精选配方进入并使用浏览、对比和保存功能。

**怎么验证** 模拟上游余额为零时，页面明确说明实时生成状态，精选结果还能完整操作，未发出新的生成请求。 [Devpost 团队额度](https://hackthefashion-global-26.devpost.com/) · [Clothsy 计费与错误](https://clothsyai.fabricvton.com/docs/api/errors)

### 22 把长期要用的预设结果保存为稳定素材
**首版 · 中 · 拷贝与读取 0 点。** 对有权公开使用、人工验收过的预设结果，生成成功时留存原始下载字节，保留供应商的 AI 元数据。把结果与模特、服装、试穿顺序和素材版本关联，首页精选和 Vault 用这个稳定资产引用。

**怎么验证** 在测试环境让供应商链接失效后，隔天或新浏览器仍能打开对应预设结果，无需重新生成。更换一张服装资产后，旧结果不会当作新版本命中。 [Clothsy 24 小时结果链接](https://clothsyai.fabricvton.com/docs/api/endpoints/get-try-on) · [Clothsy 保留原文件说明](https://clothsyai.fabricvton.com/docs/api/ai-label)

## 保存与回访

### 23 保存一张可以重开的穿搭配方
**首版 · 中 · 保存和重开 0 点。** 从结果点击 `Save look`，在已有 Vault 抽屉显示真实缩略图和预设、上下装、配饰，导航数量跟随实际记录。首版支持有稳定图片引用的预设结果，将配方保存在浏览器本地。以主单品生成默认名称，同一个结果快照重复点击只占一条。

**怎么验证** 第一次保存前后计数从 0 到 1，刷新后一键重开得到同样的选件和结果，不触发生成。 [当前 Vault 抽屉](../../src/components/VaultDrawer.tsx) · [Google Photos 的穿搭保存流程](https://support.google.com/photos/answer/17125315?hl=en)

### 24 恢复一套未保存的选衣进度
**随后 · 小 · 0 点。** 在试衣间入口给返回用户一条 `Continue last look`。只恢复最近一套未保存的预设、选件和待生成状态。用户可以放弃草稿。

**怎么验证** 选了上下装但没确认生成时退出并刷新，回来能继续确认，也可以新建，期间没有自动发起试穿。 [Figma 的草稿与最近项目](https://help.figma.com/hc/en-us/articles/14381406380183-Guide-to-the-file-browser)

### 25 复制已有搭配后改一件
**随后 · 中 · 复制 0 点，重新出图按实际结果计。** 已保存 Look 的详情提供 `Duplicate & edit`。把已有选件放回编辑台，用户只换一件就能创建变体。保留原 Look 和它的结果图。

**怎么验证** 把已保存的长裤换成裙子再保存。两张结果各自可打开，原 Look 的名称、配方和图片均仍对应原搭配。 [Whering 的复制穿搭流程](https://whering.co.uk/faq/duplicate-outfit)

### 26 下载一张能独立使用的 Look Card
**作品集可选 · 中 · 导出 0 点。** 用已验收的公开预设结果做竖版图，带 KOVA 字标、搭配名称、单品清单和可见的 AI 预览标记。配饰作为清单或小图呈现。首版导出使用公开预设。

**怎么验证** 下载的 PNG 离开 KOVA 也能看懂这套搭配，且不生成新图。 [Whering 的穿搭拼贴分享](https://whering.co.uk/faq/share-on-social?language=en-GB) · [Clothsy AI 标记](https://clothsyai.fabricvton.com/docs/api/ai-label)

## 上线前验证

### 27 用一轮无提示任务决定下一批开发
**首版 · 小 · 用预设素材即可。** 找 5 位实际可能试穿或浏览服装的人，至少 3 位用手机。只给任务 `Find a look you’d wear and keep it for later.` 观察他们第一个动作、能否完成首次试穿、能否自行加一件、看不看得懂结果，以及能否刷新后找回。用两套路径对照测试时，把出场顺序对调。

**怎么验证** 留下每人的路径与失败原因。入口或保存若有 2 人卡住，先修该环节再做变体与导出。现场按人数和用时记，方便直接判断该改哪里。 [GOV.UK 主持式可用性测试](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)

### 第一轮可以直接用的任务卡

| 时点 | 给参与者的话 | 记录 |
| --- | --- | --- |
| 首屏 | 找到你愿意试穿的衣服。 | 首次点击和进入试衣间的秒数 |
| 第一次出图 | 说说你现在看到的是什么。 | 能否指出真正发生变化的服装，是否误以为能判断准确尺码 |
| 第二件 | 按自己的偏好给它配一件。 | 是否知道加下装的位置，能否看出是上一张结果还是新搭配 |
| 保存并重开 | 假设等会儿还想看到这套，请把它留住。随后刷新并找回。 | 保存、列表入口、重开各是否成功 |

### 可以先延后的范围

站内搜索在 4 件一类的目录里容易和分类入口重叠，等有人频繁按已知单品名寻找再做。发型排列、实时配饰上身和自带照片都增加输入组合，等首批上衣加下装验收通过，再决定哪类有明确需求。首轮保留一个可用的保存入口，等真实 Look 数量起来后再考虑文件夹、公开分享链接和账户同步。
