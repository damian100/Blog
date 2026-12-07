---
title: "DOS Header"
description: "PE 파일의 시작점에서 서명까지 파일 오프셋으로 이동하는 방법"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 10
---

## PE 서명을 찾는 두 값

Windows 실행 이미지의 맨 앞에는 DOS 헤더가 있다. 처음 두 바이트는 `MZ`이고, 파일 오프셋 `0x3C`에 있는 4바이트 값 `e_lfanew`는 PE 서명이 시작되는 **파일 오프셋**이다. [Microsoft PE 명세의 MS-DOS stub](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#ms-dos-stub-image-only)

## 작은 읽기 예시

`0x3C`에서 읽은 값이 `0xF8`이라고 가정하자. 파일 시작에서 `0xF8`바이트 떨어진 곳이 다음 확인 위치다. 그곳에 `50 45 00 00` 서명이 있는지 읽고, 바로 뒤의 [NT Headers](/knowledge/binary-analysis/pe-format/nt-headers/)로 넘어간다. 덤프 주소나 이미지 베이스를 이 계산에 더할 필요는 없다. 파일과 메모리의 좌표를 함께 다룰 때는 [VA & RVA](/knowledge/binary-analysis/pe-format/va-and-rva/)를 참고한다.
