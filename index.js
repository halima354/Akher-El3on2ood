import  bootstrap  from './src/app.controller.js'
import  express  from 'express'
const app = express()
const port = process.env.PORT || 5000

bootstrap(app, express).then(() => {
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}).catch(err => {
    console.error("Failed to start server:", err);
});