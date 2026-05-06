import Elysia from 'elysia'
import instrumentsRoute from '../instruments/instrumentsRoute'

export default new Elysia({
    prefix: '/api'
})
    .use(instrumentsRoute)
