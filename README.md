<p align="center"><img src="icon.svg" width="64" height="64" alt="带图钉的云朵"></p>

<h1 align="center">DSH Workspace Model</h1>

为 DeepSeek Harness 的每个工作区分别设置新会话的默认模型和思考等级。比如代码工作区用 Coding / High，审阅工作区用 Review / Low，其他工作区继续跟随全局。

**项目状态：** [安装包与发布说明](https://github.com/Sth32/dsh-workspace-model/releases/latest) · [兼容与验证](#兼容与验证) · [MIT](LICENSE)

![工作区 B 的原生悬浮卡，在路径和创建时间下方显示固定模型](docs/workspace-hover.png)

## 安装

- **锁定版本：** 在 [Releases](https://github.com/Sth32/dsh-workspace-model/releases) 选版本，使用该版本的 `.tgz` 链接安装。
- **Web：** `dsh plugin --profile web add <.tgz 的 URL 或本地绝对路径>`。也可从 GitHub 安装：`dsh plugin --profile web add github:Sth32/dsh-workspace-model`；需要固定版本时优先使用发布包。
- **Desktop：** 在「插件 → 添加插件」填入版本包链接。安装或更新后完整重启 DSH，再在插件详情核对版本。

## 使用

1. 点工作区标题旁的云朵，或从工作区菜单进入「默认模型设置」。
2. 选「使用专属模型」，选择提供方、模型和思考等级，保存。云朵加图钉代表已启用；悬停工作区标题可看到固定模型。
3. 切回「跟随全局」即恢复全局默认值，原专属设置会保留，下次可以直接开启。

<img src="docs/model-settings.png" width="382" alt="默认模型设置：使用专属模型，可选择提供方、模型和思考等级">

### 子工作区默认模型

在父工作区的「默认模型设置」里选择如何给子工作区设默认值：

- **勾选「子工作区继承当前配置」：** 子级与父级使用同一模型，详情显示「继承自…」。
- **不勾选：** 在「子工作区默认模型」另选提供方、模型和思考等级。父级不换模型，子级详情显示「由…指定」。选「不指定」可清除单独设置。

两种方式都只影响当前子树；互相切换不会删除已保存的子级专用模型。默认不勾选，从旧版升级保留原有规则。

继承按已注册的磁盘路径查找最近有独立规则的父级。子工作区设置专属模型或「跟随全局」都会优先，且不会越过这条规则去继承更远的祖先。按名称创建的虚拟分组不参与。继承不会显示固定图钉，只在悬浮卡和设置详情注明来源。保存后生效，不用重启。

## 兼容与验证

- **安装范围：** DSH `>=0.2.2-rc.5 <0.3.0-0`，另精确支持 `0.3.0-alpha.1`；预发布版 `0.1.8-rc.0` 另外支持 `0.3.0-rc.1`。未放开尚未验证的 0.3.x 版本。Node.js `>=24.9.0`。
- **实际验证：** DSH Web `0.3.0-rc.1` 的原生侧栏及 Better Workspace `0.50.0`，并用 Web `0.2.3-alpha.4` + Better Workspace `0.48.2` 作回归对照。使用本地模拟提供方核对首条请求与重启保留，不消耗模型额度。[验收详情](VALIDATION.md)。
- **侧栏兼容：** 支持 DSH 原生侧栏，以及 [Better Workspace（更好的工作区）](https://github.com/KannaKuron/dsh-better-workspace) 的树状工作区列表。两种侧栏都可用云朵按钮配置模型，也能在工作区标题悬浮卡查看固定模型。
- 配置按工作区保存。插件自动应用专属模型时不改写全局默认，也不改已开始的对话。手动使用输入框的原生模型菜单会按 DSH 的规则更新全局默认，但不会改写工作区的专属配置。若配置的模型失效，则保留 DSH 原有选择。插件不读取 API Key，不向第三方发送数据。

开发：Node.js 24 环境运行 `npm test`、`npm pack`。本项目由社区维护，与 DeepSeek 无隶属关系。

回归测试：[DSH Web 实测脚本](e2e/README.md)同时核对发送前的模型显示和模拟提供方收到的首条请求。
