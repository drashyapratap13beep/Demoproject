const multer = require("multer")

const uploadResume = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
}).single("resume")

function handleResumeUpload(req, res, next) {
    uploadResume(req, res, (error) => {
        if (!error) {
            return next()
        }

        if (error instanceof multer.MulterError) {
            return res.status(400).json({
                message: error.code === "LIMIT_FILE_SIZE"
                    ? "Your resume must be 5 MB or smaller."
                    : error.message
            })
        }

        return next(error)
    })
}

module.exports = handleResumeUpload