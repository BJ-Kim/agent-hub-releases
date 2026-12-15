# Agent Hub

Slack · Discord · Telegram에서 내 컴퓨터의 AI 코딩 에이전트(Claude Code, Codex 등)에게 일을 맡기는 데스크톱 앱입니다.
이 저장소에는 설치 파일만 있습니다.

## 설치 (macOS, Apple Silicon)

1. [최신 버전](https://github.com/BJ-Kim/agent-hub-releases/releases/latest)에서 `Agent-Hub_<버전>_aarch64.dmg`를 받습니다.
2. 받은 파일을 열고 Agent Hub를 Applications 폴더로 끌어다 놓습니다.
3. Agent Hub를 엽니다. 이 앱은 아직 Apple의 확인(공증)을 받지 않아서 처음 한 번은 macOS가 열기를 막습니다. 아래 둘 중 하나로 엽니다.
   - 시스템 설정 → 개인정보 보호 및 보안으로 가서 아래로 내린 뒤 `그래도 열기`를 누릅니다. 경고가 한 번 더 뜨면 `열기`를 누릅니다. ([Apple 안내](https://support.apple.com/ko-kr/102445))
   - 또는 터미널에서 다음을 한 번 실행합니다.

     ```sh
     xattr -dr com.apple.quarantine "/Applications/Agent Hub.app"
     ```

4. 앱이 열리면 쓸 메신저를 고르고 안내를 따라 연결합니다.

AI 도구(Claude Code, Codex 등)는 따로 설치돼 있어야 합니다. 앱이 설치된 것을 찾아서 씁니다.

## 업데이트

새 버전이 나오면 앱 오른쪽 아래에 알림이 뜹니다. `업데이트`를 누르면 받아서 설치한 뒤 앱이 다시 시작됩니다.
다시 시작할 때 열려 있던 터미널은 닫혔다가 같은 모양으로 다시 열립니다.
설정 → 일반에서 직접 확인할 수도 있습니다.

## 지원하는 컴퓨터

지금은 Apple Silicon Mac용 파일만 올립니다. Intel Mac, Windows, Linux용 파일은 아직 없습니다.
