import Elysia from 'elysia'
import { INDEX_HTML } from '../../consts/filenames'

export default new Elysia()
    .get(
        '/:instrument',
        async ({
            params,
            redirect
        }) => {
            const {
                instrument
            } = params

            const file = Bun.file(
                `instruments/${instrument}/index.html`
            )
            if (await file.exists()) {
                return file
            }
            else {
                return redirect(
                    '/',
                    302
                )
            }
        }
    )
    .get(
        '/',
        async ({ }) => {
            return Bun.file(INDEX_HTML)
        }
    )