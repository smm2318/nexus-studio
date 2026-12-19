# Roadmap

This is a directional roadmap, not a promise that every item is already implemented.

## Foundation
- [x] React/TypeScript desktop interface.
- [x] Tauri 2 and Rust native shell.
- [x] Monaco editor integration.
- [x] Native filesystem command boundary.
- [x] Open VSX search and VSIX installation management.
- [x] First standalone package: language-core.
- [x] Independent package build and tests.

## Next milestones
- [ ] Integrate language-core across language detection paths.
- [ ] Establish shared package conventions and CI templates.
- [ ] Define a versioned protocol for native task execution.
- [ ] Build a supervised process runner with cancellation and output limits.
- [ ] Add language-server lifecycle management.
- [ ] Add debugger adapter architecture.
- [ ] Design an isolated extension host and compatibility API.
- [ ] Expand desktop integration tests.

## Release maturity
- [ ] Publish stable 1.0 APIs after compatibility and migration policies are established.
- [ ] Separate package release automation from desktop application release automation.
- [ ] Add reproducible signing and provenance practices when infrastructure is ready.

Checked items describe recorded implementation; verify current source and CI before treating a milestone as production-ready.