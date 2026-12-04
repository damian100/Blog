---
title: Understanding Code Virtualization
description: 가상 명령어와 인터프리터의 실행 흐름 읽기
date: 2026-12-04
category: Reverse Engineering
kind: Reading note
---

## 누가 이 명령을 실행하는가

바이트코드를 읽을 때는 그 명령을 정의한 가상 머신의 명세가 필요하다. 예를 들어 JVM은 피연산자 스택에 정수를 올리고, `iadd`로 두 값을 꺼내 합을 다시 올린다. 바이트코드의 인코딩과 상태 전이는 가상 머신이 정한다. [JVM 명령어 명세](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-6.html#jvms-6.5.iadd)

## 같은 덧셈, 다른 상태 표현

다음은 정수 2와 3을 더하는 작은 비교 예시다. 첫 번째 표기는 JVM의 피연산자 스택을 사용한다.

```text
iconst_2
iconst_3
iadd
```

x86 어셈블리에서는 결과를 담는 레지스터를 직접 지목할 수 있다. 이 예시에서 두 번째 명령이 끝나면 EAX에 5가 들어 있다. 두 코드가 사용하는 임시 상태는 서로 다르다. [Intel 명령어 명세](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)

```asm
mov eax, 2
add eax, 3
```

## 디스패치 루프 읽기

인터프리터의 디스패치 루프는 다음 가상 명령을 읽고 그 명령에 해당하는 동작을 선택한다. 위 예시를 종이에 옮길 때 명령 위치, 실행 전 스택, 실행 후 스택을 한 줄씩 그려 보면 마지막 덧셈이 소비한 값과 남긴 값이 드러난다. 실제 인터프리터의 구현 방식은 달라질 수 있다.
