export function saveFile(contents: Blob, fileName: string) {
  const url = URL.createObjectURL(contents)
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}
