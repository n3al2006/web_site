import { useEffect, useRef } from 'react'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'

export default function QuillEditor({ value, onChange, height = 220 }) {
  const ref = useRef(null)
  const quillRef = useRef(null)
  const userEditRef = useRef(false)
  const onChangeRef = useRef(onChange)
  useEffect(() => { onChangeRef.current = onChange }, [onChange])

  useEffect(() => {
    if (!ref.current || quillRef.current) return
    const containerEl = ref.current
    let prev = containerEl.previousSibling
    while (prev && prev.classList && prev.classList.contains('ql-toolbar')) {
      const toRemove = prev
      prev = prev.previousSibling
      toRemove.remove()
    }
    quillRef.current = new Quill(ref.current, {
      theme: 'snow',
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ['bold', 'italic', 'underline', 'strike'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['link', 'blockquote', 'code'],
          [{ align: [] }],
          ['clean'],
        ],
        history: { delay: 500, userOnly: true },
      },
      placeholder: 'Escribe el contenido aquí…',
      bounds: containerEl,
    })
    quillRef.current.on('text-change', (_delta, _oldDelta, source) => {
      if (source === 'user') {
        userEditRef.current = true
        const html = quillRef.current.root.innerHTML
        onChangeRef.current?.(html)
      }
    })
    if (value) {
      quillRef.current.clipboard.dangerouslyPasteHTML(value || '')
    }
    return () => {
      if (quillRef.current) {
        quillRef.current.off('text-change')
        quillRef.current = null
      }
      if (containerEl) {
        let p = containerEl.previousSibling
        while (p && p.classList && p.classList.contains('ql-toolbar')) {
          const r = p
          p = p.previousSibling
          r.remove()
        }
        containerEl.innerHTML = ''
      }
    }
  }, [])

  useEffect(() => {
    if (!quillRef.current) return
    if (userEditRef.current) {
      userEditRef.current = false
      return
    }
    const currentHtml = quillRef.current.root.innerHTML
    const nextHtml = value || ''
    if (nextHtml !== currentHtml) {
      const range = quillRef.current.getSelection()
      quillRef.current.clipboard.dangerouslyPasteHTML(nextHtml)
      if (range) quillRef.current.setSelection(range.index, range.length, 'silent')
    }
  }, [value])

  return <div ref={ref} style={{ height, minHeight: height, overflow: 'auto' }} />
}
