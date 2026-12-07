---
title: "Section Table"
description: "디스크 바이트 범위와 메모리에 배치되는 섹션 범위 비교하기"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 40
prerequisites: ["binary-analysis/pe-format/nt-headers"]
---

## 헤더 한 행이 설명하는 두 범위

섹션 헤더에는 디스크의 시작 위치 `PointerToRawData`와 길이 `SizeOfRawData`가 있다. `VirtualAddress`와 `VirtualSize`는 같은 섹션을 이미지 안에서 설명한다. 정렬 또는 초기값이 없는 데이터 때문에 두 길이는 다를 수 있다. [Microsoft 섹션 테이블 명세](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#section-table-section-headers)

## 파일에 대응하는 바이트 찾기

예시 섹션의 시작 RVA가 `0x2000`, 파일 시작이 `0x600`이고 찾는 RVA가 `0x2120`이면 섹션 내 거리는 `0x120`이다. 이 거리가 원시 데이터 범위에 있고 파일에 해당 바이트가 있다면 파일 오프셋은 `0x720`이다. 메모리에서 0으로 채우는 꼬리 부분까지 이 공식을 기계적으로 적용하면 존재하지 않는 파일 바이트를 가리킬 수 있다.

좌표계의 차이는 [VA & RVA](/knowledge/binary-analysis/pe-format/va-and-rva/)에서, 두 섹션의 범위를 비교하는 예시는 연구 아카이브에서 읽을 수 있다. [PE Section Overlapping](/research/pe-section-overlap/)
