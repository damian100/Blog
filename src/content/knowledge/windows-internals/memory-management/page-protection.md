---
title: "Page Protection"
description: "주소가 매핑된 사실과 읽기·쓰기·실행 권한을 따로 기록하기"
date: "2026-12-07"
updated: "2026-12-07"
category: "Windows Internals"
topic: "Memory Management"
order: 20
prerequisites: ["windows-internals/memory-management/virtual-address-space"]
---

## 같은 페이지, 다른 접근

메모리가 매핑되어 있어도 허용되는 접근은 페이지 보호 속성에 따라 달라진다. Windows의 `PAGE_READONLY`, `PAGE_READWRITE`, `PAGE_EXECUTE_READ`는 각각 다른 접근 조합을 표현한다. `PAGE_NOACCESS`인 영역에 접근하면 예외가 발생한다. [Windows 메모리 보호 상수](https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection-constants)

## 덤프에서 함께 읽을 정보

실패한 접근을 설명하려면 주소, 접근 종류, 그 시점에 관찰한 보호 상태가 필요하다. 파일의 섹션 헤더가 가리키는 초기 특성과 실행 시점의 페이지 상태도 구분해 기록한다. 실행 권한 관련 중지 코드를 읽는 예시는 연구 아카이브에 있다. [Investigating Windows BugCheck 0xFC](/research/bugcheck-0xfc/)
