---
title: TRUST-TRIAGE
description: 머신러닝 기반 악성코드 분류와 PE 심층 분석
date: 2026-12-04
updated: 2026-12-07
tags: [Python, FastAPI, Machine Learning]
featuredOrder: 2
repoURL: https://github.com/except-04/trust-triage
---

## 어떤 파일을 다시 살펴볼 것인가

Windows 실행 파일을 분석하는 KISIA 5인 팀 프로젝트다. 1차 판정의 신뢰도에 따라 자동 판정, 심층 분석, 분석가 검토로 이어지는 경로를 설계했다. 분석가는 모델 점수와 함께 파일에서 관찰한 근거를 살펴볼 수 있다. [팀 프로젝트 저장소](https://github.com/except-04/trust-triage)

## 내 역할

PE 특징 추출과 정적·동적 심층 분석 로직을 담당했다. 파일에서 추출한 특징과 각 분석 도구의 관찰 결과를 후속 검토에 사용할 수 있도록 연결하는 작업이다. [공개 프로필의 기여 설명](https://github.com/damian100/damian100#trust-triage)

특징을 추출한 뒤에는 모델이 기대하는 순서로 열을 전달해야 한다. 선택기에 합성 배열을 넣어 원본 열의 순서가 바뀌었을 때의 동작을 확인했다. [PE 특징 순서 검증 보고서](../../research/pe-feature-order/)

추출 결과와 함께 보관하는 열 이름, 자료형, 스키마 버전은 지식 문서에 정리했다. [PE Feature Schema](/knowledge/malware-analysis/static-triage/feature-schema/)

## 분석 결과를 읽을 때

파일을 끝까지 분석했지만 관찰 정보가 부족한 경우와 도구가 중간에 멈춘 경우에는 다음 검토가 달라진다. 분석 상태와 보류 사유를 함께 남겨야 분석가가 재실행할지, 다른 근거를 찾을지 판단할 수 있다.
