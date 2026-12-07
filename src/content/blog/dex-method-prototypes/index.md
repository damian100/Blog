---
title: Reading a DEX Method Prototype
description: Android DEX에서 이름과 shorty가 같은 두 메서드를 매개변수 타입으로 구분하는 법
date: 2026-12-07
category: Reverse Engineering
kind: Reading note
draft: false
---

## 이름이 같은 두 메서드

Android 앱에서 `total`이라는 메서드를 발견했다고 하자. 같은 클래스에 정수 배열을 받는 `total`과 바이트 배열을 받는 `total`이 함께 있다면 이름만 적어 둔 메모로는 나중에 어느 쪽을 읽었는지 찾기 어렵다. 다음 두 선언은 이 차이를 설명하기 위해 만든 예시다.

| 메서드 선언 | 매개변수와 반환 타입 표기 |
| --- | --- |
| `long total(int[] values, int count)` | `([II)J` |
| `long total(byte[] values, int count)` | `([BI)J` |

괄호 안을 왼쪽부터 읽으면 첫 줄의 `[I`는 정수 배열이고 그다음 `I`는 정수다. 둘째 줄의 `[B`는 바이트 배열이다. 닫는 괄호 뒤의 `J`는 두 메서드 모두 `long`을 반환한다는 뜻이다. 이 괄호 표기는 타입을 한 줄에 적는 방식이다. [JVM 메서드 디스크립터 표기](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-4.html#jvms-4.3.3) · [DEX 타입 디스크립터](https://source.android.com/docs/core/runtime/dex-format#typedescriptor)

## DEX 안에서는 무엇을 따라갈까?

DEX의 `method_id_item`에는 메서드 이름을 가리키는 `name_idx`, 정의한 타입을 가리키는 `class_idx`, 프로토타입을 가리키는 `proto_idx`가 있다. 마지막 인덱스로 찾은 `proto_id_item`에는 반환 타입의 `return_type_idx`와 매개변수 타입 목록의 위치인 `parameters_off`가 담겨 있다. 예시의 두 `total`을 구분하려면 이 목록의 첫 번째 타입을 읽으면 된다. [DEX의 메서드 항목](https://source.android.com/docs/core/runtime/dex-format#method-id-item) · [프로토타입 항목](https://source.android.com/docs/core/runtime/dex-format#proto-id-item)

## 두 메서드의 shorty가 모두 JLI인 이유

프로토타입의 `shorty_idx`는 타입을 짧게 나타낸 문자열을 가리킨다. 여기서는 반환 타입을 먼저 쓴다. `long`은 `J`, 배열과 클래스 같은 참조 타입은 `L`, `int`는 `I`다. 그래서 위 두 선언의 shorty는 모두 `JLI`다. 첫 번째 매개변수의 원소 타입을 알고 싶을 때는 상세 타입 목록에 있는 `[I` 또는 `[B`까지 확인해야 한다. [Android의 ShortyDescriptor 정의](https://source.android.com/docs/core/runtime/dex-format#shortydescriptor)

디컴파일 화면에서 발견한 메서드를 풀이에 남길 때는 클래스 이름, 메서드 이름, 전체 매개변수와 반환 타입을 한 줄에 적어 두면 같은 호출을 다시 찾을 수 있다. Android 문제와 풀이를 함께 읽을 수 있는 예는 프로젝트 소개에 모았다. [리버싱 CTF 문제와 풀이](../../projects/reversing-ctf-writeups/)
