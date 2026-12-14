## Compatibility

- Admit DSH 0.3.x from 0.3.0-rc.1 up to, but not including, 0.4.0 prereleases. Keep the previous 0.2.x range and 0.3.0-alpha.1.
- Host admission is not validation of future 0.3.x releases. Workspace rules, inheritance, manual overrides, and model routing are unchanged.

## Validation

- 17 unit tests passed. Stock rc.2 exact-archive install, real Chromium Web with the native sidebar and Better Workspace 0.51.3, rc.1 / Better Workspace 0.51.1 regression, and native rc.1-to-rc.2 upgrade passed using mock models. Update and restart retain the existing draft and workspace selections.

中文：放宽 DSH 0.3.x 安装范围，保留旧版支持；另已回归 Better Workspace 0.51.3。
