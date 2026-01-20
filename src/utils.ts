/**
 * CX팀 UX Writer - Utility Functions
 * 로컬 변환 로직 (Optional - API 실패 시 또는 빠른 변환용)
 * 
 * 사용법:
 * import { convertToFriendlyTone } from './utils';
 * const converted = convertToFriendlyTone(originalText);
 */

/**
 * 한국어 받침 확인 함수
 * @param char 확인할 한글 문자
 * @returns 받침이 있으면 true, 없으면 false
 */
function hasJongseong(char: string): boolean {
  if (!char || char.length === 0) return false;
  
  const code = char.charCodeAt(0);
  // 한글 유니코드 범위: 0xAC00 ~ 0xD7A3
  if (code < 0xAC00 || code > 0xD7A3) return false;
  
  // 종성(받침) 확인: (code - 0xAC00) % 28
  // 0이면 받침 없음, 0이 아니면 받침 있음
  return (code - 0xAC00) % 28 !== 0;
}

/**
 * 한국어 UX Writing 친근한 톤 변환 규칙
 */
interface ConversionRule {
  pattern: RegExp;
  replacement: string | ((match: string, ...args: string[]) => string);
  description?: string;
}

const conversionRules: ConversionRule[] = [
  // 1. ~해보세요 → ~하기
  {
    pattern: /(\S+)해\s?보세요/g,
    replacement: '$1하기',
    description: '행동 유도 간결화'
  },
  
  // 2. ~이용해보세요 → ~이용하기
  {
    pattern: /(\S+)이용해\s?보세요/g,
    replacement: '$1이용하기',
    description: '이용 유도 간결화'
  },
  
  // 3. ~해주세요 → ~하기
  {
    pattern: /(\S+)해\s?주세요/g,
    replacement: '$1하기',
    description: '요청 표현 간결화'
  },
  
  // 4. ~하십시오 → ~하기
  {
    pattern: /(\S+)[하하십]십시오/g,
    replacement: '$1하기',
    description: '명령형 간결화'
  },
  
  // 5. ~하세요 → ~하기
  {
    pattern: /(\S+)하세요/g,
    replacement: '$1하기',
    description: '행동 유도 간결화'
  },
  
  // 6. ~됩니다 → ~돼요
  {
    pattern: /(\S+)됩니다/g,
    replacement: '$1돼요',
    description: '정중체를 친근체로'
  },
  
  // 7. ~습니다 → ~어요
  {
    pattern: /(\S+)습니다/g,
    replacement: '$1어요',
    description: '정중체를 친근체로'
  },
  
  // 8. ~합니다 → ~해요
  {
    pattern: /(\S+)합니다/g,
    replacement: '$1해요',
    description: '정중체를 친근체로'
  },
  
  // 9. ~입니다 → ~이에요/예요 (받침 고려)
  {
    pattern: /(\S+)입니다/g,
    replacement: (_match: string, p1: string) => {
      const lastChar = p1.charAt(p1.length - 1);
      // 받침이 있으면 '이에요', 없으면 '예요'
      return hasJongseong(lastChar) ? `${p1}이에요` : `${p1}예요`;
    },
    description: '정중체를 친근체로 (받침 고려)'
  },
  
  // 10. ~되었습니다 → ~됐어요
  {
    pattern: /(\S+)되었습니다/g,
    replacement: '$1됐어요',
    description: '과거형 친근화'
  },
  
  // 11. ~됐습니다 → ~됐어요
  {
    pattern: /(\S+)됐습니다/g,
    replacement: '$1됐어요',
    description: '과거형 친근화'
  },
  
  // 12. ~하였습니다 → ~했어요
  {
    pattern: /(\S+)하였습니다/g,
    replacement: '$1했어요',
    description: '과거형 친근화'
  },
  
  // 13. ~했습니다 → ~했어요
  {
    pattern: /(\S+)했습니다/g,
    replacement: '$1했어요',
    description: '과거형 친근화'
  },
  
  // 14. ~할 수 있습니다 → ~할 수 있어요
  {
    pattern: /(\S+)할\s?수\s?있습니다/g,
    replacement: '$1할 수 있어요',
    description: '가능 표현 친근화'
  },
  
  // 15. ~을 수 있습니다 → ~을 수 있어요
  {
    pattern: /(\S+)을\s?수\s?있습니다/g,
    replacement: '$1을 수 있어요',
    description: '가능 표현 친근화'
  },
];

/**
 * 텍스트를 친근한 UX Writing 톤으로 변환
 * @param text 원본 텍스트
 * @returns 변환된 텍스트
 */
export function convertToFriendlyTone(text: string): string {
  if (!text || typeof text !== 'string') {
    return text;
  }
  
  let converted = text;
  
  // 모든 변환 규칙을 순차적으로 적용
  for (const rule of conversionRules) {
    converted = converted.replace(rule.pattern, rule.replacement as string);
  }
  
  return converted;
}

/**
 * 변환 규칙 목록 반환 (디버깅 또는 UI 표시용)
 */
export function getConversionRules(): Array<{pattern: string; description: string}> {
  return conversionRules
    .filter(rule => rule.description)
    .map(rule => ({
      pattern: rule.pattern.source,
      description: rule.description || ''
    }));
}

/**
 * 텍스트에 적용 가능한 규칙이 있는지 확인
 * @param text 확인할 텍스트
 * @returns 적용 가능한 규칙이 있으면 true
 */
export function hasApplicableRules(text: string): boolean {
  if (!text || typeof text !== 'string') {
    return false;
  }
  
  return conversionRules.some(rule => rule.pattern.test(text));
}

/**
 * 텍스트와 변환 결과 비교
 * @param original 원본 텍스트
 * @param converted 변환된 텍스트
 * @returns 변경 사항 객체
 */
export function getChanges(original: string, converted: string): {
  hasChanges: boolean;
  original: string;
  converted: string;
  changesCount: number;
} {
  const hasChanges = original !== converted;
  
  // 간단한 변경 횟수 계산 (단어 단위)
  const originalWords = original.split(/\s+/);
  const convertedWords = converted.split(/\s+/);
  let changesCount = 0;
  
  for (let i = 0; i < Math.max(originalWords.length, convertedWords.length); i++) {
    if (originalWords[i] !== convertedWords[i]) {
      changesCount++;
    }
  }
  
  return {
    hasChanges,
    original,
    converted,
    changesCount
  };
}

// 사용 예시 (주석 처리)
/*
// 단일 변환
const result = convertToFriendlyTone("확인해보세요");
console.log(result); // "확인하기"

// 변환 가능 여부 확인
const canConvert = hasApplicableRules("이용해보세요");
console.log(canConvert); // true

// 변경 사항 확인
const changes = getChanges("확인해보세요", "확인하기");
console.log(changes);
// {
//   hasChanges: true,
//   original: "확인해보세요",
//   converted: "확인하기",
//   changesCount: 1
// }

// 사용 가능한 규칙 목록
const rules = getConversionRules();
console.log(rules);
*/
