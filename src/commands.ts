export type CommandResult = {
  reply: string
  action?: 'open'
  url?: string
}

export function handleCommand(raw: string): CommandResult {
  const text = raw.trim()
  const lower = text.toLocaleLowerCase('uz-UZ')

  if (!text) return { reply: 'Buyruqni tushunmadim. Qaytadan ayting yoki yozing.' }

  if (/(salom|assalomu alaykum)/i.test(lower)) {
    return { reply: 'Va alaykum assalom! Men OVOZman. Sizga qanday yordam beray?' }
  }

  const noteMatch = text.match(/(?:qayd|eslatma)\s+(?:yoz|saqla|yarat)\s+(.+)/i)
  if (noteMatch) {
    const notes = JSON.parse(localStorage.getItem('ovoz-notes') || '[]') as string[]
    notes.unshift(noteMatch[1])
    localStorage.setItem('ovoz-notes', JSON.stringify(notes.slice(0, 50)))
    return { reply: `Qayd saqlandi: ${noteMatch[1]}` }
  }

  const reminderMatch = text.match(/(?:eslat|eslatma)\s+(.+)/i)
  if (reminderMatch) {
    const reminders = JSON.parse(localStorage.getItem('ovoz-reminders') || '[]') as string[]
    reminders.unshift(reminderMatch[1])
    localStorage.setItem('ovoz-reminders', JSON.stringify(reminders.slice(0, 50)))
    return { reply: `Eslatma ro‘yxatiga qo‘shildi: ${reminderMatch[1]}. Hozircha bu prototip eslatma matnini saqlaydi, belgilangan vaqtda bildirishnoma yubormaydi.` }
  }

  if (/(soat necha|hozir soat|vaqtni ayt)/i.test(lower)) {
    return { reply: `Hozir soat ${new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}.` }
  }

  if (/(bugun sana|bugungi sana|sana necha)/i.test(lower)) {
    return { reply: `Bugun ${new Date().toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}.` }
  }

  const siteMatch = lower.match(/(?:youtube|google|github|telegram|maktab sayt|maktab sayti)/)
  if (siteMatch) {
    const sites: Record<string, string> = {
      youtube: 'https://www.youtube.com',
      google: 'https://www.google.com',
      github: 'https://github.com',
      telegram: 'https://web.telegram.org',
      'maktab sayt': 'https://maktab-tizim.bekruz219.workers.dev/',
      'maktab sayti': 'https://maktab-tizim.bekruz219.workers.dev/',
    }
    const key = siteMatch[0]
    return { reply: `${key} saytini ochishga tayyorman.`, action: 'open', url: sites[key] }
  }

  if (/(yordam|nima qila olasan|buyruqlar)/i.test(lower)) {
    return { reply: 'Men salomlashish, vaqt va sanani aytish, qayd saqlash, eslatma matnini saqlash va ayrim saytlarni ochishga yordam beraman. Masalan: “qayd yoz Pythonni o‘rganish”.' }
  }

  return { reply: `Siz: “${text}” dedingiz. Men bu buyruqni hali bajara olmayman. “Yordam” deb ayting yoki yozing.` }
}