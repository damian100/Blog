---
title: "Extended Page Tables"
description: "Intel EPT가 게스트 물리 페이지와 호스트 물리 페이지를 연결하는 방식"
date: "2026-12-07"
updated: "2026-12-07"
category: "Virtualization"
topic: "Address Translation"
order: 20
prerequisites: ["virtualization/address-translation/guest-addresses"]
---

## 두 번째 주소 변환

Intel의 EPT는 게스트 물리 주소를 호스트 물리 주소에 대응시킨다. 게스트 OS가 가상 주소를 물리 주소에 대응시키는 과정과 결합하면 한 메모리 접근을 두 주소 공간의 관점에서 설명할 수 있다. [Linux KVM의 2차원 페이징 설명](https://docs.kernel.org/virt/kvm/x86/mmu.html#translation)

## 페이지 안의 거리

두 단계 모두 4 KiB 페이지라면 각 매핑이 페이지의 시작을 바꾸어도 내부의 바이트 거리는 보존된다. 예를 들어 페이지 안에서 `0x120`만큼 떨어진 바이트는 두 번째 변환 뒤에도 대응 페이지의 시작에서 `0x120` 떨어져 있다. 실제 숫자가 든 도식과 관찰 기록 예시는 연구 아카이브에 있다. [Following an Address Through EPT](/research/guest-address-translation/)
