const magenta = '\x1b[35m';
const reset = '\x1b[0m'; 
export const logger = (req, res, next) => {
    console.log(magenta + `LOGGER::: ${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}` + reset)
    next()
}