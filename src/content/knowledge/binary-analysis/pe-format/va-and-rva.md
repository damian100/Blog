---
title: "VA & RVA"
description: "실제 가상 주소에서 모듈 시작 주소를 빼서 이미지 내부의 위치를 구한다."
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 50
related: ["binary-analysis/pe-format/section-table"]
---

## 주소의 기준점

VA는 프로세스의 가상 주소다. RVA는 이미지 시작에서 해당 위치까지의 바이트 거리다. 같은 빌드의 이미지를 다른 기준 주소에 매핑해도 같은 이미지 내부 위치의 RVA는 유지된다. 파일 오프셋은 파일 시작을 기준으로 한다. [Microsoft PE 명세의 VA와 RVA](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#general-concepts)

## 한 바이트를 두 방식으로 기록하기

모듈이 `0x140020000`에 적재되었고 관찰한 주소가 `0x140022400`이면 그 위치의 RVA는 `0x2400`이다. 아래 C++ 예시는 차이를 컴파일 시점에 확인한다.

```cpp
#include <cstdint>

constexpr std::uint64_t loaded_base = 0x140020000;
constexpr std::uint64_t observed_va = 0x140022400;
static_assert(observed_va - loaded_base == 0x2400);
```

해당 주소가 어느 모듈 범위에 속하는지 먼저 확인한 뒤, 모듈 식별 정보와 RVA를 함께 기록한다. 적재 위치가 달라질 때의 변화는 [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)에서 조작해 볼 수 있다.
