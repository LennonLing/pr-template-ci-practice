# pr-template-ci-practice

「研发流程与团队协作」课 5.1（把约定落到工具上：PR 模板、CI、分支保护）的练习仓库，用完可以整个删掉。

- `app/`：`flutter create` 出来的最小 Flutter 项目，只带 android、ios 两个平台
- `api/`：一个只带 `npm test` 的 Node 小项目，用内置的 `node:test`，没有第三方依赖
- `.github/PULL_REQUEST_TEMPLATE.md`：PR 模板，开 PR 时自动出现在描述框里
- `.github/workflows/ci.yml`：最小 CI。push 到 main 和开 PR 时各跑一次，两个任务：`Flutter analyze + test`、`API test`

本机跑 CI 里同样的命令：

```bash
cd app && flutter analyze && flutter test
cd api && npm ci && npm test
```
