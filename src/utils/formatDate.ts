export function formatDate_UTIL(unixtime, isShort = true) {
   if (!unixtime) {
      return '--.--.----'
   }
   const date = new Date(unixtime?.replace('[Asia/Tashkent]', ''))
   if (isShort) {
      return (
         ('0' + date.getDate())?.slice(-2) +
         '.' +
         ('0' + (date.getMonth() + 1))?.slice(-2) +
         '.' +
         date.getFullYear()
      )
   }

   return (
      ('0' + date.getDate())?.slice(-2) +
      '.' +
      ('0' + (date.getMonth() + 1))?.slice(-2) +
      '.' +
      date.getFullYear() +
      ' ' +
      ('0' + date.getHours()).slice(-2) +
      ':' +
      ('0' + date.getMinutes()).slice(-2)
   )
}

export function formatDateNumber_UTIL(unixtime, isShort = true) {
   if (!unixtime) {
      return '--.--.----'
   }
   const date = new Date(unixtime)

   if (isShort) {
      return (
         ('0' + date.getDate())?.slice(-2) +
         '.' +
         ('0' + (date.getMonth() + 1))?.slice(-2) +
         '.' +
         date.getFullYear()
      )
   }

   return (
      ('0' + date.getDate())?.slice(-2) +
      '.' +
      ('0' + (date.getMonth() + 1))?.slice(-2) +
      '.' +
      date.getFullYear() +
      ' ' +
      ('0' + date.getHours()).slice(-2) +
      ':' +
      ('0' + date.getMinutes()).slice(-2)
   )
}