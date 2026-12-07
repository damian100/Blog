---
title: "Export Table"
description: "DLL이 공개하는 이름과 ordinal을 Export Address Table 항목에 대응시키기"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 90
prerequisites: ["binary-analysis/pe-format/optional-header"]
---

## 이름과 ordinal

DLL의 내보내기 디렉터리에는 Export Address Table과 이름으로 심벌을 찾는 데 필요한 테이블이 있다. 이름 테이블에서 찾은 항목에 대응하는 ordinal 인덱스로 주소 테이블을 참조한다. 이름 없이 ordinal로만 공개되는 항목도 있다. [Microsoft Export Directory](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#the-edata-section-image-only)

## 주소 테이블에서 읽을 수 있는 두 결과

일반 항목에는 이미지 안의 코드나 데이터가 있는 RVA가 들어 있다. 주소 테이블 값이 내보내기 디렉터리 범위 안을 가리키면 다른 DLL의 심벌을 지칭하는 forwarder 문자열일 수 있다. 읽은 정수가 어느 범위를 가리키는지부터 확인하면 코드 위치와 문자열 위치를 구별할 수 있다. [Microsoft Export Address Table](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#export-address-table)

이 정보를 소비하는 이미지의 관점은 [Import Table](/knowledge/binary-analysis/pe-format/import-table/)에서 볼 수 있다.
