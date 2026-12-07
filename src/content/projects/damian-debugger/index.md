---
title: DamianDebugger
description: Intel VT-x 기반 하이퍼바이저 디버거
date: 2026-12-04
updated: 2026-12-07
tags: [C/C++, UEFI, x86-64]
featuredOrder: 1
repoURL: https://github.com/damian100/VMM-Debugger
---

## 실행을 관찰하는 위치

운영체제 아래에서 Windows x64의 실행 상태를 살펴보기 위한 개인 학습 프로젝트다. 공개 저장소에는 UEFI 단계에서 불러오는 VMM과 상태를 확인하는 클라이언트가 있다. Intel VT-x와 EPT가 주요 연구 주제다. [VMM-Debugger 저장소](https://github.com/damian100/VMM-Debugger)

메모리 관찰에 쓰이는 게스트 가상 주소, 게스트 물리 주소, 호스트 물리 주소의 관계를 4 KiB 페이지 예시로 정리했다. [EPT 주소 변환 노트](../../research/guest-address-translation/)

## 내 역할

기능 아이디어와 전체 구조, 작동 방식의 방향을 제안했다. 구현 과정에서 AI를 활용했고, 저수준 동작은 계속 학습하고 있다. [공개 프로필의 프로젝트 설명](https://github.com/damian100/damian100#projects)

## 디버거 화면

왼쪽에는 디스어셈블리와 메모리, 오른쪽에는 레지스터와 스택이 놓인다. 아래 이미지는 기존 공개 포트폴리오에 수록한 클라이언트 화면이다. [공개 포트폴리오의 원본 이미지](https://github.com/damian100/damian100.github.io/blob/main/assets/img/damian-debugger-dashboard.jpg)

![디스어셈블리, 레지스터, 스택을 함께 보여 주는 DamianDebugger 클라이언트](./dashboard.jpg)

화면의 주소를 정적 분석 도구에서 읽은 위치와 대조할 때는 모듈의 기준 주소를 맞춘다. [Static and Dynamic Address Mapping](/knowledge/reverse-engineering/static-analysis/address-mapping/)
