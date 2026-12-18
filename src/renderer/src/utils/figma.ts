// 把 import.meta.glob 的结果(路径 -> url)转成「按文件名(不含扩展名)取 url」的解析函数。
// 这样数据里只写基础名(如 'img64011'),无需关心 jpg/png/svg。
export function makeFig(modules: Record<string, string>): (name: string) => string {
  const byBase: Record<string, string> = {}
  for (const [key, url] of Object.entries(modules)) {
    const file = key.split('/').pop() ?? ''
    const base = file.replace(/\.[^.]+$/, '')
    byBase[base] = url
  }
  return (name: string): string => byBase[name] ?? ''
}
