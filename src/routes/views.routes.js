import { Router } from "express"
import { ClaseManager } from "../Dao/manager/clases.manager.js"

const routerViews = Router()

const clase = new ClaseManager()

// Rutas
routerViews.get('/home', (req, res) => {
    res.render('home')
})

routerViews.get('/home/clases', async (req, res) => {
    const { limit, page, query } = req.query

    let clasesTot = await clase.getClases(limit, page, query)
    
    res.render('clases', {
        "hasPrevPage": clasesTot.hasPrevPage,
        "hasNextPage": clasesTot.hasNextPage,
        "prevPage": clasesTot.prevPage,
        "nextPage": clasesTot.nextPage,
        "array": clasesTot.array,
        "clases": clasesTot.docs
    })

})

routerViews.get('/addClass', async (req, res) => {
    res.render('addClass')
})

routerViews.post('/addClass', async (req, res) => {
    let data = req.body
    let respuesta = await clase.addClase(data)

    if (respuesta.success) {
        res.render('addClass')
    }
})

routerViews.post('/guardar_tema', async (req, res) => {
    const { classId, tema } = req.body
    try {
        if (tema.trim()) {
            await clase.updateClase(classId, { descriptionClase: { message: `${tema.trim()}` } })
        }
        res.json({ success: true })
    } catch (err) {
        res.json({ success: false, message: 'Error updating description' })
    }
})

routerViews.post('/guardar_apunte', async (req, res) => {
    const { classId, apunte } = req.body

    try {
        if (apunte.trim()) {
            await clase.updateClase(classId, { messagesApuntes: { message: `${apunte.trim()}` } })
        }

        res.json({ success: true })
    } catch (err) {
        res.json({ success: false, message: 'Error updating messages' })
    }
})

export default routerViews
