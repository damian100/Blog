---
title: PE Section Overlapping
description: PE 섹션의 파일 범위와 가상 주소 범위 구분하기
date: 2026-12-04
updated: 2026-12-07
category: Binary Analysis
kind: Reading note
---

## 파일 오프셋과 RVA

PE 섹션 헤더에서 `PointerToRawData`와 `SizeOfRawData`는 파일에 저장된 데이터의 위치와 크기를 나타낸다. `VirtualAddress`는 이미지 베이스에 대한 상대 가상 주소(RVA)이고, `VirtualSize`는 메모리에 올라간 섹션의 크기다. 파일 정렬 때문에 원시 데이터 크기와 가상 크기가 다를 수 있다. [Microsoft PE/COFF 명세, Section Table](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#section-table-section-headers)

## 구간 끝을 포함하지 않는 표기

파일 범위를 `[begin, end)`로 쓰면 한 섹션의 끝이 다음 섹션의 시작과 같은 경우를 자연스럽게 구분할 수 있다. 아래 C 예시는 두 32비트 필드를 더하기 **전**에 폭을 넓혀 끝 오프셋을 계산한다.

```c
#include <stdint.h>

uint64_t raw_end(uint32_t offset, uint32_t size) {
    return (uint64_t)offset + size;
}
```

두 구간이 비어 있지 않고 서로의 끝보다 앞에서 시작하면 교집합이 있다. 아래는 이 관계만 나타낸 C++ 예시다.

```cpp
#include <cstdint>

struct Range {
    std::uint64_t begin;
    std::uint64_t end;
};

bool overlaps(Range a, Range b) {
    return a.begin < a.end && b.begin < b.end
        && a.begin < b.end && b.begin < a.end;
}
```

## 관찰을 기록하는 단위

겹침을 기록할 때는 섹션 이름과 헤더 순서, 어느 좌표계에서 계산한 범위인지, 실제 파일 길이를 함께 적는다. 디스크 구간의 교집합만으로 Windows 로더의 처리 결과나 파일의 악성 여부까지 결정할 수는 없다.

같은 섹션을 실행 중인 모듈과 대조할 때는 파일 오프셋에서 RVA를 구하고 그 실행의 모듈 베이스를 사용한다. [Section Table](/knowledge/binary-analysis/pe-format/section-table/) · [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)
