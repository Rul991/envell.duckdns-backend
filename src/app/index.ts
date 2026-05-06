import Elysia from 'elysia'
import { DEV_MODE, HOSTNAME, PORT } from '../consts/env'
import indexRoute from '../routes/index/indexRoute'
import apiRoute from '../routes/api/apiRoute'
import assetsRoute from '../routes/assets/assetsRoute'
import logoRoute from '../routes/assets/logoRoute'

const app = new Elysia()
    .use(apiRoute)
    .use(assetsRoute)
    .use(logoRoute)
    .use(indexRoute)
app.listen(
    {
        port: PORT,
        hostname: HOSTNAME,
        development: DEV_MODE == 'dev',
    },
    server => {
        console.log(`Listened at http://${server.hostname}:${server.port}`)
    }
)