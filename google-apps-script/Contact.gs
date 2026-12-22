// Leave blank when running setup from Extensions > Apps Script in Google Sheets.
const SPREADSHEET_URL = ''
const TAB = 'Mensajes de contacto'
const HEADERS = ['Fecha', 'Nombre', 'Apellido', 'Email', 'Teléfono', 'Mensaje']

function setup() {
  const url = SPREADSHEET_URL.trim()
  const book = url ? SpreadsheetApp.openByUrl(url) : SpreadsheetApp.getActiveSpreadsheet()
  if (!book) throw new Error('Pega la URL de Google Sheets en SPREADSHEET_URL.')

  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
  } else if (!hasHeaders(sheet)) {
    throw new Error('La pestaña ya contiene otros datos. Elige otro nombre en TAB.')
  }
  SpreadsheetApp.flush()
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', book.getId())
}

function hasHeaders(sheet) {
  const first = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
  return HEADERS.every((title, i) => title === first[i])
}

function doPost(e) {
  const lock = LockService.getScriptLock()
  try {
    const data = e.parameter
    const name = (data.nombre || '').trim()
    const surname = (data.apellido || '').trim()
    const email = (data.email || '').trim()
    const phone = (data.telefono || '').trim()
    const message = (data.mensaje || '').trim()
    if (data.website || !name || !message || name.length > 100 ||
        surname.length > 100 || phone.length > 40 || message.length > 4000 ||
        email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply(false)
    }

    lock.waitLock(5000)
    const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID')
    if (!id) return reply(false)
    const sheet = SpreadsheetApp.openById(id).getSheetByName(TAB)
    if (!sheet || !hasHeaders(sheet)) return reply(false)

    // Force literal text for formulas, phone prefixes and leading zeros.
    const fields = [name, surname, email, phone, message]
    sheet.appendRow([new Date(), ...fields.map(value => value ? "'" + value : '')])
    SpreadsheetApp.flush()
    return reply(true)
  } catch {
    return reply(false)
  } finally {
    if (lock.hasLock()) lock.releaseLock()
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON)
}
