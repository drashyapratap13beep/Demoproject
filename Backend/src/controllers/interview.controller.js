const { PDFParse } = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")



/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    const jobDescription = typeof req.body.jobDescription === "string" ? req.body.jobDescription.trim() : ""
    const selfDescription = typeof req.body.selfDescription === "string" ? req.body.selfDescription.trim() : ""

    if (!jobDescription) {
        return res.status(400).json({
            message: "A job description is required."
        })
    }

    if (!req.file && !selfDescription) {
        return res.status(400).json({
            message: "Upload a PDF resume or enter a self-description to continue."
        })
    }

    let resumeText = ""
    if (req.file) {
        if (req.file.mimetype !== "application/pdf") {
            return res.status(400).json({
                message: "Please upload your resume as a PDF."
            })
        }

        let parser
        try {
            parser = new PDFParse({ data: req.file.buffer })
            const parsedResume = await parser.getText()
            resumeText = parsedResume.text?.trim() || ""
        } catch (error) {
            console.error("Failed to read uploaded resume:", error)
            return res.status(400).json({
                message: "We couldn't read that PDF. Please upload a valid, text-based PDF."
            })
        } finally {
            if (parser) {
                await parser.destroy()
            }
        }

        if (!resumeText && !selfDescription) {
            return res.status(400).json({
                message: "No text could be read from this PDF. Add a self-description or upload a text-based PDF."
            })
        }
    }

    try {
        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })
    } catch (error) {
        console.error("Failed to generate interview report:", error)
        res.status(500).json({
            message: "We couldn't generate your interview plan. Please try again later."
        })
    }

}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }