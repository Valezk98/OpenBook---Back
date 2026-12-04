

export const validateSchema = (schema) => (req, res, next)=> {
    const result = schema.safeParse(req.body);

    if(!result.success){
        const issue = result.error.issues[0]

        return res.status(400).json({
            // "root" se usa cuando el error no apunta a un campo puntual
            field: issue.path[0] ?? "root",
            message: issue.message
        })
    }

    req.body = result.data
    next()
}