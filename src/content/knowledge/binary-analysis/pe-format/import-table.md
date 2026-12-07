---
title: "Import Table"
description: "의존 DLL의 이름, 가져올 심벌, Import Address Table의 역할"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 80
prerequisites: ["binary-analysis/pe-format/optional-header"]
---

## 어떤 DLL에서 무엇을 가져오는가?

일반 가져오기 디렉터리의 항목은 참조 대상 DLL과 가져올 심벌 목록을 연결한다. 심벌은 이름 또는 ordinal로 식별할 수 있다. 이름을 읽을 때는 디렉터리가 제공하는 RVA를 [섹션의 파일 범위](/knowledge/binary-analysis/pe-format/section-table/)에 대응시킨다. [Microsoft Import Directory Table](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#the-idata-section)

## 파일의 선언과 메모리에서의 값

가져오기 해결 과정에서 로더는 Import Address Table(IAT)의 각 슬롯에 해결한 주소를 기록한다. 따라서 파일에서 본 심벌명과 실행 중 그 슬롯에서 읽은 포인터는 서로 다른 정보를 준다. 예를 들어 DLL과 함수 이름은 **요청한 심벌**을 설명하고, 슬롯의 값은 **그 실행에서 연결된 주소**를 설명한다. [Microsoft Import Address Table](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#import-address-table)

상대편 DLL이 공개하는 이름과 ordinal의 관계는 [Export Table](/knowledge/binary-analysis/pe-format/export-table/)에 있다.
