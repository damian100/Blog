---
title: Following an Address Through EPT
description: 4 KiB 페이지 예시로 게스트 가상 주소가 두 단계의 변환을 거치는 과정을 따라간다.
date: 2026-12-07
updated: 2026-12-07
category: Virtualization
kind: Reading note
draft: false
---

## 로그에 적힌 ‘물리 주소’는 누구의 주소인가?

DamianDebugger의 공개 README에는 게스트 페이지 테이블과 Intel의 EPT(Extended Page Tables)가 함께 등장한다. 디버거 화면에서 본 주소 한 개를 로그와 대조하려면 먼저 그 숫자가 어느 주소 공간에 속하는지 알아야 한다. 게스트 프로세스가 보는 가상 주소, 게스트 OS가 보는 물리 주소, 실제 머신의 물리 주소에는 서로 다른 이름이 붙는다. [DamianDebugger README](https://github.com/damian100/VMM-Debugger/blob/7de2a399bf5b81af108fccccae22424e721f22d1/README.md) · [Linux KVM 문서의 주소 용어](https://docs.kernel.org/virt/kvm/x86/mmu.html#acronyms)

## 같은 바이트에 붙는 세 주소

게스트 페이징과 EPT를 모두 사용하는 x86 환경을 생각해 보자. 게스트 페이지 테이블은 가상 주소(GVA)를 게스트 물리 주소(GPA)로 바꾼다. EPT는 그 GPA가 어느 호스트 물리 주소(HPA)에 대응하는지 정한다. 첫 번째 변환의 결과가 두 번째 변환의 입력이다. [KVM 문서의 주소 변환 설명](https://docs.kernel.org/virt/kvm/x86/mmu.html#translation)

아래는 두 단계 모두 4 KiB 페이지를 사용한다고 가정한 숫자 예시다. 각 단계에서 페이지 시작 주소는 `0x00401000`, `0x001B7000`, `0x00C39000`으로 바뀐다. 관찰할 바이트는 페이지 시작에서 `0x2A0`만큼 떨어져 있으므로, 세 주소의 마지막 세 자리에는 같은 값이 남는다.

```mermaid
flowchart TB
    accTitle: 한 바이트의 게스트 가상 주소, 게스트 물리 주소, 호스트 물리 주소
    accDescr: 두 단계 모두 4 KiB 페이지를 사용하는 예시다. 게스트 페이지 테이블과 EPT를 차례로 거쳐도 페이지 안의 오프셋 0x2A0은 유지된다.
    GVA["GVA · 0x004012A0"] -->|게스트 페이지 테이블| GPA["GPA · 0x001B72A0"]
    GPA -->|EPT| HPA["HPA · 0x00C392A0"]
```

## 두 관찰을 나란히 놓을 때

먼저 두 기록에 쓰인 주소 종류를 맞춘다. 게스트 물리 주소에서 호스트 물리 주소에 이르는 두 번째 단계는 EPT 문서에서 다시 살펴볼 수 있다. [Extended Page Tables](/knowledge/virtualization/address-translation/extended-page-tables/)

예를 들어 한 로그에 `GPA 0x001B72A0`, 다른 로그에 `HPA 0x00C392A0`이 적혀 있다면 위 매핑에서는 두 기록이 같은 바이트를 가리킨다. 반대로 두 게스트가 똑같은 GPA를 기록해도 각각의 EPT 매핑에 따라 HPA는 달라질 수 있다. 기록에 주소의 종류, 어느 VM에서 관찰했는지, 당시 매핑을 함께 남기면 이 두 상황을 구별할 수 있다. VMX root와 non-root가 전환되는 과정은 별도의 글에서 다룬다. [Inside Intel VT-x](../intel-vt-x/)
