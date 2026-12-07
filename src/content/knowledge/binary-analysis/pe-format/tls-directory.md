---
title: "TLS Directory"
description: "스레드별 초기 데이터와 TLS 디렉터리에서 사용하는 주소 단위"
date: "2026-12-07"
updated: "2026-12-07"
category: "Binary Analysis"
topic: "PE Format"
order: 100
prerequisites: ["binary-analysis/pe-format/va-and-rva"]
---

## 스레드마다 독립적인 값

Thread Local Storage는 같은 프로세스의 각 스레드가 자기 값을 보관하는 방식이다. 정적 TLS를 사용하는 PE 이미지에는 스레드별 저장 공간을 초기화하는 데 사용할 데이터와 추가로 0을 채울 크기 등이 기술된다. [Windows Thread Local Storage](https://learn.microsoft.com/en-us/windows/win32/procthread/thread-local-storage)

## 디렉터리 위치와 내부 필드

Optional Header의 데이터 디렉터리에서 TLS 디렉터리 자체를 찾을 때는 RVA를 사용한다. 반면 TLS 디렉터리 내부의 초기 데이터 시작·끝 주소 필드는 VA다. 예를 들어 디스크 이미지에서 시작 VA를 읽어 파일 바이트를 찾으려면 선호 베이스로 RVA를 구하고, 그 RVA가 속한 섹션을 확인한다. [Microsoft TLS Directory](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#the-tls-directory)

메모리에서 이미 보정된 값을 읽을 때의 기준점은 [ImageBase & ASLR](/knowledge/binary-analysis/pe-format/imagebase-and-aslr/)에 정리했다.
