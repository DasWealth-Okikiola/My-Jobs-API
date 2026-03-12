const jobModel = require(`../models/Job`)
const { BadRequestError, NotFoundError } = require('../errors')
const { StatusCodes } = require('http-status-codes')

const getAllJobs = async (req, res) => {
    const jobs = await jobModel.find({
        createdBy: req.user.userId
    }).sort('createdAt')
    res.status(StatusCodes.OK).json({
        jobs, count: jobs.length
    })
}

const getAJob = async (req, res) => {
    const userId = req.user.userId
    const jobId = req.params.id

    const job = await jobModel.findOne({
        _id: jobId,
        createdBy: userId,
    })

    if (!job) {
        throw new NotFoundError(`There is no job with id ${jobId}`)
    }
    res.status(StatusCodes.OK).json({ job })
}

const createAJob = async (req, res) => {
    req.body.createdBy = req.user.userId
    const job = await jobModel.create(req.body)
    res.status(StatusCodes.CREATED).json({ job })
}

const login = async (req, res) => {
    res.send('logged in')
}

const updateAJob = async (req, res) => {
    const {
        user: { userId },
        body: { company, position },
        params: { id: jobId }
    } = req

    if (company === '' || position === '') {
        throw new BadRequestError('Company or Position fields cannot be empty')
    }
    const job = await jobModel.findOneAndUpdate({ _id: jobId, createdBy: userId },
        req.body,
        { returnDocument: 'after', runValidators: true }
    )
    if (!job) {
        throw new NotFoundError(`There is no job with ID ${jobId}`)
    }
    res.status(StatusCodes.OK).json({ job })
}

const deleteAjob = async (req, res) => {
    const {
        user: { userId },
        body: { company, position },
        params: { id: jobId }
    } = req

    const job = await jobModel.findOneAndDelete({
        _id: jobId,
        createdBy: userId
    })
    if (!job) {
        throw new NotFoundError(`There is no job with ID ${jobId}`)
    }
    res.status(StatusCodes.OK).send()
}

module.exports = {
    getAllJobs,
    getAJob,
    createAJob,
    updateAJob,
    deleteAjob
}