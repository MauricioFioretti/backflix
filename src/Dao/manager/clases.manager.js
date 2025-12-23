import { Clase } from "../models/clases.model.js"

export class ClaseManager {

    // Método para añadir una clase nueva.
    async addClase(data) {
        try {
            let nameClass = data.nameClass
            let linkClase = data.linkClase
            let linkPower = data.linkPower
            let category = data.category
            let numberClass = data.numberClass
            let chatVivo = data.chatVivo ? data.chatVivo : ''
            let iframe = data.iframe

            let clase = await Clase.create({ nameClass, linkClase, linkPower, category, chatVivo, numberClass, iframe })

            return { success: true, message: `La clase se agrego correctamente`, data: clase }
        }
        catch (error) {
            console.log(error)
            // Captura y manejo de errores durante la adición de clases.
            return { success: false, message: `Error al agregar la clase`, error: error.message }
        }
    }

    // Método para obtener las clases.
    async getClases(limit = 5, page = 1, query = 'backend') {
        try {
            let clases = await Clase.paginate({ category: query }, { limit, page })

            const array = []
            for (let i = 1; i <= clases.totalPages; i++) { array.push(i) }
            clases.array = array

            function extractSrc(iframeString) {
                const regex = /src="([^"]+)"/ 
                const match = iframeString.match(regex) 
                return match ? match[1] : null 
            }

            clases.docs.forEach(element => {
                element.linkPowerLimpio = extractSrc(element.linkPower)
            })

            return clases
        } catch (error) {
            // Captura y manejo de errores.
            return { success: false, message: `Error al obtener las clases`, error: error.message }
        }
    }

    // Método para actualizar las clases.
    async updateClase(id, update) {
        try {
            await Clase.updateOne({ nameClass: id }, { $push: update })
            return { success: true }
        } catch (error) {
            console.log(error)
            throw error
        }
    }
}

// Exportación de la clase ClaseManager para su uso en otros módulos.
export default { ClaseManager }

