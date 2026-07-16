# micro-app `ShadowRoot.append` 最小复现

该仓库用于复现 `@micro-zoe/micro-app@1.0.0-rc.32` 在启动后调用
`ShadowRoot.append()` 抛出 `TypeError: Illegal invocation` 的问题。

## 启动

```bash
pnpm install
pnpm dev
```

打开 <http://localhost:5173/>, 点击 [复现 Illegal invocation]
