# FordyCrew

**One bot. A different AI team for every project.**

Connect one bot in Slack, Telegram or Discord. Give your engineering channel a developer and a planner, and your launch channel a designer and a marketer. Ask the manager to delegate or start a message with `@name`.

Already using Agent Hub? Choose **Settings → General → Update**. Your projects, agents, schedules and messenger connections carry over. You can keep using `!hub` and `/hub`.

[Download for Mac](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/FordyCrew_aarch64.dmg) · [Watch in 20 seconds](https://crew.fordy.app/#film) · [Try the demo](https://crew.fordy.app/#demo) · [Team templates](https://crew.fordy.app/#teams) · [한국어](https://crew.fordy.app/ko/)

[![Sample conversation with a project manager, developer and planner](https://crew.fordy.app/card.png)](https://crew.fordy.app/)

Connect a Slack or Discord channel or a Telegram topic to a project folder. Run Codex or Claude Code on your own Mac. Each agent has a role, a session, an engine and its own permissions.

- Ask in the channel. The manager can handle it or delegate once to a single teammate.
- Start with `@Minsu` to address Minsu directly. Reply in a linked thread to continue with its agent.
- Switch projects to switch teams. Schedule recurring work when your Mac is awake and FordyCrew is running.

[How the manager works](https://crew.fordy.app/manager.mp4) · [Direct requests](https://crew.fordy.app/direct.mp4) · [Thread replies](https://crew.fordy.app/thread.mp4)

## First run

1. Use an Apple Silicon Mac running macOS 13 or later. Install and sign in to a supported CLI such as Codex or Claude Code. Your provider's rates and usage limits apply.
2. [Download the DMG](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/FordyCrew_aarch64.dmg), drag FordyCrew to Applications and open it. The app checks for updates. You can also check in Settings → General.
3. Follow the [setup guide](https://crew.fordy.app/#start). Start in a private test channel with a non-sensitive folder and review access before asking for work.
4. After connecting the project, send each line separately. These examples assume Codex is installed.

```text
!hub agent add Minsu developer codex read
!hub agent add Plan planner codex read
!hub agents
@Plan What should we test before shipping?
```

[![The desktop app showing four sample agents and recurring work](https://crew.fordy.app/workspace.jpg)](https://crew.fordy.app/#tour)

## 포디크루로 시작하기

[20초 소개 영상](https://crew.fordy.app/ko/#film) · [매니저에게 환불 오류 조사 맡기기](https://crew.fordy.app/ko/?project=shop-api&route=manager#demo) · [마케터 직접 부르기](https://crew.fordy.app/ko/?project=landing-page&route=direct#demo)

**봇 하나로 프로젝트마다 다른 AI 팀을 운영하세요.** 개발 채널에는 개발자와 기획자를, 출시 채널에는 디자이너와 마케터를 두고 매니저에게 맡기거나 팀원을 직접 부를 수 있습니다.

기존 Agent Hub 사용자라면 **설정 → 일반 → 업데이트**를 이용하세요. 프로젝트, 에이전트, 메신저 연결, 예약, 기존 명령어가 유지됩니다.

Slack·Discord 채널이나 Telegram 주제에 프로젝트 폴더를 연결하세요. 새 요청은 매니저가 직접 처리하거나 팀원 한 명에게 한 번 넘깁니다. 메시지를 `@이름`으로 시작하면 담당자에게 바로 전달됩니다. 연결된 스레드에서는 해당 에이전트와 대화를 이어갈 수 있습니다.

1. Apple Silicon Mac(macOS 13 이상)에서 Codex CLI 또는 Claude Code를 설치하고 로그인하세요.
2. [DMG 설치 파일](https://github.com/BJ-Kim/agent-hub-releases/releases/latest/download/FordyCrew_aarch64.dmg)을 열고 FordyCrew를 응용 프로그램 폴더로 옮기세요.
3. [연결 가이드](https://crew.fordy.app/ko/#start)를 따라 비공개 테스트 채널과 예시 폴더를 연결하세요.
4. [예시 팀](https://crew.fordy.app/ko/#teams)을 고른 뒤 역할과 엔진을 확인하고 명령을 한 줄씩 보내세요. 예약 시각에는 Mac이 깨어 있고 앱이 실행 중이어야 합니다.

앱에서 새 버전을 알려 줍니다. 설정 → 일반에서도 업데이트를 확인할 수 있습니다.

## Media
[Download the media kit](https://crew.fordy.app/FordyCrew-media.zip) · [한영 소개 자료 받기](https://crew.fordy.app/FordyCrew-media.zip)

Two 20-second vertical videos with sample conversations, a desktop screenshot, the app icon and a short introduction in English and Korean.

## Community and safety

[Gallery](https://bj-kim.github.io/agent-hub-gallery/) · [Releases](https://github.com/BJ-Kim/agent-hub-releases/releases) · [Discussions](https://github.com/BJ-Kim/agent-hub-releases/discussions) · [Report a bug](https://github.com/BJ-Kim/agent-hub-releases/issues/new) · [Permissions and privacy](https://crew.fordy.app/#trust)

The site, [Mac releases](https://github.com/BJ-Kim/agent-hub-releases/releases) and feedback are public. The desktop source is private. External AI and messenger services receive data as part of their work. Keep tokens, private messages, local paths and source code out of public reports.

Our current priorities are first-run setup, clarity of manager handoffs and reusable team configurations. Share which step slowed you down and the next role you would add.
