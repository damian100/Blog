---
title: Investigating Windows BugCheck 0xFC
description: NX 페이지 실행 오류에서 주소와 페이지 권한을 읽는 법
date: 2026-12-04
updated: 2026-12-07
category: Windows Internals
kind: Reading note
---

## 중지 코드가 말해 주는 것

`ATTEMPTED_EXECUTE_OF_NOEXECUTE_MEMORY`는 실행 권한이 없는 메모리에서 Windows가 명령어 실행 시도를 감지했다는 뜻이다. 이 코드를 하이퍼바이저 디버깅 중에 만나더라도 중지 코드 하나만으로 원인을 특정할 수는 없다. 이 글은 Microsoft의 중지 코드 명세를 정리한 읽기 노트다. [Microsoft의 0xFC 정의](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0xfc---attempted-execute-of-noexecute-memory)

## 주소와 페이지 테이블 엔트리

첫 번째 인수는 실행하려고 한 가상 주소다. 두 번째는 그 주소에 해당하는 페이지 테이블 엔트리(PTE)의 값이다. 전자는 **어디에서** 실행하려 했는지를, 후자는 **어떤 속성의 페이지였는지**를 읽는 출발점이다. 세 번째와 네 번째 인수는 예약 필드다.

아래는 WinDbg 출력의 필드 배치를 설명하는 예시다. 꺾쇠 안은 실제 덤프에서 읽어야 하는 값이다. [WinDbg의 .bugcheck 명령](https://learn.microsoft.com/en-us/windows-hardware/drivers/debuggercmds/-bugcheck--display-bug-check-data-)

```windbg
0: kd> .bugcheck
Bugcheck code 000000FC
Arguments <virtual-address> <pte-value> <reserved> <reserved>
```

## 덤프에서 추가로 확인할 맥락

하나의 주소에는 실행 시점과 실행 환경이 빠져 있다. 덤프를 기록할 때는 Windows 빌드, 가상화 환경, 심볼 일치 여부, 중지 직전 호출 흐름을 함께 남기면 후속 분석에서 같은 관찰을 다시 찾을 수 있다.

같은 가상 주소에서 읽기와 실행이 서로 다른 결과를 내는 이유는 페이지 보호 속성에서 찾을 수 있다. [Page Protection](/knowledge/windows-internals/memory-management/page-protection/)
