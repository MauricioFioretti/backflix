import './config/variablesEntorno.js'
import express, { urlencoded } from 'express'
import expressHandlebars from 'express-handlebars'
import __dirname from './config/path.js'
import { join } from 'node:path'
import { MongoSingleton } from './Dao/mongoSingleton.js'
import { server, app } from "./utils/socket.js"
import compression from 'compression'

import routerViews from './routes/views.routes.js'

// Configurar compression 
app.use(compression())

// Configurar Express 
app.use(express.json())
app.use(urlencoded({ extended: true }))

//Configurar Handlebars o motor de plantilla
const hbs = expressHandlebars.create({
    runtimeOptions: { // Opciones adicionales
        allowProtoMethodsByDefault: true, // Permite el acceso a métodos del prototipo
        allowProtoPropertiesByDefault: true // Permite el acceso a propiedades del prototipo
    }
})

// Definir el helper "eq"
hbs.handlebars.registerHelper('eq', function (a, b, options) {
    return a === b ? options.fn(this) : options.inverse(this)
})

app.engine('handlebars', hbs.engine)
app.set('view engine', 'handlebars')
app.set('views', join(__dirname, '../views'))

//Configurar archivos estaticos de la carpeta public
app.use('/', express.static(join(__dirname, '../public')))

//Routes o endpoints
app.use('/', routerViews)

app.get('*', (req, res) => {
    res.redirect(`/home`)
})

// Iniciar el servidor en el puerto 8080
server.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en el puerto ${process.env.HOST}`)
    MongoSingleton.getInstance()
})
