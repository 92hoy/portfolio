import { ref } from 'vue'

// 기술 타일과 경력 목록이 함께 쓰는 선택 상태입니다.
const selected = ref<string | null>(null)

export function useSkillFilter() {
  function toggle(skill: string) {
    selected.value = selected.value === skill ? null : skill
  }
  return { selected, toggle }
}
