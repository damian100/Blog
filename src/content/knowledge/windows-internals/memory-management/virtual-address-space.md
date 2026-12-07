---
title: "Virtual Address Space"
description: "프로세스가 보는 주소와 그 주소가 속한 매핑을 구분한다."
date: "2026-12-07"
updated: "2026-12-07"
category: "Windows Internals"
topic: "Memory Management"
order: 10
---

## 주소에는 소유자가 있다

Windows의 각 사용자 프로세스는 자신의 가상 주소 공간을 본다. 두 프로세스에서 같은 숫자의 VA가 나타나더라도 서로 다른 매핑일 수 있다. 한편 공유 매핑을 이용하면 여러 프로세스가 물리 메모리의 같은 내용을 볼 수도 있다. [Microsoft Virtual Address Space](https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space)

## 관찰 기록의 단위

예를 들어 모듈 안의 명령 위치를 적을 때는 프로세스, 모듈의 빌드, 실제 적재 주소, 그 주소에서의 오프셋을 함께 적는다. 같은 빌드를 다시 실행해도 적재 주소는 달라질 수 있다. 모듈을 기준으로 위치를 맞추는 예시는 [VA & RVA](/knowledge/binary-analysis/pe-format/va-and-rva/)에 있다.

해당 영역에서 읽기와 실행이 각각 허용되는지는 [Page Protection](/knowledge/windows-internals/memory-management/page-protection/)에서 이어진다.
