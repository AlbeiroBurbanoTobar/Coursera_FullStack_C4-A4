const express = require('express')
const { listCourses, findCourseById } = require('./db')

const app = express()
const PORT = Number(process.env.PORT) || 3000

app.use(express.json())
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  next()
})

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'course-api',
  })
})

app.get('/api/courses', async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search : ''
    const level = typeof req.query.level === 'string' ? req.query.level : ''
    const courses = await listCourses({ search, level })

    res.json({
      total: courses.length,
      data: courses,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Error consultando cursos en la base de datos.',
      detail: error.message,
    })
  }
})

app.get('/api/courses/:id', async (req, res) => {
  const courseId = Number(req.params.id)
  if (Number.isNaN(courseId)) {
    res.status(400).json({ message: 'El parametro id debe ser numerico.' })
    return
  }

  try {
    const course = await findCourseById(courseId)
    if (!course) {
      res.status(404).json({ message: 'Curso no encontrado.' })
      return
    }

    res.json(course)
  } catch (error) {
    res.status(500).json({
      message: 'Error consultando curso en la base de datos.',
      detail: error.message,
    })
  }
})

app.listen(PORT, () => {
  console.log(`API Express disponible en http://localhost:${PORT}`)
})
