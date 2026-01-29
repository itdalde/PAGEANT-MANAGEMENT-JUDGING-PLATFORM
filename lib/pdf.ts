import PDFDocument from 'pdfkit'
import { Readable } from 'stream'

export function scoreSheetPdf({ title, candidates }: { title: string; candidates: Array<{ number: number; fullName: string }> }) {
  const doc = new PDFDocument({ size: 'A4', margin: 40 })
  doc.fontSize(20).text(title, { align: 'center' })
  doc.moveDown()
  candidates.forEach((c) => {
    doc.fontSize(12).text(`${c.number} - ${c.fullName}`)
    doc.moveDown(0.5)
    doc.text('Score: _________________________')
    doc.moveDown()
  })
  doc.end()
  const stream = new Readable().wrap(doc)
  return stream
}
