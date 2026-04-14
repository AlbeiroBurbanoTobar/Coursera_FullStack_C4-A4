const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database(':memory:')

const seedCourses = [
  {
    title: 'Fundamentos de NativeScript',
    duration: '4 semanas',
    level: 'Inicial',
    category: 'Mobile',
    topics: ['Layouts', 'Data binding', 'Navegacion'],
    description: 'Crea interfaces adaptables para Android e iOS con componentes nativos.',
  },
  {
    title: 'Angular para Mobile',
    duration: '5 semanas',
    level: 'Intermedio',
    category: 'Frontend',
    topics: ['Componentes', 'Servicios', 'Lazy loading'],
    description: 'Integra arquitectura modular, formularios y rutas para aplicaciones escalables.',
  },
  {
    title: 'Redux y Estado Global',
    duration: '3 semanas',
    level: 'Avanzado',
    category: 'Backend',
    topics: ['Actions', 'Reducers', 'Store'],
    description: 'Centraliza el estado para simplificar flujos complejos de datos en la app.',
  },
  {
    title: 'Consumo de APIs REST',
    duration: '4 semanas',
    level: 'Inicial',
    category: 'Backend',
    topics: ['HttpClient', 'JSON', 'Servicios'],
    description: 'Conecta tu app con servicios remotos y procesa respuestas de manera segura.',
  },
  {
    title: 'Animaciones y UX en NativeScript',
    duration: '2 semanas',
    level: 'Intermedio',
    category: 'Mobile',
    topics: ['Animaciones', 'Gestos', 'Microinteracciones'],
    description: 'Eleva la experiencia del usuario con transiciones y respuestas visuales.',
  },
  {
    title: 'Buenas practicas de despliegue',
    duration: '3 semanas',
    level: 'Avanzado',
    category: 'DevOps',
    topics: ['CI/CD', 'Versionado', 'Builds'],
    description: 'Automatiza validaciones y empaquetado para entregar versiones confiables.',
  },
]

function run(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function onRun(error) {
      if (error) {
        reject(error)
        return
      }

      resolve(this)
    })
  })
}

function get(query, params = []) {
  return new Promise((resolve, reject) => {
    db.get(query, params, (error, row) => {
      if (error) {
        reject(error)
        return
      }

      resolve(row)
    })
  })
}

function all(query, params = []) {
  return new Promise((resolve, reject) => {
    db.all(query, params, (error, rows) => {
      if (error) {
        reject(error)
        return
      }

      resolve(rows)
    })
  })
}

async function initializeDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      duration TEXT NOT NULL,
      level TEXT NOT NULL,
      category TEXT NOT NULL,
      topics TEXT NOT NULL,
      description TEXT NOT NULL
    )
  `)

  const row = await get('SELECT COUNT(*) AS total FROM courses')
  const totalCourses = row?.total ?? 0

  if (totalCourses > 0) {
    return
  }

  for (const course of seedCourses) {
    await run(
      'INSERT INTO courses (title, duration, level, category, topics, description) VALUES (?, ?, ?, ?, ?, ?)',
      [
        course.title,
        course.duration,
        course.level,
        course.category,
        JSON.stringify(course.topics),
        course.description,
      ]
    )
  }
}

const dbReady = initializeDatabase()

const mapCourseRow = (courseRow) => ({
  id: courseRow.id,
  title: courseRow.title,
  duration: courseRow.duration,
  level: courseRow.level,
  category: courseRow.category,
  topics: JSON.parse(courseRow.topics),
  description: courseRow.description,
})

async function listCourses({ search = '', level = '' } = {}) {
  await dbReady

  const normalizedSearch = search.trim().toLowerCase()
  const normalizedLevel = level.trim()
  const conditions = []
  const params = []

  if (normalizedSearch.length > 0) {
    conditions.push('(LOWER(title) LIKE ? OR LOWER(category) LIKE ? OR LOWER(topics) LIKE ?)')
    const pattern = `%${normalizedSearch}%`
    params.push(pattern, pattern, pattern)
  }

  if (normalizedLevel.length > 0 && normalizedLevel !== 'Todos') {
    conditions.push('level = ?')
    params.push(normalizedLevel)
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  const query = `
    SELECT id, title, duration, level, category, topics, description
    FROM courses
    ${whereClause}
    ORDER BY title ASC
  `

  const rows = await all(query, params)
  return rows.map(mapCourseRow)
}

async function findCourseById(id) {
  await dbReady

  const row = await get(
    'SELECT id, title, duration, level, category, topics, description FROM courses WHERE id = ?',
    [id]
  )

  return row ? mapCourseRow(row) : undefined
}

module.exports = {
  listCourses,
  findCourseById,
}
