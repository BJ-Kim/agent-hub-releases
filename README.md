# Agent Hub by Permact

**One project. One chat. A whole AI team.**

[Download for Mac](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/Agent-Hub_aarch64.dmg) · [Try the demo](https://bj-kim.github.io/agent-hub-releases/#demo) · [Team templates](https://bj-kim.github.io/agent-hub-releases/#teams) · [한국어](https://bj-kim.github.io/agent-hub-releases/ko/)

[![Sample conversation with a project manager, developer and planner](docs/card.png)](https://bj-kim.github.io/agent-hub-releases/)

Connect a Slack or Discord channel or a Telegram topic to a project folder. Run Codex or Claude Code on your own Mac. Each agent has a role, a session, an engine and its own permissions.

- Ask in the channel. The manager can handle it or delegate once to a single teammate.
- Start with `@Minsu` to address Minsu directly. Reply in a linked thread to continue with its agent.
- Switch projects to switch teams. Schedule recurring work when your Mac is awake and Agent Hub is running.

[How the manager works](https://bj-kim.github.io/agent-hub-releases/manager.mp4) · [Direct requests](https://bj-kim.github.io/agent-hub-releases/direct.mp4) · [Thread replies](https://bj-kim.github.io/agent-hub-releases/thread.mp4)

## First run

1. Use an Apple Silicon Mac running macOS 13 or later. Install and sign in to a supported CLI such as Codex or Claude Code. Your provider's rates and usage limits apply.
2. [Download the DMG](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/Agent-Hub_aarch64.dmg), drag Agent Hub to Applications and open it. The app checks for updates. You can also check in Settings → General.
3. Follow the [setup guide](https://bj-kim.github.io/agent-hub-releases/#start). Start in a private test channel with a non-sensitive folder and review access before asking for work.
4. After connecting the project, send each line separately. These examples assume Codex is installed.

```text
!hub agent add Minsu developer codex read
!hub agent add Plan planner codex read
!hub agents
@Plan What should we test before shipping?
```

[![The desktop app showing four sample agents and recurring work](docs/workspace.jpg)](https://bj-kim.github.io/agent-hub-releases/#tour)

## 한국어로 시작하기

Slack·Discord 채널이나 Telegram 주제에 프로젝트 폴더를 연결하세요. 새 요청은 매니저가 직접 처리하거나 팀원 한 명에게 한 번 넘깁니다. 메시지를 `@이름`으로 시작하면 담당자에게 바로 전달됩니다. 연결된 스레드에서는 해당 에이전트와 대화를 이어갈 수 있습니다.

1. Apple Silicon Mac(macOS 13 이상)에서 Codex CLI 또는 Claude Code를 설치하고 로그인하세요.
2. [DMG 설치 파일](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/Agent-Hub_aarch64.dmg)을 열고 Agent Hub를 응용 프로그램 폴더로 옮기세요.
3. [연결 가이드](https://bj-kim.github.io/agent-hub-releases/ko/#start)를 따라 비공개 테스트 채널과 예시 폴더를 연결하세요.
4. [예시 팀](https://bj-kim.github.io/agent-hub-releases/ko/#teams)을 고른 뒤 역할과 엔진을 확인하고 명령을 한 줄씩 보내세요. 예약 시각에는 Mac이 깨어 있고 앱이 실행 중이어야 합니다.

앱에서 새 버전을 알려 줍니다. 설정 → 일반에서도 업데이트를 확인할 수 있습니다.

## Community and safety

[Gallery](https://bj-kim.github.io/agent-hub-gallery/) · [Releases](https://github.com/BJ-Kim/agent-hub-releases/releases) · [Discussions](https://github.com/BJ-Kim/agent-hub-releases/discussions) · [Report a bug](https://github.com/BJ-Kim/agent-hub-releases/issues/new) · [Permissions and privacy](https://bj-kim.github.io/agent-hub-releases/#trust)

This public repository hosts distribution files, the product site and feedback. The desktop source is private. External AI and messenger services receive data as part of their work. Keep tokens, private messages, local paths and source code out of public reports.

Our current priorities are first-run setup, clarity of manager handoffs and reusable team configurations. Share which step slowed you down and the next role you would add.
