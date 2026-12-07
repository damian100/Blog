---
title: "Base Relocation"
description: "선호 주소와 실제 적재 주소의 차이가 재배치 항목에 적용되는 과정"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 70
prerequisites: ["binary-analysis/pe-format/va-and-rva"]
related: ["binary-analysis/pe-format/imagebase-and-aslr"]
---

## 어느 값을 조정할까?

이미지 베이스 재배치 테이블은 보정 대상의 위치와 종류를 제공한다. 각 블록은 페이지 RVA와 블록 크기로 시작하고 그 뒤의 항목이 페이지 내 오프셋과 재배치 형식을 나타낸다. 로더는 이 정보로 보정할 위치를 찾는다. [Microsoft의 재배치 블록 형식](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#the-reloc-section-image-only)

## 위치와 그 자리에 저장한 값

예시 블록의 페이지 RVA가 `0x3000`이고 항목 오프셋이 `0x18`이면 보정할 **자리**의 RVA는 `0x3018`이다. 그 자리에 저장한 64비트 값이 `0x140002400`이고 실제 베이스가 선호 베이스보다 `0x20000` 높다면, `DIR64` 보정 뒤 **값**은 `0x140022400`이다. 자리의 RVA와 그 안의 포인터 값은 서로 다른 열에 기록하면 읽기 쉽다.

적재 기준 주소를 직접 바꿔 보는 예시는 [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)에 있다.
