export function useCategory() {
 

  const resolveCategoryBackground = (filename?: string) => {
    if (!filename) return ''
    return new URL(`../assets/images/categories/${filename}`, import.meta.url).href
  }

  return {
    resolveCategoryBackground
  }
}