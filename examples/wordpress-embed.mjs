const [formId, extra] = process.argv.slice(2)

if (!formId || formId === '--help') {
  console.log('Usage: node examples/wordpress-embed.mjs <published-form-id>')
} else if (extra !== undefined || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(formId)) {
  console.error('Use the published form ID shown on the Uketori installation screen.')
  process.exitCode = 1
} else {
  console.log('<div data-uketori-form="' + formId + '"></div>')
  console.log('<script src="https://uketori.app/uketori-embed.js" async></script>')
}
