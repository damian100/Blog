---
title: When PE Feature Columns Change Order
description: TRUST-TRIAGE의 특징 선택기에 열 순서를 바꾼 배열을 넣고, 어떤 입력에서 오류를 발견하는지 확인했다.
date: 2026-12-07
updated: 2026-12-07
category: Malware Analysis
kind: Research report
draft: false
---

## 길이가 같은 두 입력

파일 크기가 2,048바이트이고 섹션이 3개, 임포트가 12개라고 가정하자. 이를 모델에 전달할 때 섹션 수와 임포트 수의 자리를 바꿔도 배열에는 여전히 숫자 세 개가 들어 있다. TRUST-TRIAGE의 특징 선택기는 어느 시점에 이 차이를 발견할까? 프로젝트에서 PE 특징 추출과 모델 입력 선택을 연결한 변경을 기준으로 확인했다. [기능을 도입한 PR #10](https://github.com/except-04/trust-triage/pull/10)

## 검증 환경과 입력

아래에서 스키마는 원본 열의 이름, 순서, 자료형을 기술하고 선택기는 이 가운데 모델에 들어갈 열을 정한다. [PE Feature Schema](/knowledge/malware-analysis/static-triage/feature-schema/)

Windows x64, CPython 3.12.14, NumPy 2.3.5에서 PR 병합 커밋 `bd2377f`의 `FeatureSchema`와 `FeatureSelector`를 실행했다. 데이터를 쉽게 따라갈 수 있도록 `demo-v1`이라는 합성 스키마를 만들었다. 원본 열은 `byte_size`, `section_count`, `import_count` 순서다. [해당 버전의 스키마 구현](https://github.com/except-04/trust-triage/blob/bd2377f5ea2eb4fde4953b375cdd119a5a36e36c/src/trust_triage/feature_extraction/schema.py#L48)

선택할 열은 `FeatureSelector.from_feature_names`에 `import_count`, `section_count` 순서로 전달했다. 선택기가 계산한 원본 위치는 0부터 셌을 때 `(2, 1)`이었다. 아래 세 호출은 모두 `select_vector`에 같은 스키마 버전을 전달했다. 달라진 것은 값의 배치와 원본 열 이름을 함께 전달했는지 여부다. [특징 선택과 메타데이터 검증 코드](https://github.com/except-04/trust-triage/blob/bd2377f5ea2eb4fde4953b375cdd119a5a36e36c/src/trust_triage/feature_extraction/selection.py#L295)

## 세 번의 호출에서 관찰한 결과

| 원본 열 이름 | 입력 값 | 결과 |
| --- | --- | --- |
| 원래 순서 | `[2048, 3, 12]` | `[12.0, 3.0]` 반환 |
| 뒤의 두 이름을 교환 | `[2048, 12, 3]` | 이름 불일치로 중단 |
| 이름 생략 | `[2048, 12, 3]` | `[3.0, 12.0]` 반환 |

두 번째 호출은 인덱스 1에서 `FeatureSelectionError`를 냈다. 스키마가 기대한 이름은 `section_count`였고 입력이 전달한 이름은 `import_count`였다. 세 번째 호출에서는 똑같이 자리를 바꾼 값을 전달했지만 이름이 없었다. 선택기는 지정된 위치에서 값을 꺼냈고, 첫 번째 호출과 같은 길이와 자료형(`float32`)의 배열을 반환했다.

## 모델에 넘길 때 보존할 정보

마지막 결과를 모델에 그대로 건네면 모델은 첫 번째 값 `3`을 임포트 수로 읽는다. 어디서 의미가 바뀌었는지 찾으려면 특징을 추출한 쪽의 열 이름과 모델이 기대하는 순서가 함께 남아 있어야 한다. 이 실험에서 확인한 범위는 숫자 배열을 모델 입력으로 변환하는 단계다. 실제 PE 파일의 악성 여부를 판단하거나 탐지율을 측정하는 단계는 별도의 실험이다. [프로젝트의 특징 선택 규격](https://github.com/except-04/trust-triage/blob/bd2377f5ea2eb4fde4953b375cdd119a5a36e36c/docs/feature-extraction/feature-selection.md) · [TRUST-TRIAGE 프로젝트 소개](../../projects/trust-triage/)
