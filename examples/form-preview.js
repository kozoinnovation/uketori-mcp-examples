const form = document.querySelector('#inquiry')
const fields = document.querySelector('#fields')
const status = document.querySelector('#status')
const submission = document.querySelector('#submission')

try {
  const response = await fetch('./renovation-form.json')
  if (!response.ok) throw new Error('Unable to load the sample form')
  const { config } = await response.json()
  document.querySelector('#title').textContent = config.title

  const controls = new Map()
  for (const field of config.fields_config) {
    const label = document.createElement('label')
    label.textContent = field.label + (field.required ? ' *' : '')
    const element = ['select', 'textarea'].includes(field.type) ? field.type : 'input'
    const input = document.createElement(element)
    if (element === 'input') input.type = field.type
    if (element === 'select') {
      input.add(new Option('Select a project', ''))
      for (const option of field.options) input.add(new Option(option.label, option.value))
    }
    input.name = field.id
    input.required = field.required
    label.append(input)
    fields.append(label)
    controls.set(field.id, { input, label })
  }

  function updateConditions() {
    for (const field of config.fields_config) {
      if (!field.condition) continue
      const { input, label } = controls.get(field.id)
      const source = controls.get(field.condition.field_id).input
      const show = source.value === field.condition.value
      label.hidden = !show
      input.disabled = !show
    }
  }

  updateConditions()
  form.addEventListener('change', updateConditions)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    status.textContent = 'Simulation complete. ' + config.success_message
    submission.textContent = JSON.stringify(Object.fromEntries(new FormData(form)), null, 2)
    submission.hidden = false
  })
  form.hidden = false
} catch {
  status.textContent = 'Start the local HTTP server from the README to load the sample.'
}
