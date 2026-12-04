---
title: Reading Malware Triage Results
description: 파일 분석의 진행 상태와 판정 근거 읽기
date: 2026-12-04
category: Malware Analysis
kind: Reading note
---

## 작업 상태와 파일 판정

파일이 접수됐다는 사실, 분석기가 작업을 끝냈다는 사실, 검토자가 파일을 악성으로 판정했다는 사실은 서로 다른 질문에 답한다. TRUST-TRIAGE의 공개 백엔드 문서도 분석 요청, 초기·심층 결과, 전문가 검토를 각각 기록한다. [TRUST-TRIAGE 백엔드 구조](https://github.com/except-04/trust-triage/blob/main/docs/backend-api/backend-structure.md)

## 무엇이 관찰됐는지 읽기

결과를 검토할 때는 먼저 파일 식별자와 분석 단계를 맞춘다. 이후 초기 분류에서 제공한 정보, 추가 분석에서 관찰한 특징, 사람이 남긴 검토 의견을 순서대로 읽는다. 도구가 실행을 마쳤는지 알 수 없다면 빈 결과의 의미도 아직 열려 있다.

## 검토 기록에 남길 질문

- 어떤 파일과 어떤 분석 단계에서 나온 결과인가?
- 판단에 사용한 관찰은 어디에서 다시 확인할 수 있는가?
- 입력 부족, 도구 중단, 분석가 검토 대기 중 무엇이 남아 있는가?

이 질문들은 분석 결과를 인수인계할 때 다음 사람이 확인할 자료를 정하는 데 쓸 수 있다.
