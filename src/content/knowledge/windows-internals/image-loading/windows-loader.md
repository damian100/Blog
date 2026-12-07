---
title: "Windows PE Loading Process"
description: "PE 헤더를 파일 구조에서 실행 중인 모듈의 주소와 의존성으로 연결한다."
date: "2026-12-07"
updated: "2026-12-07"
category: "Windows Internals"
topic: "Image Loading"
order: 10
prerequisites: ["binary-analysis/pe-format/nt-headers","windows-internals/memory-management/virtual-address-space"]
related: ["binary-analysis/pe-format/imagebase-and-aslr","binary-analysis/pe-format/import-table"]
---

## 디스크의 구조에서 메모리 이미지로

PE 헤더에는 이미지의 크기와 정렬, 섹션별 가상 위치, 초기 데이터 위치가 들어 있다. 파일의 섹션 바이트는 이 정보를 기준으로 이미지의 가상 범위에 대응한다. 헤더의 `ImageBase`와 실제 매핑 위치를 비교하면 [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)에서 설명한 적재 차이를 계산할 수 있다. [Microsoft PE Format](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format)

## 로더가 해석하는 정보

다음 그림은 매핑, 재배치, 가져오기 과정에서 로더가 각각 어느 정보를 참조하는지 보여 준다.

```mermaid
flowchart TB
    accTitle: PE 이미지와 로더가 참조하는 정보
    accDescr: 섹션 테이블은 매핑할 범위를, 재배치 테이블은 주소 보정 위치를, 가져오기 디렉터리는 의존 심벌을 설명한다.
    PE["PE headers"] --> S["Section mapping"]
    PE --> R["Base relocations"]
    PE --> I["Import resolution"]
```

모듈의 실제 베이스가 다르면 [재배치 항목](/knowledge/binary-analysis/pe-format/base-relocation/)이 어떤 값을 조정할지 알려 준다. [가져오기 테이블](/knowledge/binary-analysis/pe-format/import-table/)은 다른 모듈에서 연결할 심벌을 알려 준다. 한 번의 로딩을 설명할 때는 확인한 파일 버전과 관찰한 프로세스의 실제 모듈 주소를 함께 적는다.
