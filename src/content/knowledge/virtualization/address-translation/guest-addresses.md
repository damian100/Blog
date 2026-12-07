---
title: "Guest Address Spaces"
description: "가상 머신에서 GVA, GPA, HPA가 각각 어느 좌표계에 속하는지 구분한다."
date: "2026-12-07"
updated: "2026-12-07"
category: "Virtualization"
topic: "Address Translation"
order: 10
prerequisites: ["windows-internals/memory-management/virtual-address-space"]
---

## 물리 주소의 기준

게스트 애플리케이션이 사용하는 가상 주소는 GVA다. 게스트 OS의 페이지 테이블을 통해 얻는 게스트 물리 주소는 GPA이고, 실제 머신의 물리 주소는 HPA다. 같은 가상 머신에서도 관찰 지점에 따라 기록되는 주소의 종류가 달라진다. [Linux KVM 문서의 주소 용어](https://docs.kernel.org/virt/kvm/x86/mmu.html#acronyms)

## 두 기록 비교하기

한 기록이 프로세스 VA이고 다른 기록이 VMM에서 읽은 GPA라면, 숫자를 비교하기 전에 VM과 게스트 주소 공간을 먼저 맞춰야 한다. 게스트 페이징과 EPT가 함께 켜져 있을 때의 두 번째 변환은 [Extended Page Tables](/knowledge/virtualization/address-translation/extended-page-tables/)에서 다룬다.
