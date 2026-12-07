---
title: "Optional Header"
description: "PE32와 PE32+를 구분하고 이미지 배치와 데이터 디렉터리 필드를 해석하기"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 30
prerequisites: ["binary-analysis/pe-format/nt-headers"]
---

## Magic에서 형식을 결정한다

실행 이미지에는 Optional Header가 필요하다. 첫 필드인 `Magic` 값 `0x10B`는 PE32, `0x20B`는 PE32+를 뜻한다. 두 형식에서 일부 필드 폭과 배치가 달라지므로, 이 값을 먼저 확인해야 뒤의 값을 올바른 위치에서 읽을 수 있다. [Microsoft Optional Header 명세](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#optional-header-image-only)

## 헤더 안의 주소는 같은 단위를 쓰지 않는다

`ImageBase`는 원하는 적재 기준 주소이고 `AddressOfEntryPoint`는 이미지 시작을 기준으로 한 RVA다. `FileAlignment`와 `SectionAlignment`는 각각 파일과 메모리의 정렬을 설명한다. [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)의 숫자 예시에서 기준 주소와 상대 거리를 따로 확인할 수 있다.

데이터 디렉터리를 읽을 때는 `NumberOfRvaAndSizes`와 헤더의 실제 길이를 확인한다. 가져오기 정보의 출발점은 [Import Table](/knowledge/binary-analysis/pe-format/import-table/), 내보내기 정보의 출발점은 [Export Table](/knowledge/binary-analysis/pe-format/export-table/)에서 이어진다.
