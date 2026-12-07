---
title: "NT Headers"
description: "PE 서명, COFF 파일 헤더, Optional Header의 경계 읽기"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 20
prerequisites: ["binary-analysis/pe-format/dos-header"]
---

## 서명 뒤에 오는 구조

PE 서명은 4바이트이고 그 뒤에는 20바이트 COFF 파일 헤더가 온다. `Machine`은 대상 머신을, `NumberOfSections`는 뒤에서 읽을 섹션 헤더의 수를 가리킨다. 그다음에 오는 [Optional Header](/knowledge/binary-analysis/pe-format/optional-header/)의 실제 길이는 `SizeOfOptionalHeader`에서 읽는다. [Microsoft COFF 파일 헤더 명세](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#coff-file-header-object-and-image)

## 다음 경계 계산

예를 들어 PE 서명이 파일 오프셋 `0x80`에 있고 `SizeOfOptionalHeader`가 `0xF0`이면 첫 섹션 헤더는 `0x80 + 4 + 20 + 0xF0 = 0x188`에서 시작한다. 실제 자료에서는 헤더가 선언한 길이와 파일에 남은 바이트를 함께 확인한다. 그 위치에서 읽을 항목은 [Section Table](/knowledge/binary-analysis/pe-format/section-table/)에 정리했다.
