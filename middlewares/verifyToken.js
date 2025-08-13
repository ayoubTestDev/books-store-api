const jwt = require("jsonwebtoken")

const verifyToken = (req, res, next) => {
    token = req.headers.token
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
            req.paylodToken = decoded
            next()
        } catch (error) {
            res.status(401).json({ message: "invalid token" })
        }
    } else {
        res.status(401).json({ message: "No token provided !" })
        // 401 : non-autorisé
    }
}

const verifyTokenAndAuthorization = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.paylodToken.id === req.params.id || req.paylodToken.isAdmin) {
            next()
        }else{
            return res.status(403).json({message : "You are not allowed"})
            // 403 : Forbidden
        }
    })
}

const verifyTokenAndAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.paylodToken.isAdmin) {
            next()
        }else{
            return res.status(403).json({message : "You are not allowed, only admin allowed"})
            // 403 : Forbidden
        }
    })
}


module.exports = {
    verifyTokenAndAuthorization,
    verifyTokenAndAdmin
}